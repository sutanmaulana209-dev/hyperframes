import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";

function cekPerintah(cmd) {
  try {
    execSync(`command -v ${cmd}`, { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
}

function buatSlug(teks) {
  return teks
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 45);
}

function ukurDurasiAudio(filePath, teksFallback) {
  try {
    const out = execSync(
      `ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "${filePath}"`,
      { encoding: "utf-8" }
    ).trim();
    const detik = parseFloat(out);
    if (!Number.isNaN(detik) && detik > 0.5) {
      return Number((detik + 0.35).toFixed(2));
    }
  } catch {
    // Fallback jika ffprobe tidak tersedia
  }
  const jumlahKata = teksFallback.trim().split(/\s+/).length;
  return Math.max(3, Number((jumlahKata / 2.3 + 0.6).toFixed(2)));
}

async function panggilGemini(apiKey, prompt) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${apiKey}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        responseMimeType: "application/json",
        temperature: 0.75,
      },
    }),
  });

  if (!res.ok) {
    const detail = await res.text();
    throw new Error(`Gemini API Error (${res.status}): ${detail}`);
  }

  const data = await res.json();
  const raw = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!raw) throw new Error("Respons kosong dari Gemini API.");
  return JSON.parse(raw);
}

function bangunHtmlHyperframes(paket, config, hasAudio) {
  const scenesJson = JSON.stringify(paket.adegan);
  const isShorts = config.mode === "shorts";

  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=${config.width}, initial-scale=1.0" />
  <title>${paket.judul_youtube}</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;700;800&display=swap');

    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      width: ${config.width}px;
      height: ${config.height}px;
      overflow: hidden;
      background: #060913;
      color: #f8fafc;
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      position: relative;
    }

    .bg-orb {
      position: absolute;
      width: ${isShorts ? "900px" : "1100px"};
      height: ${isShorts ? "900px" : "1100px"};
      border-radius: 50%;
      filter: blur(140px);
      opacity: 0.35;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      transition: background 0.8s ease;
      background: var(--accent, #38bdf8);
      z-index: 0;
    }

    .grid-overlay {
      position: absolute;
      inset: 0;
      background-image: linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
      background-size: 64px 64px;
      z-index: 1;
    }

    .stage {
      position: relative;
      z-index: 2;
      width: 100%;
      height: 100%;
      padding: ${isShorts ? "230px 72px 410px 72px" : "90px 140px 110px 140px"};
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }

    .top-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 20px;
    }

    .badge {
      display: inline-flex;
      align-items: center;
      gap: 12px;
      padding: 14px 28px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.16);
      backdrop-filter: blur(16px);
      font-size: ${isShorts ? "28px" : "24px"};
      font-weight: 700;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: var(--accent, #38bdf8);
    }

    .dot {
      width: 14px;
      height: 14px;
      border-radius: 50%;
      background: var(--accent, #38bdf8);
      box-shadow: 0 0 18px var(--accent, #38bdf8);
    }

    .counter {
      font-size: ${isShorts ? "28px" : "24px"};
      font-weight: 700;
      color: #94a3b8;
    }

    .card {
      background: rgba(15, 23, 42, 0.65);
      border: 1px solid rgba(255, 255, 255, 0.14);
      border-radius: 40px;
      padding: ${isShorts ? "64px 52px" : "64px 76px"};
      backdrop-filter: blur(24px);
      box-shadow: 0 30px 80px rgba(0, 0, 0, 0.55);
      transform: translateY(24px) scale(0.97);
      opacity: 0;
      transition: all 0.55s cubic-bezier(0.16, 1, 0.3, 1);
    }

    .card.active {
      transform: translateY(0) scale(1);
      opacity: 1;
    }

    .headline {
      font-size: ${isShorts ? "68px" : "64px"};
      font-weight: 800;
      line-height: 1.18;
      letter-spacing: -0.02em;
      margin-bottom: 28px;
      background: linear-gradient(135deg, #ffffff 30%, var(--accent, #38bdf8) 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .subtext {
      font-size: ${isShorts ? "36px" : "32px"};
      line-height: 1.5;
      color: #cbd5e1;
      font-weight: 500;
    }

    .bottom-area {
      display: flex;
      flex-direction: column;
      gap: 24px;
    }

    .subtitle-box {
      background: rgba(2, 6, 23, 0.82);
      border-left: 6px solid var(--accent, #38bdf8);
      padding: 24px 32px;
      border-radius: 20px;
      font-size: ${isShorts ? "32px" : "28px"};
      line-height: 1.45;
      color: #f1f5f9;
    }

    .progress-track {
      width: 100%;
      height: 12px;
      background: rgba(255, 255, 255, 0.12);
      border-radius: 999px;
      overflow: hidden;
    }

    .progress-fill {
      height: 100%;
      width: 0%;
      background: var(--accent, #38bdf8);
      transition: width 0.1s linear;
    }
  </style>
</head>
<body>
  <div class="bg-orb" id="orb"></div>
  <div class="grid-overlay"></div>

  <div class="stage">
    <div class="top-bar">
      <div class="badge"><span class="dot"></span><span id="bab-label">MEMUAT...</span></div>
      <div class="counter" id="scene-counter">01 / 01</div>
    </div>

    <div class="card" id="main-card">
      <h1 class="headline" id="headline">Judul Adegan</h1>
      <p class="subtext" id="subtext">Poin visual utama akan tampil di sini.</p>
    </div>

    <div class="bottom-area">
      <div class="subtitle-box" id="subtitle">Narasi video...</div>
      <div class="progress-track"><div class="progress-fill" id="progress"></div></div>
    </div>
  </div>

  ${hasAudio ? '<audio id="narration" src="voiceover_full.mp3" preload="auto"></audio>' : ""}

  <script>
    const SCENES = ${scenesJson};
    let timeline = [];
    let acc = 0;
    for (let i = 0; i < SCENES.length; i++) {
      const dur = Number(SCENES[i].durasi_detik) || 5;
      timeline.push({ start: acc, end: acc + dur, data: SCENES[i], index: i });
      acc += dur;
    }
    const TOTAL_DURATION = acc;
    let activeIdx = -1;

    function renderAtTime(t) {
      const clamped = Math.min(Math.max(0, t), TOTAL_DURATION);
      const pct = TOTAL_DURATION > 0 ? (clamped / TOTAL_DURATION) * 100 : 0;
      document.getElementById("progress").style.width = pct + "%";

      const current = timeline.find(item => clamped >= item.start && clamped < item.end) || timeline[timeline.length - 1];
      if (current && current.index !== activeIdx) {
        activeIdx = current.index;
        const s = current.data;
        const accent = s.aksen_warna || "#38bdf8";
        document.documentElement.style.setProperty("--accent", accent);
        document.getElementById("bab-label").textContent = s.bab || ("BAGIAN " + (activeIdx + 1));
        document.getElementById("scene-counter").textContent =
          String(activeIdx + 1).padStart(2, "0") + " / " + String(SCENES.length).padStart(2, "0");

        const card = document.getElementById("main-card");
        card.classList.remove("active");
        setTimeout(() => {
          document.getElementById("headline").textContent = s.teks_layar || "";
          document.getElementById("subtext").textContent = s.poin_pendukung || "";
          document.getElementById("subtitle").textContent = s.narasi || "";
          card.classList.add("active");
        }, 60);
      }
    }

    // Kompatibel dengan headless renderer (HyperFrames) maupun preview browser langsung
    window.__HYPERFRAMES_TOTAL_DURATION__ = TOTAL_DURATION;
    window.__HYPERFRAMES_SEEK__ = function(seconds) { renderAtTime(seconds); };

    const startWall = performance.now();
    const audioEl = document.getElementById("narration");
    if (audioEl) {
      document.body.addEventListener("click", () => audioEl.play().catch(() => {}), { once: true });
    }

    function loop(now) {
      const elapsed = audioEl && !audioEl.paused ? audioEl.currentTime : (now - startWall) / 1000;
      renderAtTime(elapsed);
      if (elapsed <= TOTAL_DURATION + 1) requestAnimationFrame(loop);
    }
    renderAtTime(0);
    requestAnimationFrame(loop);
  </script>
</body>
</html>`;
}

async function main() {
  console.log("==================================================");
  console.log("🎬 GEMINI YOUTUBE AGENT v2.0 (SHORTS & REGULER)");
  console.log("==================================================\n");

  const rl = readline.createInterface({ input, output });
  let apiKey = process.env.GEMINI_API_KEY;
  let modeArg = (process.argv[2] || "").toLowerCase();
  let autoPush = process.argv.includes("--push");
  let topikArg = process.argv
    .slice(3)
    .filter((a) => a !== "--push")
    .join(" ");

  try {
    if (!apiKey) {
      apiKey = (await rl.question("🔑 Masukkan GEMINI_API_KEY kamu: ")).trim();
      if (!apiKey) throw new Error("API Key wajib diisi.");
    }

    if (modeArg !== "shorts" && modeArg !== "reguler") {
      console.log("Pilih Format Video:");
      console.log("  [1] YouTube Shorts (9:16 Vertikal, 40-55 detik)");
      console.log("  [2] Video Reguler (16:9 Horizontal, 3-5 menit)");
      const pilih = (await rl.question("Ketik angka 1 atau 2: ")).trim();
      modeArg = pilih === "2" ? "reguler" : "shorts";
    }

    if (!topikArg) {
      topikArg = (await rl.question("📌 Tulis topik / judul ide video: ")).trim();
      if (!topikArg) topikArg = "3 Fakta Teknologi Masa Depan yang Mengejutkan";
    }

    const pilihSuara = (await rl.question("🎙️ Pilih suara narator (1 = Pria Ardi, 2 = Wanita Gadis) [1]: ")).trim();
    const voiceName = pilihSuara === "2" ? "id-ID-GadisNeural" : "id-ID-ArdiNeural";

    if (!autoPush) {
      const tanyaGit = (await rl.question("☁️ Otomatis simpan & push hasil ke GitHub? (y/n) [n]: ")).trim().toLowerCase();
      autoPush = tanyaGit === "y" || tanyaGit === "ya";
    }
  } finally {
    rl.close();
  }

  const isShorts = modeArg === "shorts";
  const config = isShorts
    ? {
        mode: "shorts",
        label: "YouTube Shorts (9:16)",
        width: 1080,
        height: 1920,
        instruksiNaskah:
          "Buat tepat 5 adegan cepat (total 95-115 kata). Adegan 1 WAJIB berupa hook mengejutkan dalam 3 detik pertama. Adegan 5 ditutup dengan kalimat menggantung yang menyambung mulus kembali ke Adegan 1 (seamless loop).",
      }
    : {
        mode: "reguler",
        label: "Video Reguler (16:9)",
        width: 1920,
        height: 1080,
        instruksiNaskah:
          "Buat 6 bab terstruktur (total 450-600 kata): Bab 1 Hook & Intro Masalah, Bab 2-5 Pembahasan Mendalam dengan fakta/contoh nyata, Bab 6 Kesimpulan & Ajakan Subscribe.",
      };

  console.log(`\n🧠 Menyusun naskah & storyboard untuk mode ${config.label}...`);

  const prompt = `
Kamu adalah sutradara YouTube dan desainer motion graphics profesional.
Buat paket produksi video lengkap dalam Bahasa Indonesia yang natural, mengalir, dan enak didengar untuk topik: "${topikArg}".
Format: ${config.label}.
Aturan Naskah: ${config.instruksiNaskah}

Kembalikan HANYA JSON valid dengan struktur persis berikut:
{
  "judul_youtube": "Judul menarik & SEO friendly",
  "deskripsi_youtube": "Deskripsi video lengkap dengan ajakan interaksi",
  "hashtags": ["#shorts", "#edukasi", "#fakta"],
  "adegan": [
    {
      "nomor": 1,
      "bab": "HOOK / NAMA BAB",
      "narasi": "Kalimat lengkap yang akan dibacakan voiceover tanpa tanda baca aneh atau emoji",
      "teks_layar": "Headline besar maksimal 6 kata",
      "poin_pendukung": "Penjelasan singkat 1 kalimat di layar",
      "aksen_warna": "#38bdf8"
    }
  ]
}
`;

  const paket = await panggilGemini(apiKey, prompt);
git add "${folderOut}"`, { stdio: "ignore" });
      execSync(`git commit -m "feat(video): ${paket.judul_youtube.replace(/"/g, "")}"`, { stdio: "ignore" });
      execSync("git push", { stdio: "ignore" });
      console.log("✅ Berhasil tersimpan otomatis ke repositori GitHub kamu!");
    } catch (err) {
      console.log("⚠️ Auto-push GitHub gagal (pastikan branch aktif memiliki izin push):", err.message);
    }
  }
}

main().catch((err) => {
  console.error("\n❌ Error:", err.message);
  process.exit(1);
});
