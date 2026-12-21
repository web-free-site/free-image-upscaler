#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const data = JSON.parse(fs.readFileSync(path.join(__dirname, "../src/home-seo.json"), "utf8"));
const HUB = "https://web-free.site/?ref=image-upscaler";

function esc(s) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Static HTML for prerender and word-count checks (no H1 — live app supplies the single page H1). */
export function buildHomeSeoBodyHtml() {
  const steps = data.steps.map((t, i) => `<li><strong>Step ${i + 1}.</strong> ${esc(t)}</li>`).join("");
  const cases = data.useCases.map((t) => `<li>${esc(t)}</li>`).join("");
  const faq = data.faq
    .map(
      (item) =>
        `<div class="home-seo-faq-item"><h3>${esc(item.q)}</h3><p>${esc(item.a)}</p></div>`,
    )
    .join("");

  return `<section id="home-seo" class="home-seo" aria-labelledby="home-seo-title">
<h2 id="home-seo-title">Why use a browser-based AI upscaler?</h2>
<p><strong>Free Image Upscaler</strong> is a practical enlarger for photographers, shop owners, and anyone fixing undersized files before print or web. It applies Real-ESRGAN super-resolution at ×2 or ×4 while your image stays on disk: decoding, tiling, and inference run in a Web Worker backed by WebGPU or WebAssembly through onnxruntime-web—not on a remote GPU farm.</p>
<p>That local-first setup protects client work and personal albums, avoids queue times on busy APIs, and keeps pricing simple (free, no sign-up). A built-in compare view lets you check skin texture, fabric weave, or screenshot type before you commit to a download.</p>
<h2>Five steps from file to sharper pixels</h2>
<ol class="home-seo-steps">${steps}</ol>
<p>New to super-resolution? Start with our <a href="${data.guideUrl}">browser upscaling walkthrough on web-free.site</a> or the in-app article <a href="/how-to-upscale-an-image-in-the-browser">how to upscale an image in the browser</a>. Headed to a print shop? Read <a href="/upscale-a-photo-for-print">upscale a photo for print</a>. Soft originals may also benefit from <a href="/enhance-a-blurry-photo">enhance a blurry photo</a>.</p>
<h2>Your files stay on your hardware</h2>
<p>We do not operate an image-ingest API or retention bucket. ONNX weights load like static files and can remain cached for offline sessions within your browser's storage limits. Heavy ×4 jobs use your GPU or CPU time; if an input would exceed safe memory, the app can offer to shrink it first rather than crash the tab.</p>
<h2>Where people use it</h2>
<ul class="home-seo-uses">${cases}</ul>
<p>Super-resolution reconstructs believable detail—it will not fully reverse severe motion blur—but it is a solid finishing step when a catalog shot, scan, or capture is only a little too small for the layout you need.</p>
<h2 id="home-seo-faq">Frequently asked questions</h2>
<div class="home-seo-faq">${faq}</div>
<p class="home-seo-hub">More free browser utilities live on <a href="${HUB}">web-free.site</a>. For a longer editorial guide, see the hub's <a href="${data.guideUrl}">Free Image Upscaler tutorial</a>.</p>
</section>`;
}

export function homeFaqForJsonLd() {
  return data.faq;
}

export function homeGuideUrl() {
  return data.guideUrl;
}

export function homeHeroH1() {
  return "Enlarge images with local AI—nothing leaves your device";
}

export function homeFeatureCardsHtml() {
  const cards = [
    ["On-device inference", "WebGPU acceleration with a WASM fallback—models run in a local worker, not on our servers."],
    ["Private by design", "Open files from disk or paste from the clipboard; pixels are not sent to an upscaling API."],
    ["Unmarked exports", "Save full-resolution results free of logos, credits burned in, or paywalled download tiers."],
    ["Everyday workflows", "Shop listings, family scans, bug-report captures, and pre-press sizing—with photo and anime models."],
  ];
  const items = cards
    .map(
      ([title, body]) =>
        `<li><strong>${esc(title)}</strong><span>${esc(body)}</span></li>`,
    )
    .join("");
  return `<ul class="feature-cards" aria-label="Key features">${items}</ul>`;
}

export function homeHeroLeadHtml() {
  return `<p class="hero-lead">Push product photos, vintage portraits, app screenshots, or print-bound artwork to ×2 or ×4 using Real-ESRGAN inside your browser. WebGPU speeds things up when your GPU allows it; WASM keeps the same models working everywhere. Downloads are PNG or JPEG with no watermark and no cloud upload step.</p>`;
}