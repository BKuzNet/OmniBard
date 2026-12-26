// Копирует собранный OmniBard 2.0 (HTML, JS, CSS, аудио, сцены, иконки) в android-app/app/src/main/assets
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const androidAssets = path.join(root, "android-app", "app", "src", "main", "assets");
const mipmapDir = path.join(root, "android-app", "app", "src", "main", "res", "mipmap-xxhdpi");

fs.rmSync(androidAssets, { recursive: true, force: true });
fs.mkdirSync(androidAssets, { recursive: true });
fs.mkdirSync(mipmapDir, { recursive: true });

function copyRec(src, dst) {
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dst, { recursive: true });
    for (const item of fs.readdirSync(src)) {
      copyRec(path.join(src, item), path.join(dst, item));
    }
  } else {
    fs.copyFileSync(src, dst);
  }
}

for (const entry of ["OmniBard.html", "manifest.json", "sw.js", "assets", "audio", "scenes", "icons", "licenses"]) {
  const src = path.join(root, entry);
  if (fs.existsSync(src)) {
    copyRec(src, path.join(androidAssets, entry));
  }
}

fs.copyFileSync(path.join(root, "icons", "icon-512.png"), path.join(mipmapDir, "ic_launcher.png"));
console.log("Synced OmniBard web & media assets into android-app/app/src/main/assets");
