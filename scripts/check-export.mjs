#!/usr/bin/env node
/**
 * Smoke test for the static export in out/:
 *  1. every internal href/src in every HTML page resolves to an exported file
 *     (GitHub Pages semantics: /path/ → /path/index.html),
 *  2. no exported text file contains a phone number,
 *  3. required files exist (404.html, .nojekyll, sitemap, robots, OG image, PDFs),
 *  4. every sitemap URL resolves to an exported page.
 * Exits non-zero on any failure.
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join, relative, resolve, sep } from "node:path";

const root = resolve(process.argv[2] ?? "out");
const SITE = "https://abdurrahman599.github.io";
const failures = [];

if (!existsSync(root)) {
  console.error(`No export at ${root}. Run "npm run build" first.`);
  process.exit(1);
}

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

const files = walk(root);
const rel = (f) => relative(root, f).split(sep).join("/");

function resolvesTo(pathname) {
  const clean = decodeURIComponent(pathname.split(/[?#]/)[0] ?? "");
  const target = join(root, clean);
  if (clean.endsWith("/")) return existsSync(join(target, "index.html"));
  if (existsSync(target) && statSync(target).isFile()) return true;
  return false;
}

// 1. Internal links
const htmlFiles = files.filter((f) => f.endsWith(".html"));
const attr = /\s(?:href|src)="([^"]+)"/g;
let checked = 0;
for (const file of htmlFiles) {
  const html = readFileSync(file, "utf8");
  for (const match of html.matchAll(attr)) {
    let url = match[1].replace(/&amp;/g, "&");
    if (url.startsWith(SITE)) url = url.slice(SITE.length) || "/";
    if (/^(https?:|mailto:|tel:|data:|#|\/\/)/.test(url)) {
      if (url.startsWith("tel:")) failures.push(`${rel(file)}: tel: link found (${url})`);
      continue;
    }
    if (!url.startsWith("/")) {
      failures.push(`${rel(file)}: relative URL "${url}" (use root-relative paths)`);
      continue;
    }
    checked += 1;
    if (!resolvesTo(url)) failures.push(`${rel(file)}: broken internal link ${url}`);
    // Internal page links must use a trailing slash (trailingSlash: true) to avoid redirects.
    const path = url.split(/[?#]/)[0];
    if (!path.endsWith("/") && !extname(path)) failures.push(`${rel(file)}: link without trailing slash ${url}`);
  }
}

// 2. Phone numbers
const textExt = new Set([".html", ".txt", ".xml", ".js", ".json", ".css", ".svg"]);
const phonePatterns = [/\+\s?880/, /\b01866\b/, /845599/, /\+\d{1,3}[\s-]\d{3,4}[\s-]\d{3}[\s-]?\d{3,4}/];
for (const file of files.filter((f) => textExt.has(extname(f)))) {
  const text = readFileSync(file, "utf8");
  for (const re of phonePatterns) if (re.test(text)) failures.push(`${rel(file)}: phone-number pattern ${re}`);
}

// 3. Required files
for (const required of [
  "index.html",
  "404.html",
  ".nojekyll",
  "sitemap.xml",
  "robots.txt",
  "og.png",
  "images/profile.jpg",
  "documents/Abdur_Rahman_Resume.pdf",
  "documents/Abdur_Rahman_Academic_CV.pdf",
]) {
  if (!existsSync(join(root, required))) failures.push(`missing required file: ${required}`);
}

// 4. Sitemap entries
if (existsSync(join(root, "sitemap.xml"))) {
  const xml = readFileSync(join(root, "sitemap.xml"), "utf8");
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (locs.length === 0) failures.push("sitemap.xml has no URLs");
  for (const loc of locs) {
    if (!loc.startsWith(`${SITE}/`)) failures.push(`sitemap URL on wrong origin: ${loc}`);
    else if (!resolvesTo(loc.slice(SITE.length))) failures.push(`sitemap URL does not resolve: ${loc}`);
  }
}

// Insights must stay hidden until a real post exists.
if (existsSync(join(root, "insights"))) failures.push("insights/ was exported but there are no published posts");

if (failures.length) {
  console.error(`check-export: ${failures.length} problem(s)\n` + failures.map((f) => `  - ${f}`).join("\n"));
  process.exit(1);
}
console.log(`check-export: OK — ${htmlFiles.length} HTML pages, ${checked} internal links, no phone numbers, required files present.`);
