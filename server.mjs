// OmniBard 2.0 - Лёгкий локальный сервер (ПК + опциональный доступ с телефона по Wi-Fi)
import http from "node:http";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { exec } from "node:child_process";

const ROOT = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));
const START_PORT = Number(process.env.PORT) || 4173;
const NO_OPEN = process.argv.includes("--no-open");
const LAN_MODE = process.argv.includes("--lan");
const HOST = LAN_MODE ? "0.0.0.0" : "127.0.0.1";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav",
  ".ogg": "audio/ogg",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8"
};

function getLanIps() {
  const ips = [];
  const nets = os.networkInterfaces();
  for (const list of Object.values(nets)) {
    for (const info of list || []) {
      if (info.family === "IPv4" && !info.internal) ips.push(info.address);
    }
  }
  return ips;
}

function resolveSafe(urlPath) {
  const decoded = decodeURIComponent((urlPath || "/").split("?")[0]);
  const rel = decoded === "/" ? "OmniBard.html" : decoded.replace(/^\/+/, "");
  const full = path.resolve(ROOT, rel);
  if (!full.startsWith(path.resolve(ROOT))) return null;
  return full;
}

const server = http.createServer((req, res) => {
  const filePath = resolveSafe(req.url);
  if (!filePath) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  fs.stat(filePath, (err, stat) => {
    if (err || !stat.isFile()) {
      res.writeHead(404);
      res.end("Not Found");
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME[ext] || "application/octet-stream";
    const total = stat.size;
    const range = req.headers.range;

    if (range) {
      const m = /bytes=(\d*)-(\d*)/.exec(range);
      const start = m && m[1] ? parseInt(m[1], 10) : 0;
      const end = m && m[2] ? Math.min(parseInt(m[2], 10), total - 1) : total - 1;
      if (start >= total || start > end) {
        res.writeHead(416, { "Content-Range": `bytes */${total}` });
        res.end();
        return;
      }
      res.writeHead(206, {
        "Content-Range": `bytes ${start}-${end}/${total}`,
        "Accept-Ranges": "bytes",
        "Content-Length": end - start + 1,
        "Content-Type": contentType,
        "Cache-Control": "no-cache"
      });
      fs.createReadStream(filePath, { start, end }).pipe(res);
    } else {
      res.writeHead(200, {
        "Content-Length": total,
        "Accept-Ranges": "bytes",
        "Content-Type": contentType,
        "Cache-Control": "no-cache"
      });
      fs.createReadStream(filePath).pipe(res);
    }
  });
});

function listenOnPort(port) {
  server.once("error", (err) => {
    if (err.code === "EADDRINUSE" && port < START_PORT + 20) {
      listenOnPort(port + 1);
    } else {
      console.error("Ошибка запуска сервера:", err.message);
      process.exit(1);
    }
  });
  server.listen(port, HOST, () => {
    const localUrl = `http://127.0.0.1:${port}/`;
    console.log(`OmniBard 2.0 запущен на ПК: ${localUrl}`);
    if (LAN_MODE) {
      const ips = getLanIps();
      if (ips.length) {
        console.log("Для открытия с телефона / планшета в той же Wi-Fi сети:");
        ips.forEach((ip) => console.log(`  -> http://${ip}:${port}/`));
      }
    }
    console.log("Не закрывайте это окно во время игры (Ctrl+C для остановки).");
    if (!NO_OPEN) {
      if (process.platform === "win32") exec(`start "" "${localUrl}"`);
      else if (process.platform === "darwin") exec(`open "${localUrl}"`);
      else exec(`xdg-open "${localUrl}"`);
    }
  });
}

listenOnPort(START_PORT);
