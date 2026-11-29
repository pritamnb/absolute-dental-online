// Runs after `vite build` + the SSR build. Puts the rendered page into
// dist/index.html so crawlers that don't run JavaScript see the content,
// injects SEO tags and JSON-LD, and writes robots.txt + sitemap.xml.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.resolve(import.meta.dirname, "..");
const dist = path.join(root, "dist");
const ssrEntry = path.join(root, "dist-ssr", "entry-server.js");

const { render, jsonLd, SITE } = await import(pathToFileURL(ssrEntry).href);

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const abs = (p) => `${SITE.url}${p}`;

const head = [
  `<link rel="canonical" href="${SITE.url}/" />`,
  `<meta name="robots" content="index, follow, max-image-preview:large" />`,
  `<meta property="og:type" content="website" />`,
  `<meta property="og:site_name" content="${esc(SITE.name)}" />`,
  `<meta property="og:title" content="${esc(SITE.title)}" />`,
  `<meta property="og:description" content="${esc(SITE.description)}" />`,
  `<meta property="og:url" content="${SITE.url}/" />`,
  `<meta property="og:image" content="${abs(SITE.image)}" />`,
  `<meta property="og:locale" content="en_IN" />`,
  `<meta name="twitter:card" content="summary_large_image" />`,
  `<meta name="twitter:title" content="${esc(SITE.title)}" />`,
  `<meta name="twitter:description" content="${esc(SITE.description)}" />`,
  `<meta name="twitter:image" content="${abs(SITE.image)}" />`,
  ...jsonLd().map(
    (d) => `<script type="application/ld+json">${JSON.stringify(d).replace(/</g, "\\u003c")}</script>`,
  ),
].join("\n    ");

const indexPath = path.join(dist, "index.html");
let html = fs.readFileSync(indexPath, "utf8");

if (!html.includes('<div id="root"></div>')) throw new Error("root placeholder not found in dist/index.html");
html = html
  .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(SITE.title)}</title>`)
  .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${esc(SITE.description)}" />`)
  .replace("</head>", `    ${head}\n  </head>`)
  .replace('<div id="root"></div>', `<div id="root">${render()}</div>`);
fs.writeFileSync(indexPath, html);

fs.writeFileSync(
  path.join(dist, "robots.txt"),
  `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${SITE.url}/sitemap.xml\n`,
);
fs.writeFileSync(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${SITE.url}/</loc>\n    <lastmod>${new Date().toISOString().slice(0, 10)}</lastmod>\n  </url>\n</urlset>\n`,
);

fs.rmSync(path.join(root, "dist-ssr"), { recursive: true, force: true });
console.log(`prerendered ${indexPath} (${html.length} bytes), robots.txt, sitemap.xml`);
