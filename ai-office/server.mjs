import http from "node:http";

const PORT = Number(process.env.AI_OFFICE_PORT || 8787);
const API_KEY = process.env.ANTHROPIC_API_KEY;
const MODEL = process.env.ANTHROPIC_MODEL || "claude-sonnet-4-5";
const MAX_BODY = 64 * 1024;

const server = http.createServer(async (req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");

  if (req.method === "GET" && req.url === "/health") {
    res.writeHead(200).end(JSON.stringify({
      ok: true, provider: "anthropic", configured: Boolean(API_KEY), model: MODEL
    }));
    return;
  }

  if (req.method !== "POST" || req.url !== "/api/claude") {
    res.writeHead(404).end(JSON.stringify({ error: "Not found" }));
    return;
  }

  if (!API_KEY) {
    res.writeHead(503).end(JSON.stringify({
      error: "Claude API is not configured. Add ANTHROPIC_API_KEY as a server-side secret."
    }));
    return;
  }

  try {
    let raw = "";
    for await (const chunk of req) {
      raw += chunk;
      if (raw.length > MAX_BODY) {
        res.writeHead(413).end(JSON.stringify({ error: "Request too large" }));
        return;
      }
    }

    const body = JSON.parse(raw || "{}");
    const prompt = typeof body.prompt === "string" ? body.prompt.trim() : "";
    const system = typeof body.system === "string" ? body.system.slice(0, 4000) : "";

    if (!prompt || prompt.length > 20000) {
      res.writeHead(400).end(JSON.stringify({
        error: "prompt is required and must be at most 20,000 characters"
      }));
      return;
    }

    const upstream = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": API_KEY,
        "anthropic-version": "2023-06-01"
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 2500,
        ...(system ? { system } : {}),
        messages: [{ role: "user", content: prompt }]
      })
    });

    const data = await upstream.json();
    if (!upstream.ok) {
      res.writeHead(upstream.status).end(JSON.stringify({
        error: data?.error?.message || "Anthropic API request failed"
      }));
      return;
    }

    const text = (data.content || [])
      .filter(item => item.type === "text")
      .map(item => item.text)
      .join("\\n");

    res.writeHead(200).end(JSON.stringify({ text, model: data.model, usage: data.usage }));
  } catch (error) {
    res.writeHead(400).end(JSON.stringify({
      error: error instanceof Error ? error.message : "Invalid request"
    }));
  }
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`AI Office Claude API listening on http://127.0.0.1:${PORT}`);
});
