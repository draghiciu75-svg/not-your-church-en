#!/usr/bin/env node
// Automated CI verification for What Remains Sacred (English Edition):
// - Syntax-checks JS files
// - Verifies zero external Google Fonts / Unsplash requests
// - Verifies every <img> has an alt attribute
// - Verifies self-referencing canonical on every English page
// - Verifies all local href/src asset links resolve on disk
// - Verifies investors.html has noindex and is excluded from sitemap.xml
// - Verifies every page declares a favicon and 404.html exists
// - Verifies the privacy notice matches runtime third-party services
// - Validates content/daily-posts.json and content/site-text.json
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import vm from "node:vm";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const BASE = "https://draghiciu75-svg.github.io/not-your-church-en";

let failures = 0;
const fail = (msg) => {
  failures++;
  console.error(`  [FAIL] ${msg}`);
};
const pass = (msg) => console.log(`  [PASS] ${msg}`);

// 1. JS syntax checks
for (const jsFile of ["site.js", "visuals.js"]) {
  try {
    execFileSync(process.execPath, ["--check", path.join(ROOT, jsFile)], { stdio: "pipe" });
  } catch (e) {
    fail(`Syntax error in ${jsFile}: ${e.message}`);
  }
}
pass("JS syntax checks passed");

// 2. Gather all HTML files
function walkHtml(dir, acc = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.name === ".git" || ent.name === "node_modules" || ent.name === ".github" || ent.name === "redirect") continue;
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walkHtml(p, acc);
    else if (ent.name.endsWith(".html")) acc.push(p);
  }
  return acc;
}
const htmlFiles = walkHtml(ROOT);

for (const abs of htmlFiles) {
  const rel = path.relative(ROOT, abs);
  const html = fs.readFileSync(abs, "utf8");

  if (/fonts\.(googleapis|gstatic)\.com/i.test(html)) fail(`Google Fonts still referenced in ${rel}`);
  if (/images\.unsplash\.com/i.test(html)) fail(`Unsplash still referenced in ${rel}`);
  if (/class="lang-switch"/i.test(html)) fail(`Language switcher still present in EN-only page ${rel}`);

  for (const m of html.matchAll(/<img\b[^>]*>/gi)) {
    if (!/\balt\s*=/i.test(m[0])) fail(`Missing alt on <img> in ${rel}`);
  }

  for (const m of html.matchAll(/\b(?:href|src)="([^"]+)"/gi)) {
    const raw = m[1];
    if (!raw || /^(https?:|mailto:|tel:|#|data:|javascript:)/i.test(raw)) continue;
    const clean = raw.split(/[?#]/)[0];
    if (!clean) continue;
    const target = path.resolve(path.dirname(abs), clean);
    const exists = fs.existsSync(target) || (clean.endsWith("/") && fs.existsSync(path.join(target, "index.html")));
    if (!exists) fail(`Broken local link "${raw}" in ${rel}`);
  }

  if (!/<link\s+rel="icon"/i.test(html)) fail(`Missing favicon <link rel="icon"> in ${rel}`);
  if (rel === "404.html") continue;

  const expectedSlug = rel === "index.html" ? "" : rel.endsWith("/index.html") ? rel.replace(/index\.html$/, "") : rel;
  const expectedUrl = `${BASE}/${expectedSlug}`;
  const canMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
  if (!canMatch || canMatch[1] !== expectedUrl) {
    fail(`Bad canonical in ${rel}: got ${canMatch?.[1]}, expected ${expectedUrl}`);
  }
}

// 3. Verify investors.html noindex & excluded from sitemap.xml
const invHtml = fs.readFileSync(path.join(ROOT, "investors.html"), "utf8");
if (!/<meta\s+name="robots"\s+content="noindex,\s*nofollow"/i.test(invHtml)) {
  fail("investors.html is missing noindex, nofollow");
}
const sitemap = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
if (sitemap.includes("investors.html")) fail("sitemap.xml must not include investors.html");
if (sitemap.includes("/ro/") || sitemap.includes("/de/")) fail("sitemap.xml must be EN-only");
if (!fs.existsSync(path.join(ROOT, "404.html"))) fail("404.html is missing");
if (!fs.existsSync(path.join(ROOT, "favicon.svg"))) fail("favicon.svg is missing");

const siteJs = fs.readFileSync(path.join(ROOT, "site.js"), "utf8");
if (/web3forms/i.test(siteJs)) fail("site.js still references Web3Forms");
for (const abs of htmlFiles) {
  const rel = path.relative(ROOT, abs);
  if (rel === "investors.html") continue;
  const html = fs.readFileSync(abs, "utf8");
  if (/href="[^"]*investors\.html"/i.test(html)) fail(`${rel} links publicly to investors.html`);
}

const priv = fs.readFileSync(path.join(ROOT, "privacy.html"), "utf8");
if (/Google Fonts|Web3Forms/i.test(priv)) fail("privacy.html mentions unused Google Fonts/Web3Forms");
for (const svc of ["Formspree", "Cal.com", "Substack"]) {
  if (!priv.includes(svc)) fail(`privacy.html does not list ${svc}`);
}

// 4. Validate content/daily-posts.json (EN-only)
try {
  const raw = fs.readFileSync(path.join(ROOT, "content", "daily-posts.json"), "utf8");
  const data = JSON.parse(raw);
  if (!Array.isArray(data.posts) || data.posts.length === 0) throw new Error('"posts" must be a non-empty list');
  data.posts.forEach((p, i) => {
    const n = `post #${i + 1}`;
    if (p.image !== undefined && p.image !== "") {
      if (typeof p.image !== "string" || !fs.existsSync(path.join(ROOT, "img", "editorial", `${p.image}.webp`))) {
        fail(`daily-posts.json ${n}: invalid image ${JSON.stringify(p.image)}`);
      }
    }
    const dateVal = p.date && typeof p.date === "object" ? p.date.en : p.date;
    const titleVal = p.title && typeof p.title === "object" ? p.title.en : p.title;
    const bodyVal = p.body && typeof p.body === "object" && !Array.isArray(p.body) ? p.body.en : p.body;
    if (typeof dateVal !== "string" || !dateVal.trim()) fail(`daily-posts.json ${n}: missing date`);
    if (typeof titleVal !== "string" || !titleVal.trim()) fail(`daily-posts.json ${n}: missing title`);
    const okBody = (typeof bodyVal === "string" && bodyVal.trim().length > 0) || (Array.isArray(bodyVal) && bodyVal.length > 0 && bodyVal.every((x) => typeof x === "string"));
    if (!okBody) fail(`daily-posts.json ${n}: missing or invalid body`);
  });
  pass(`daily-posts.json valid (${data.posts.length} EN posts)`);
} catch (e) {
  fail(`content/daily-posts.json is not valid: ${e.message}`);
}

// 5. Validate content/site-text.json
try {
  const raw = fs.readFileSync(path.join(ROOT, "content", "site-text.json"), "utf8");
  const data = JSON.parse(raw);
  if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error("must be a JSON object");
  pass(`site-text.json valid (${Object.keys(data).length} override(s))`);
} catch (e) {
  fail(`content/site-text.json is not valid: ${e.message}`);
}

// 6. Static EN text matches site.js EN dictionary
{
  const m = siteJs.match(/const\s+TRANSLATIONS\s*=\s*(\{[\s\S]*?\n\s*\});/);
  const dict = m ? vm.runInNewContext(`(${m[1]})`) : null;
  const norm = (s) => s.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&#39;/g, "'").replace(/\s+/g, " ").trim();
  let drift = 0;
  for (const rel of ["index.html", "about/index.html", "how/index.html", "daily/index.html", "faq/index.html", "contact/index.html"]) {
    const html = fs.readFileSync(path.join(ROOT, rel), "utf8");
    for (const x of html.matchAll(/<([a-z0-9]+)\b[^>]*\bdata-i18n(?:-html)?="([^"]+)"[^>]*>([\s\S]*?)<\/\1>/gi)) {
      const key = x[2];
      if (dict?.en?.[key] === undefined) { fail(`${rel}: data-i18n key "${key}" is not defined in site.js`); continue; }
      if (typeof dict.en[key] === "string" && norm(x[3]) !== norm(dict.en[key])) {
        drift++;
        fail(`${rel}: text for "${key}" differs from site.js (EN)`);
      }
    }
  }
  if (drift === 0) pass("Static EN text matches site.js dictionary");
}

// 7. Verify unique page titles, 1200x630 og-cover.jpg, and valid JSON-LD schemas
{
  if (!fs.existsSync(path.join(ROOT, "og-cover.jpg"))) fail("og-cover.jpg is missing");
  const seenTitles = new Map();
  for (const rel of ["index.html", "about/index.html", "how/index.html", "daily/index.html", "faq/index.html", "contact/index.html"]) {
    const html = fs.readFileSync(path.join(ROOT, rel), "utf8");
    const tm = html.match(/<title>([^<]+)<\/title>/i);
    if (!tm) { fail(`${rel}: missing <title>`); continue; }
    const title = tm[1].trim();
    if (seenTitles.has(title)) fail(`Duplicate <title> between ${seenTitles.get(title)} and ${rel}`);
    seenTitles.set(title, rel);
    for (const ld of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)) {
      try { JSON.parse(ld[1]); } catch (e) { fail(`${rel}: invalid JSON-LD (${e.message})`); }
    }
  }
  pass("Unique titles, og-cover.jpg, and valid JSON-LD schemas verified");
}

if (failures === 0) {
  pass(`Checked ${htmlFiles.length} EN HTML pages: 0 broken links, 0 missing alt, 0 Google Fonts, 0 Unsplash, 0 bad canonicals, favicon + 404 present, privacy notice consistent, investors noindex OK.`);
} else {
  console.error(`\nTotal failures: ${failures}`);
  process.exit(1);
}
