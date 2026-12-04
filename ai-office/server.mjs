import http from "node:http";\nimport { readFile } from "node:fs/promises";

const PORT = Number(process.env.AI_OFFICE_PORT || 8787);
const API_KEY = process.env.GROQ_API_KEY || process.env.OPENAI_API_KEY || "";
const API_URL = process.env.AI_API_URL || "https://api.groq.com/openai/v1/chat/completions";
const MODEL = process.env.AI_MODEL || "openai/gpt-oss-120b";
const MAX_BODY = 64 * 1024;

const agents = [
  { id: "research", name: "Peneliti", task: "Teliti topik. Buat ringkasan fakta, konteks, hal yang perlu diverifikasi, dan sumber rujukan yang harus dicari. Jangan mengarang sumber." },
  { id: "writer", name: "Penulis Naskah", task: "Buat naskah video yang menarik berdasarkan hasil riset. Pertahankan identitas dan tema kanal yang sudah ada. Jangan mengubah arah kanal." },
  { id: "producer", name: "Produser Visual", task: "Ubah naskah menjadi storyboard berurutan: durasi, narasi, visual/animasi, teks layar, dan transisi." },
  { id: "editor", name: "Editor dan Pemeriksa", task: "Periksa akurasi, alur, hook awal, repetisi, klaim tanpa dukungan, dan potensi masalah hak cipta. Berikan revisi konkret." },
  { id: "strategist", name: "Strategi YouTube", task: "Buat 3 opsi judul, deskripsi, ide thumbnail, kata kunci, dan ajakan subscribe yang wajar. Fokus pada pertumbuhan organik tanpa clickbait menyesatkan." }
];

function send(res, status, data) {
  res.writeHead(status, { "content-type": "application/json; charset=utf-8", "access-control-allow-origin": "*" });
  res.end(JSON.stringify(data));
}

async function askModel(system, prompt) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${API_KEY}` },
    body: JSON.stringify({
      model: MODEL,
      temperature: 0.6,
      max_tokens: 2200,
      messages: [{ role: "system", content: system }, { role: "user", content: prompt }]
    })
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data?.error?.message || `AI provider returned HTTP ${response.status}`);
  return data.choices?.[0]?.message?.content || "";
}

const server = http.createServer(async (req, res) => {
  if (req.method === "OPTIONS") {
    res.writeHead(204, { "access-control-allow-origin": "*", "access-control-allow-methods": "GET,POST,OPTIONS", "access-control-allow-headers": "content-type" }).end();
    return;
  }

  if (req.method === "GET" && (req.url === "/" || req.url === "/agents.html")) {\n    try {\n      const html = await readFile(new URL("./agents.html", import.meta.url));\n      res.writeHead(200, { "content-type": "text/html; charset=utf-8" }).end(html);\n    } catch { send(res, 500, { error: "agents.html not found" }); }\n    return;\n  }\n\n  if (req.method === "GET" && req.url === "/health") {
    send(res, 200, { ok: true, provider: API_URL.includes("groq") ? "groq" : "openai-compatible", configured: Boolean(API_KEY), model: MODEL, agents: agents.map(({id,name}) => ({id,name})) });
    return;
  }

  if (req.method !== "POST" || !["/api/agents/run", "/api/chat"].includes(req.url)) {
    send(res, 404, { error: "Not found" });
    return;
  }

  if (!API_KEY) {
    send(res, 503, { error: "AI belum tersambung. Tambahkan GROQ_API_KEY sebagai Codespaces Secret. Jangan kirim API key lewat chat atau menyimpannya di Git." });
    return;
  }

  try {
    let raw = "";
    for await (const chunk of req) {
      raw += chunk;
      if (raw.length > MAX_BODY) return send(res, 413, { error: "Request too large" });
    }
    const body = JSON.parse(raw || "{}");
    const topic = typeof body.topic === "string" ? body.topic.trim() : "";
    if (!topic || topic.length > 12000) return send(res, 400, { error: "topic wajib diisi (maksimal 12.000 karakter)" });

    if (req.url === "/api/chat") {
      const answer = await askModel("Anda adalah Koordinator Kantor AI YouTube. Jawab dalam bahasa Indonesia, praktis, jujur, dan jangan mengubah identitas kanal.", topic);
      return send(res, 200, { answer, model: MODEL });
    }

    const results = [];
    let context = `Konteks kanal: ${String(body.channelContext || "Kembangkan kanal yang sudah ada; jangan menyarankan mengganti seluruh tema atau menghapus video lama.").slice(0, 5000)}\nTopik/perintah: ${topic}`;
    for (const agent of agents) {
      const output = await askModel(
        `Anda adalah agen ${agent.name} dalam tim produksi YouTube. ${agent.task} Kerjakan hanya tugas divisi Anda. Gunakan bahasa Indonesia. Jika informasi tidak tersedia, tandai sebagai perlu verifikasi.`,
        `${context}\n\nHasil tahap sebelumnya:\n${results.map(r => `[${r.agent}]\n${r.output}`).join("\n\n")}\n\nSekarang kerjakan tugas Anda.`
      );
      results.push({ agent: agent.name, id: agent.id, output });
    }
    return send(res, 200, { ok: true, topic, model: MODEL, completedAgents: results.length, results });
  } catch (error) {
    send(res, 502, { error: error instanceof Error ? error.message : "Agent run failed" });
  }
});

server.listen(PORT, "0.0.0.0", () => console.log(`AI Office agent server listening on port ${PORT}`));
