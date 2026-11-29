#!/usr/bin/env node
/**
 * Script tự động quay video demo HackForge AI (1920x1080) bằng Playwright
 * và ghép giọng đọc từ demo_output/audio/demo_voiceover.mp3 bằng ffmpeg.
 *
 * Cách chạy:
 *   1. Chạy web: npm run dev (ở http://localhost:3000)
 *   2. Tạo giọng đọc: python3 scripts/generate_demo_voice.py
 *   3. Quay & ghép video: node scripts/record_demo.mjs
 */

import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WEB_ROOT = path.resolve(__dirname, "..");
const PROJECT_ROOT = path.resolve(WEB_ROOT, "..");
const OUT_DIR = path.join(PROJECT_ROOT, "handout", "demo_output");
const AUDIO_DIR = path.join(OUT_DIR, "audio");
const VIDEO_DIR = path.join(OUT_DIR, "raw_video");
const BASE_URL = process.env.DEMO_URL || "http://localhost:3008";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function loadTimings() {
  const timingsPath = path.join(AUDIO_DIR, "timings.json");
  if (!fs.existsSync(timingsPath)) {
    throw new Error(
      `Không tìm thấy ${timingsPath}. Hãy chạy 'python3 scripts/generate_demo_voice.py' trước.`
    );
  }
  return JSON.parse(fs.readFileSync(timingsPath, "utf-8"));
}

async function waitUntil(startTime, targetSec) {
  const elapsed = (Date.now() - startTime) / 1000;
  const remaining = targetSec - elapsed;
  if (remaining > 0) {
    await sleep(remaining * 1000);
  }
}

async function main() {
  let playwright;
  try {
    playwright = await import("playwright");
  } catch {
    console.error(
      "Chưa cài playwright. Hãy chạy: npm install -D playwright && npx playwright install chromium"
    );
    process.exit(1);
  }

  fs.mkdirSync(VIDEO_DIR, { recursive: true });
  const timings = loadTimings();
  const byId = Object.fromEntries(timings.map((t) => [t.id, t]));

  const launchOpts = { headless: true };
  if (process.env.CHROMIUM_PATH) {
    launchOpts.executablePath = process.env.CHROMIUM_PATH;
  }
  const browser = await playwright.chromium.launch(launchOpts);
  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    recordVideo: { dir: VIDEO_DIR, size: { width: 1920, height: 1080 } },
  });
  const page = await context.newPage();

  console.log(`[+] Mở ${BASE_URL} và bắt đầu quay demo...`);
  await page.goto(BASE_URL, { waitUntil: "networkidle" });
  const t0 = Date.now();

  // CẢNH 01: Trang chủ
  console.log("  -> Scene 01: Trang chủ");
  await sleep(3000);
  const mediBtn = page.getByRole("button", { name: /MediTriage/i }).first();
  if (await mediBtn.isVisible().catch(() => false)) {
    await mediBtn.click();
    await sleep(2500);
  }
  await waitUntil(t0, byId.scene_01.endSec - 1.5);
  await page.getByRole("link", { name: "Mở ứng dụng điều phối" }).click();
  await page.waitForURL("**/workspace**");

  // CẢNH 02: Ban Tổ chức — Bảng điều phối
  console.log("  -> Scene 02: Bảng điều phối BTC");
  await waitUntil(t0, byId.scene_02.startSec + 4);
  await page.mouse.wheel(0, 350);
  await sleep(2500);
  await page.mouse.wheel(0, -350);
  await waitUntil(t0, byId.scene_02.endSec);

  // CẢNH 03: Ghép đội AI
  console.log("  -> Scene 03: Ghép đội AI");
  await page.getByRole("button", { name: "Ghép đội AI" }).click();
  await sleep(2500);
  await page.getByRole("button", { name: /Ghép \d+ thí sinh lẻ/i }).click();
  await sleep(2500);
  await page.mouse.wheel(0, 420);
  await sleep(3000);
  await page.mouse.wheel(0, -420);
  await waitUntil(t0, byId.scene_03.endSec);

  // CẢNH 04: Điều phối lịch & Local Reschedule
  console.log("  -> Scene 04: Điều phối lịch");
  await page.getByRole("button", { name: "Điều phối lịch" }).click();
  await sleep(3000);
  await page.getByRole("button", { name: "Mô phỏng Mentor đổi giờ" }).click();
  await sleep(3500);
  await page.getByRole("button", { name: "Xếp lại lịch cục bộ" }).click();
  await sleep(3500);
  await page.getByRole("button", { name: /Lịch Pitching/i }).click();
  await waitUntil(t0, byId.scene_04.endSec);

  // CẢNH 05: BGK & Mentor — AI Judge Copilot
  console.log("  -> Scene 05: BGK & AI Judge Copilot");
  await page.getByRole("button", { name: "BGK & Mentor" }).click();
  await sleep(4500);
  await page.getByRole("button", { name: /Tóm tắt & Rủi ro/i }).click();
  await sleep(4500);
  await page.getByRole("button", { name: /Câu hỏi & Chấm điểm/i }).click();
  await waitUntil(t0, byId.scene_05.endSec);

  // CẢNH 06: Chấm điểm & Quét GitHub Repo thật
  console.log("  -> Scene 06: Chấm điểm & Quét GitHub thật");
  const checkboxes = page.locator('input[type="checkbox"]');
  if ((await checkboxes.count()) >= 2) {
    await checkboxes.nth(0).check();
    await sleep(1000);
    await checkboxes.nth(1).check();
    await sleep(1000);
  }
  await page.mouse.wheel(0, 400);
  await sleep(1500);
  const saveScoreBtn = page.getByRole("button", { name: /Lưu điểm/i });
  if (await saveScoreBtn.isVisible().catch(() => false)) {
    await saveScoreBtn.click();
    await sleep(1500);
  }
  await page.mouse.wheel(0, -400);
  await page.getByRole("button", { name: "Quét GitHub Repo thật" }).click();
  await sleep(3500);
  await page.getByRole("button", { name: "Hủy" }).click();
  await waitUntil(t0, byId.scene_06.endSec);

  // CẢNH 07: Thí sinh — Cổng riêng & Bảo mật RLS
  console.log("  -> Scene 07: Thí sinh (RLS)");
  await page.getByRole("button", { name: "Thí sinh", exact: true }).click();
  await sleep(5000);
  await page.getByRole("button", { name: "Lịch của đội" }).click();
  await sleep(3500);
  const bookBtn = page.getByRole("button", { name: "Đặt lịch khung này" }).first();
  if (await bookBtn.isVisible().catch(() => false)) {
    await bookBtn.click();
  }
  await waitUntil(t0, byId.scene_07.endSec + 1.0);

  const videoPath = await page.video().path();
  await context.close();
  await browser.close();

  // Ghép video + audio bằng ffmpeg
  const audioPath = path.join(AUDIO_DIR, "demo_voiceover.mp3");
  const finalMp4 = path.join(OUT_DIR, "Video_Demo_HackForgeAI.mp4");
  console.log(`[+] Đang ghép video và giọng đọc -> ${finalMp4}`);

  execSync(
    `ffmpeg -y -i "${videoPath}" -i "${audioPath}" -c:v libx264 -preset fast -crf 20 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest "${finalMp4}"`,
    { stdio: "inherit" }
  );

  console.log(`\n[✓] Hoàn tất! Video demo đã sẵn sàng tại: ${finalMp4}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
