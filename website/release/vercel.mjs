// Emit a static Vercel Build Output API v3 bundle from RC1's verified edge policy.
// Only generated files go into output. Project linking stays in .vercel/project.json.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync, copyFileSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";

const base = "artifacts/rc1";
const raw = execFileSync(process.execPath, [
  join(base, "serve.mjs"),
  "--policy",
]);
const edge = JSON.parse(raw);
writeFileSync(join(base, "edge.json"), raw);
const preview =
  process.argv.includes("--preview") || process.env.VERCEL_ENV === "preview";
const output = ".vercel/output";
const assets = join(output, "static");
rmSync(output, { recursive: true, force: true });
mkdirSync(assets, { recursive: true });

const headers = {
  ...edge.headers,
  ...(preview ? { "X-Robots-Tag": "noindex, nofollow" } : {}),
};
const routes = [];
const literal = (path) => path.replaceAll(".", "\\.");
const methods = edge.methods;
const redirect = (src, location) =>
  routes.push({
    src,
    methods,
    status: edge.permanentStatus,
    headers: { ...headers, Location: location, "Cache-Control": "no-store" },
  });
for (const [from, to] of Object.entries(edge.redirects)) {
  assert(edge.routes[to]);
  redirect("^" + literal(from) + "/?$", to);
}
for (const [path, entry] of Object.entries(edge.routes)) {
  const file = entry.file.slice(1);
  const target = join(assets, file);
  mkdirSync(dirname(target), { recursive: true });
  if (preview && path === "/robots.txt") {
    writeFileSync(target, "User-agent: *\nDisallow: /\n");
  } else {
    copyFileSync(join(base, "web", file), target);
  }
  if (file.endsWith("/index.html")) redirect("^" + literal(path) + "/+$", path);
  routes.push({
    src: "^" + literal(path) + "$",
    methods,
    dest: entry.file,
    ...(entry.status === 200 ? {} : { status: entry.status }),
    headers: { ...headers, ...entry.headers },
  });
}
writeFileSync(join(assets, "healthz.json"), JSON.stringify(edge.health.body));
routes.push({
  src: "^/healthz$",
  dest: "/healthz.json",
  methods,
  headers: {
    ...headers,
    "Content-Type": "application/json",
    "Cache-Control": "no-store",
  },
});
const missing = edge.routes["/404.html"];
routes.push({
  src: "^/.*$",
  methods,
  status: 404,
  dest: missing.file,
  headers: { ...headers, ...missing.headers },
});
routes.push({
  src: "^/.*$",
  status: 405,
  headers: {
    ...headers,
    Allow: methods.join(", "),
    "Cache-Control": "no-store",
  },
});
writeFileSync(
  join(output, "config.json"),
  JSON.stringify({ version: 3, routes }, null, 2) + "\n",
);
console.log(
  "Vercel static output:",
  output,
  preview ? "(preview)" : "(publication settings)",
);
