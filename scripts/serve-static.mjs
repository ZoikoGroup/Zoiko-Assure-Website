// Serves the static export in out/ (next.config.ts uses output: "export",
// which `next start` refuses to run). Used by `npm start` under PM2.
// Port: -p / --port argument, else PORT env, else 3000.
import { createServer } from "node:http";
import { stat, readFile } from "node:fs/promises";
import { join, extname, normalize, resolve } from "node:path";

const args = process.argv.slice(2);
const portFlag = args.findIndex((a) => a === "-p" || a === "--port");
const port = Number(
  (portFlag !== -1 && args[portFlag + 1]) || process.env.PORT || 3000,
);
const hostname = process.env.HOSTNAME || "0.0.0.0";
const root = resolve(process.cwd(), "out");

const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".pdf": "application/pdf",
};

async function isFile(p) {
  try {
    return (await stat(p)).isFile();
  } catch {
    return false;
  }
}

// /about-us -> about-us.html, /jurisdictions -> jurisdictions/index.html, etc.
async function resolveFile(pathname) {
  const clean = normalize(decodeURIComponent(pathname)).replace(/^([/\\])+/, "");
  const base = join(root, clean);
  if (!base.startsWith(root)) return null;
  const candidates = [base, `${base}.html`, join(base, "index.html")];
  for (const c of candidates) if (await isFile(c)) return c;
  return null;
}

createServer(async (req, res) => {
  try {
    const { pathname } = new URL(req.url, "http://localhost");
    let file = await resolveFile(pathname.replace(/\/+$/, "") || "/");
    let status = 200;
    if (!file) {
      file = join(root, "404.html");
      status = 404;
      if (!(await isFile(file))) {
        res.writeHead(404, { "Content-Type": "text/plain" }).end("Not found");
        return;
      }
    }
    const ext = extname(file).toLowerCase();
    const headers = { "Content-Type": types[ext] || "application/octet-stream" };
    if (file.includes(`${join("_next", "static")}`)) {
      headers["Cache-Control"] = "public, max-age=31536000, immutable";
    }
    const body = await readFile(file);
    res.writeHead(status, headers);
    res.end(req.method === "HEAD" ? undefined : body);
  } catch {
    res.writeHead(500, { "Content-Type": "text/plain" }).end("Server error");
  }
}).listen(port, hostname, () => {
  console.log(`Serving ${root} on http://${hostname}:${port}`);
});
