#!/usr/bin/env node
/**
 * Fetches app icon (and first screenshot) from Google Play Store and saves to public/portfolio-apps.
 * Run: node scripts/fetch-play-store-images.mjs
 * Add more apps to scripts/play-store-sources.json (slug -> Play Store URL).
 */

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

const gplay = (await import("google-play-scraper")).default;

const ROOT = join(__dirname, "..");
const SOURCES_PATH = join(ROOT, "scripts", "play-store-sources.json");
const OUTPUT_DIR = join(ROOT, "public", "portfolio-apps");
const MANIFEST_PATH = join(ROOT, "src", "data", "portfolio-app-images.json");

function extractAppId(playStoreUrl) {
  if (!playStoreUrl || typeof playStoreUrl !== "string") return null;
  const m = playStoreUrl.match(/[?&]id=([^&]+)/);
  return m ? m[1].trim() : null;
}

async function downloadImage(url, filePath) {
  const res = await fetch(url, { redirect: "follow" });
  if (!res.ok) throw new Error(`Failed to fetch ${url}: ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await writeFile(filePath, buf);
}

async function main() {
  let sources;
  try {
    const raw = await readFile(SOURCES_PATH, "utf8");
    sources = JSON.parse(raw);
  } catch (e) {
    console.error("Could not read scripts/play-store-sources.json:", e.message);
    process.exit(1);
  }

  const manifest = {};

  for (const [slug, androidUrl] of Object.entries(sources)) {
    const appId = extractAppId(androidUrl);
    if (!appId) {
      console.warn(`Skipping ${slug}: no app ID in URL`);
      continue;
    }

    try {
      const app = await gplay.app({ appId });
      const iconUrl = app.icon;
      const screenshotUrl = app.screenshots && app.screenshots[0];

      if (!iconUrl) {
        console.warn(`No icon for ${slug}`);
        continue;
      }

      const appDir = join(OUTPUT_DIR, slug);
      await mkdir(appDir, { recursive: true });

      const iconPath = join(appDir, "icon.png");
      await downloadImage(iconUrl, iconPath);
      manifest[slug] = `/portfolio-apps/${slug}/icon.png`;
      console.log(`Saved icon: ${slug}`);

      if (screenshotUrl) {
        const ext = screenshotUrl.includes(".png") ? "png" : "jpg";
        const screenshotPath = join(appDir, `screenshot.${ext}`);
        await downloadImage(screenshotUrl, screenshotPath);
        manifest[`${slug}-screenshot`] = `/portfolio-apps/${slug}/screenshot.${ext}`;
        console.log(`Saved screenshot: ${slug}`);
      }
    } catch (err) {
      console.error(`Error fetching ${slug} (${appId}):`, err.message);
    }
  }

  await writeFile(MANIFEST_PATH, JSON.stringify(manifest, null, 2));
  console.log("Wrote", MANIFEST_PATH);
}

main();
