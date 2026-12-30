// Local preview is confined to the loopback interface.
import { createServer } from "node:http";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const port = Number(process.env.MAA_PORT || 3000);
const types = {
  html: "text/html; charset=utf-8",
  css: "text/css",
  js: "text/javascript",
  woff2: "font/woff2",
  svg: "image/svg+xml",
  webp: "image/webp",
  xml: "application/xml",
  txt: "text/plain",
};
const { version, files } = JSON.parse(
  readFileSync(new URL("./manifest.json", import.meta.url)),
);
const routes = new Map();
for (const [file, sha] of Object.entries(files)) {
  assert(/^(?:[\w-]+\/)*[\w-][\w.-]*\.\w+$/.test(file));
  const body = readFileSync(new URL("./web/" + file, import.meta.url));
  assert.equal(
    createHash("sha256").update(body).digest("hex"),
    sha,
    "Integrity failure " + file,
  );
  const ext = file.split(".").pop();
  const html = ext === "html" ? body.toString() : "";
  const hashes = (pattern) =>
    Array.from(
      html.matchAll(pattern),
      (m) =>
        "'sha256-" + createHash("sha256").update(m[1]).digest("base64") + "'",
    ).join(" ");
  const csp =
    "default-src 'none'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'; connect-src 'none'; img-src 'self' data:; font-src 'self'; script-src 'self' " +
    hashes(/<script\b[^>]*>([^]*?)<\/script>/g) +
    "; style-src 'self' " +
    hashes(/<style\b[^>]*>([^]*?)<\/style>/g);
  routes.set(("/" + file).replace(/\/index\.html$/, "") || "/", {
    body,
    csp,
    type: types[ext],
  });
}
for (const path of ["/", "/404.html", "/500.html", "/contact", "/sitemap.xml"])
  assert(routes.has(path));
// Emit a provider-neutral edge contract for review without opening a socket.
if (process.argv[2] === "--policy") {
  const mapping = {};
  for (const [path, page] of routes) {
    if (path === "/professionals/medical-students") continue;
    const error = ["/404.html", "/500.html"].includes(path);
    mapping[path] = {
      file:
        page.type.startsWith("text/html") && !error
          ? (path === "/" ? "" : path) + "/index.html"
          : path,
      status: error ? Number(path.slice(1, 4)) : 200,
      headers: {
        "Content-Security-Policy": page.csp,
        "Content-Type": page.type,
        "Cache-Control": error
          ? "no-store"
          : path.startsWith("/_astro/")
            ? "public, max-age=31536000, immutable"
            : "public, max-age=0, must-revalidate",
      },
    };
  }
  console.log(
    JSON.stringify(
      {
        version,
        releaseAuthorized: false,
        canonicalOrigin: "https://www.maa42.com",
        methods: ["GET", "HEAD"],
        deniedMethodStatus: 405,
        unknownPathStatus: 404,
        redirects: {
          "/professionals/medical-students": "/professionals/students",
        },
        permanentStatus: 308,
        stripTrailingSlash: true,
        headers: {
          "X-Content-Type-Options": "nosniff",
          "Referrer-Policy": "no-referrer",
          "Strict-Transport-Security": "max-age=63072000",
          "X-Frame-Options": "DENY",
          "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
        },
        health: {
          path: "/healthz",
          body: { status: "ok", version },
          cache: "no-store",
        },
        routes: mapping,
      },
      null,
      2,
    ),
  );
  process.exit(0);
}
routes.set("/robots.txt", {
  body: "User-agent: *\nDisallow: /\n",
  type: types.txt,
});
routes.set("/healthz", {
  body: JSON.stringify({ status: "ok", version }),
  type: "application/json",
});
createServer((req, res) => {
  const path = req.url.split("?")[0];
  let status = 200;
  const key = path.replace(/\/+$/, "") || "/";
  const target =
    key === "/professionals/medical-students" ? "/professionals/students" : key;
  if (!["GET", "HEAD"].includes(req.method)) {
    status = 405;
    res.setHeader("Allow", "GET, HEAD");
  } else if (!routes.has(target) || target === "/404.html") status = 404;
  else if (target === "/500.html") status = 500;
  else if (target !== path) {
    status = 308;
    res.setHeader("Location", target);
  }
  const page = routes.get(
    status === 500 ? "/500.html" : status === 200 ? target : "/404.html",
  );
  res.writeHead(status, {
    "Content-Type": page.type,
    "Content-Security-Policy":
      page.csp ||
      "default-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Referrer-Policy": "no-referrer",
    "X-Robots-Tag": "noindex, nofollow",
    "Cache-Control": "private, no-store",
  });
  res.end(status === 308 || req.method === "HEAD" ? undefined : page.body);
}).listen(port, "127.0.0.1", () =>
  console.log("Private corporate review", version, port),
);
