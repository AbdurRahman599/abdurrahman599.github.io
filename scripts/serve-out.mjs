#!/usr/bin/env node
/**
 * Minimal static server for the exported site in out/, mimicking GitHub Pages:
 * directory → index.html, missing trailing slash → 301, unknown path → 404.html.
 * Usage: npm run preview  (PORT=4173 by default)
 */
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve } from "node:path";

const root = resolve(process.argv[2] ?? "out");
const port = Number(process.env.PORT ?? 4173);

const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".pdf": "application/pdf",
};

if (!existsSync(root)) {
  console.error(`No export found at ${root}. Run "npm run build" first.`);
  process.exit(1);
}

function send(res, file, status = 200) {
  res.writeHead(status, { "Content-Type": types[extname(file)] ?? "application/octet-stream" });
  createReadStream(file).pipe(res);
}

createServer((req, res) => {
  const url = new URL(req.url ?? "/", "http://localhost");
  const pathname = decodeURIComponent(url.pathname);
  const target = normalize(join(root, pathname));
  if (!target.startsWith(root)) {
    res.writeHead(403).end();
    return;
  }
  if (existsSync(target) && statSync(target).isDirectory()) {
    if (!pathname.endsWith("/")) {
      res.writeHead(301, { Location: `${pathname}/${url.search}` }).end();
      return;
    }
    const index = join(target, "index.html");
    if (existsSync(index)) return send(res, index);
  } else if (existsSync(target)) {
    return send(res, target);
  } else if (existsSync(`${target}.html`)) {
    return send(res, `${target}.html`);
  }
  const notFound = join(root, "404.html");
  if (existsSync(notFound)) return send(res, notFound, 404);
  res.writeHead(404).end("Not found");
}).listen(port, () => {
  console.log(`Serving ${root} at http://localhost:${port}/`);
});
