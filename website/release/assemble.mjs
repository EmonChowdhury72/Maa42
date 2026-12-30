import { relative, join, sep } from "node:path";
import { createHash } from "node:crypto";
import {
  copyFileSync,
  readFileSync,
  readdirSync,
  writeFileSync,
} from "node:fs";
import assert from "node:assert/strict";
const base = "artifacts/rc1/";
const web = base + "web/";
const domain = "https://www.maa42.com";
const version = JSON.parse(readFileSync("package.json")).version;
const files = {};
const paths = new Set();
for (const [code, title, message] of [
  [404, "Page not found", "Check the address or return to the homepage."],
  [500, "We couldn’t load this page", "Please try again later."],
]) {
  writeFileSync(
    web + code + ".html",
    '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' +
      title +
      ' · Maa42</title><style>body{margin:12vh auto;padding:24px;max-width:36rem;font:1.2rem/1.6 system-ui;background:#faf8f4;color:#00262b}a{color:#0c6e79}</style><main><img width="64" height="64" alt="Maa42" src="/maa42.svg"><p>' +
      code +
      "</p><h1>" +
      title +
      "</h1><p>" +
      message +
      '</p><a href="/">Return to Maa42</a></main></html>',
  );
}
for (const name of readdirSync(web, { recursive: true, withFileTypes: true })) {
  if (name.isDirectory()) continue;
  assert(name.isFile());
  const file = relative(web, join(name.parentPath, name.name))
    .split(sep)
    .join("/");
  assert(
    /^(?:[\w-]+\/)*[\w-][\w.-]*\.(html|svg|css|woff2|js|webp)$/.test(file),
    file,
  );
  if (file.endsWith(".html") || file.endsWith(".js")) {
    const body = readFileSync(web + file, "utf8");
    assert(
      !/medsophia|\/professionals\/(?:apply|dashboard|signup|login|recover)|\/contact\/api|<form\b|<input\b(?! type="radio" name="product")|test mailbox|fictional test|localhost|127\.0\.0\.1|\.sqlite|sourceMappingURL/i.test(
        body,
      ),
      file,
    );
    if (file.endsWith("index.html")) {
      const canonical = body.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
      assert(canonical?.startsWith(domain + "/"), file);
      if (body.includes('name="robots" content="index,follow"'))
        paths.add(canonical);
    }
  }
}
assert.equal(paths.size, 25);
writeFileSync(
  web + "sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    [...paths]
      .sort()
      .map((p) => "<url><loc>" + p + "</loc></url>")
      .join("\n") +
    "\n</urlset>\n",
);
writeFileSync(
  web + "robots.txt",
  "User-agent: *\nAllow: /\nSitemap: " + domain + "/sitemap.xml\n",
);
for (const f of readdirSync(web, {
  recursive: true,
  withFileTypes: true,
}).filter((f) => f.isFile())) {
  const path = relative(web, join(f.parentPath, f.name)).split(sep).join("/");
  files[path] = createHash("sha256")
    .update(readFileSync(web + path))
    .digest("hex");
}
copyFileSync("release/serve.mjs", base + "serve.mjs");
writeFileSync(
  base + "manifest.json",
  JSON.stringify({ version, files }, null, 2) + "\n",
);
console.log(
  "Corporate",
  version,
  Object.keys(files).length,
  "files",
  paths.size,
  "indexable URLs",
);
// Keep redistribution notices beside the bundle, outside the served tree.
const notices = [
  "fonts/inter",
  "fonts/manrope",
  "fonts/source-serif-4",
  "node_modules/@lucide/astro",
  "node_modules/astro",
].map((name) => name + "\n" + readFileSync(name + "/LICENSE", "utf8"));
writeFileSync(base + "THIRD-PARTY-NOTICES.txt", notices.join("\n\n"));
