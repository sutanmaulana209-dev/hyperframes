import http from "node:http";
import { spawn } from "node:child_process";
import { mkdir, readFile, writeFile, readdir, stat } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.AI_OFFICE_PORT || 8787);
const API_KEY = process.env.GROQ_API_KEY || process.env.OPENAI_API_KEY || "";
const API_URL = process.env.AI_API_URL || "https://api.groq.com/openai/v1/chat/completions";
const MODEL = process.env.AI_MODEL || "openai/gpt-oss-120b";
const MAX_BODY = 64 * 1024;
const REPO_ROOT = join(ROOT, "..");
const DEMO_OUTPUT = join(ROOT, "demo", "kantor-ai-demo.mp4");
let renderState = { status: "not_started", message: "Video demo belum dirender.", updatedAt: null, log: "" };

const agents = [
  { id: "research", name: "Peneliti", task: "Riset topik secara terstruktur. Pisahkan fakta yang diketahui, konteks, klaim yang perlu diverifikasi, dan sumber rujukan yang perlu dibuka. Jangan mengarang kutipan, tautan, atau sumber." },
  { id: "writer", name: "Penulis Naskah", task: "Tulis naskah video lengkap sesuai durasi yang diminta. Buat hook kuat, alur jelas, narasi natural, dan penutup. Pertahankan identitas kanal yang sudah ada." },
  { id: "producer", name: "Produser Visual", task: "Ubah naskah menjadi storyboard berurutan dengan nomor adegan, estimasi durasi, narasi, visual/animasi, teks layar, dan transisi. Beri arahan yang bisa diproduksi." },
  { id: "editor", name: "Editor dan Pemeriksa", task: "Audit fakta, alur, repetisi, hook, durasi, sensitivitas, hak cipta, dan klaim tanpa dukungan. Tulis daftar revisi dan versi perbaikan bagian yang bermasalah." },
  { id: "strategist", name: "Strategi YouTube", task: "Buat tiga opsi judul yang jujur, deskripsi, konsep thumbnail, kata kunci, dan ajakan subscribe. Sarankan eksperimen kecil yang tidak mengubah identitas kanal." }
];

function send(res, status, data) {
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "access-control-allow-origin": "*",
    "cache-control": "no-store"
  });
  res.end(JSON.stringify(data));
}

async function askModel(system, prompt) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      authorization: `Bearer ${API_KEY}`
    },
    body: JSON.stringify({
      model: MODEL,
      temperature: 0.5,
      max_tokens: 2600,
      messages: [
        { role: "system", content: system },
        { role: "user", content: prompt }
      ]
    })
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data?.error?.message || `AI provider returned HTTP ${response.status}`);
  const answer = data.choices?.[0]?.message?.content;
  if (typeof answer !== "string" || !answer.trim()) throw new Error("Provider mengembalikan jawaban kosong.");
  return answer.trim();
}

function slug(value) {
  return value.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 48) || "produksi-video";
}

function toMarkdown(topic, model, results) {
  const sections = results.map((item, index) => `## ${index + 1}. ${item.agent}\n\n${item.output}`);
  return `# Paket Produksi YouTube\n\n**Topik:** ${topic}\n\n**Model:** ${model}\n\n**Catatan:** Hasil AI adalah draf. Periksa fakta dan hak cipta sebelum produksi/publikasi.\n\n${sections.join("\n\n---\n\n")}\n`;
}

const server = http.createServer(async (req, res) => {
  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "access-control-allow-origin": "*",
      "access-control-allow-methods": "GET,POST,OPTIONS",
      "access-control-allow-headers": "content-type"
    }).end();
    return;
  }

  const url = new URL(req.url || "/", "http://localhost");

  if (req.method === "GET" && ["/office.html", "/demo/index.html"].includes(url.pathname)) {
    const relative = url.pathname === "/office.html" ? "office.html" : "demo/index.html";
    try {
      const html = await readFile(join(ROOT, relative), "utf8");
      res.writeHead(200, { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" }).end(html);
    } catch {
      send(res, 404, { error: "Halaman tidak ditemukan." });
    }
    return;
  }

  if (req.method === "GET" && url.pathname === "/api/runs") {
    try {
      const dir = join(ROOT, "runs");
      const names = await readdir(dir).catch(() => []);
      const files = await Promise.all(names.filter(name => name.endsWith(".md")).map(async filename => {
        const info = await stat(join(dir, filename));
        return { filename, modified: info.mtime.toISOString(), size: info.size, topic: filename.replace(/^.*?T/, "").replace(/Z-/, " ").replace(/\.md$/, "").replace(/-/g, " ") };
      }));
      files.sort((a, b) => b.modified.localeCompare(a.modified));
      send(res, 200, { runs: files });
    } catch {
      send(res, 200, { runs: [] });
    }
    return;
  }

  if (req.method === "GET" && url.pathname.startsWith("/api/runs/")) {
    const filename = decodeURIComponent(url.pathname.slice("/api/runs/".length));
    if (!/^[a-zA-Z0-9._-]+\.md$/.test(filename) || filename.includes("..")) {
      send(res, 400, { error: "Nama laporan tidak valid." });
      return;
    }
    try {
      const content = await readFile(join(ROOT, "runs", filename), "utf8");
      res.writeHead(200, { "content-type": "text/markdown; charset=utf-8", "content-disposition": `inline; filename="${filename}"`, "cache-control": "no-store" }).end(content);
    } catch {
      send(res, 404, { error: "Laporan tidak ditemukan." });
    }
    return;
  }

  if (req.method === "GET" && (url.pathname === "/" || url.pathname === "/agents.html" || url.pathname === "/office.html" || url.pathname === "/demo/index.html")) {
    try {
      const relative = url.pathname === "/office.html" ? "office.html" : url.pathname === "/demo/index.html" ? "demo/index.html" : "agents.html";
      const html = await readFile(join(ROOT, relative), "utf8");
      res.writeHead(200, { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" }).end(html);
    } catch {
      send(res, 500, { error: "Berkas dashboard atau scene tidak ditemukan." });
    }
    return;
  }

  if (req.method === "GET" && url.pathname === "/api/runs") {
    try {
      const files = await readdir(join(ROOT, "runs"));
      const runs = await Promise.all(files.filter(name => /^[0-9TZ-]+-[a-z0-9-]+\\.md$/.test(name)).map(async filename => {
        const content = await readFile(join(ROOT, "runs", filename), "utf8");
        const topic = content.match(/\\*\\*Topik:\\*\\* (.+)/)?.[1] || filename;
        return { filename, topic };
      }));
      runs.sort((a, b) => b.filename.localeCompare(a.filename));
      send(res, 200, { runs });
    } catch {
      send(res, 200, { runs: [] });
    }
    return;
  }

  if (req.method === "GET" && url.pathname.startsWith("/api/runs/")) {
    const filename = decodeURIComponent(url.pathname.slice("/api/runs/".length));
    if (!/^[0-9TZ-]+-[a-z0-9-]+\\.md$/.test(filename)) {
      send(res, 400, { error: "Nama laporan tidak valid." });
      return;
    }
    try {
      const content = await readFile(join(ROOT, "runs", filename), "utf8");
      res.writeHead(200, { "content-type": "text/markdown; charset=utf-8", "content-disposition": `inline; filename="${filename}"` }).end(content);
    } catch {
      send(res, 404, { error: "Laporan tidak ditemukan." });
    }
    return;
  }

  if (req.method === "GET" && url.pathname === "/api/video/status") {
    let ready = false;
    try { await readFile(DEMO_OUTPUT); ready = true; } catch {}
    send(res, 200, { ...renderState, ready, url: ready ? "/video/demo" : null });
    return;
  }

  if (req.method === "GET" && url.pathname === "/video/demo") {
    try {
      const video = await readFile(DEMO_OUTPUT);
      res.writeHead(200, { "content-type": "video/mp4", "content-length": video.length, "cache-control": "no-store" }).end(video);
    } catch {
      send(res, 404, { error: "MP4 demo belum tersedia." });
    }
    return;
  }

  if (req.method === "POST" && url.pathname === "/api/video/render") {
    if (renderState.status === "running") {
      send(res, 409, { error: "Render sedang berjalan." });
      return;
    }
    const [major, minor] = process.versions.node.split(".").map(Number);
    if (major < 22 || (major === 22 && minor < 19)) {
      send(res, 503, { error: "Render HyperFrames memerlukan Node.js 22.19 atau lebih baru." });
      return;
    }
    renderState = { status: "running", message: "Menyiapkan browser HyperFrames dan merender MP4…", updatedAt: new Date().toISOString(), log: "" };
    send(res, 202, { status: renderState.status, message: renderState.message });
    const run = (args) => new Promise((resolve, reject) => {
      const child = spawn("npx", args, { cwd: REPO_ROOT, env: process.env, stdio: ["ignore", "pipe", "pipe"] });
      child.stdout.on("data", chunk => { renderState.log = (renderState.log + chunk.toString()).slice(-10000); });
      child.stderr.on("data", chunk => { renderState.log = (renderState.log + chunk.toString()).slice(-10000); });
      child.on("error", reject);
      child.on("close", code => code === 0 ? resolve() : reject(new Error("HyperFrames keluar dengan kode " + code)));
    });
    (async () => {
      try {
        await run(["hyperframes", "browser", "ensure"]);
        await run(["hyperframes", "render", "-c", "ai-office/demo/index.html", "-o", "ai-office/demo/kantor-ai-demo.mp4"]);
        await readFile(DEMO_OUTPUT);
        renderState = { ...renderState, status: "success", message: "MP4 demo berhasil dibuat.", updatedAt: new Date().toISOString() };
      } catch (error) {
        renderState = { ...renderState, status: "failed", message: error instanceof Error ? error.message : "Render gagal.", updatedAt: new Date().toISOString() };
      }
    })();
    return;
  }

  if (req.method === "GET" && (url.pathname === "/" || url.pathname === "/agents.html")) {
    try {
      const html = await readFile(join(ROOT, "agents.html"), "utf8");
      res.writeHead(200, { "content-type": "text/html; charset=utf-8" }).end(html);
    } catch {
      send(res, 500, { error: "agents.html tidak ditemukan." });
    }
    return;
  }

  if (req.method === "GET" && url.pathname === "/health") {
    send(res, 200, {
      ok: true,
      configured: Boolean(API_KEY),
      provider: API_URL.includes("groq") ? "Groq" : "OpenAI-compatible",
      model: MODEL,
      agents: agents.map(({ id, name }) => ({ id, name }))
    });
    return;
  }

  if (req.method !== "POST" || !["/api/agents/run", "/api/chat"].includes(url.pathname)) {
    send(res, 404, { error: "Not found" });
    return;
  }

  if (!API_KEY) {
    send(res, 503, {
      error: "AI belum tersambung. Tambahkan GROQ_API_KEY sebagai Codespaces Secret. Jangan kirim API key lewat chat atau menyimpannya di Git."
    });
    return;
  }

  try {
    let raw = "";
    for await (const chunk of req) {
      raw += chunk;
      if (raw.length > MAX_BODY) {
        send(res, 413, { error: "Request terlalu besar." });
        return;
      }
    }

    const body = JSON.parse(raw || "{}");
    const topic = typeof body.topic === "string" ? body.topic.trim() : "";
    if (!topic || topic.length > 12000) {
      send(res, 400, { error: "Isi perintah wajib diisi (maksimal 12.000 karakter)." });
      return;
    }

    if (url.pathname === "/api/chat") {
      const answer = await askModel(
        "Anda adalah Koordinator Kantor AI YouTube. Jawab dalam bahasa Indonesia, praktis, jujur, dan jangan mengubah identitas kanal.",
        topic
      );
      send(res, 200, { answer, model: MODEL });
      return;
    }

    const channelContext = String(body.channelContext || "Kembangkan kanal yang sudah ada; jangan menyarankan mengganti seluruh tema atau menghapus video lama.").slice(0, 5000);
    const context = `Konteks kanal: ${channelContext}\nPerintah produksi: ${topic}`;
    const results = [];

    for (const agent of agents) {
      const previous = results.map(item => `[${item.agent}]\n${item.output}`).join("\n\n");
      const output = await askModel(
        `Anda adalah agen ${agent.name} dalam tim produksi YouTube. ${agent.task} Gunakan bahasa Indonesia. Jika data tidak tersedia, tulis "PERLU VERIFIKASI". Jangan mengklaim sudah membuka YouTube atau memeriksa sumber jika tidak benar-benar dilakukan.`,
        `${context}\n\nHasil tahap sebelumnya:\n${previous || "(belum ada)"}\n\nKerjakan tugas divisi Anda sekarang.`
      );
      results.push({ id: agent.id, agent: agent.name, output });
    }

    const markdown = toMarkdown(topic, MODEL, results);
    const runId = new Date().toISOString().replace(/[:.]/g, "-");
    const filename = `${runId}-${slug(topic)}.md`;
    const outputDir = join(ROOT, "runs");
    await mkdir(outputDir, { recursive: true });
    await writeFile(join(outputDir, filename), markdown, "utf8");

    send(res, 200, {
      ok: true,
      topic,
      model: MODEL,
      completedAgents: results.length,
      savedFile: `runs/${filename}`,
      markdown,
      results
    });
  } catch (error) {
    send(res, 502, { error: error instanceof Error ? error.message : "Agent run failed." });
  }
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`AI Office agent server listening on port ${PORT}`);
});
