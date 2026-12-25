// Zero-dependency bundler: собирает src/*.js в один классический IIFE (работает и через http://, и через file://)
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const order = [
  "src/catalog.js",
  "src/icons.js",
  "src/storage.js",
  "src/sfx-synth.js",
  "src/audio-engine.js",
  "src/visualizer.js",
  "src/app.js"
];

function stripModuleSyntax(code) {
  return code
    // Удаляем многострочные и однострочные import ... from "..."
    .replace(/^\s*import\s+[\s\S]*?from\s+["'][^"']+["'];?\s*$/gm, "")
    // Убираем ключевое слово export перед объявлениями
    .replace(/^(\s*)export\s+(?=(const|let|var|function|async\s+function|class)\b)/gm, "$1");
}

const chunks = order.map((rel) => {
  const full = path.join(root, rel);
  const raw = fs.readFileSync(full, "utf8");
  return `// === ${rel} ===\n${stripModuleSyntax(raw)}`;
});

const bundle = `(function() {\n"use strict";\n\n${chunks.join("\n\n")}\n})();\n`;
fs.mkdirSync(path.join(root, "assets"), { recursive: true });
fs.writeFileSync(path.join(root, "assets", "omnibard.bundle.js"), bundle, "utf8");

const css = fs.readFileSync(path.join(root, "src", "styles.css"), "utf8");
fs.writeFileSync(path.join(root, "assets", "styles.css"), css, "utf8");

const html = `<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <meta name="theme-color" content="#141a19">
  <title>OmniBard 2.0 - пульт мастера НРИ</title>
  <link rel="manifest" href="manifest.json">
  <link rel="icon" type="image/png" href="icons/icon-192.png">
  <link rel="stylesheet" href="assets/fonts.css">
  <link rel="stylesheet" href="assets/styles.css">
</head>
<body>
  <div id="root"></div>
  <script src="assets/omnibard.bundle.js"></script>
  <script>
    if ("serviceWorker" in navigator && (location.protocol === "http:" || location.protocol === "https:")) {
      navigator.serviceWorker.register("sw.js").catch(function() {});
    }
  </script>
</body>
</html>
`;
fs.writeFileSync(path.join(root, "OmniBard.html"), html, "utf8");

console.log(`Built OmniBard.html + assets/omnibard.bundle.js (${Math.round(bundle.length / 1024)} KB)`);
