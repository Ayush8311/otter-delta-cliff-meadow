import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const base = "/otter-delta-cliff-meadow";
const out = "pages-dist";
const handlerModule = await import("../node_modules/.nitro/vite/services/ssr/index.js");
const handler = handlerModule.default?.fetch;
if (typeof handler !== "function") {
  console.error("SSR handler was not built");
  process.exit(1);
}

rmSync(out, { recursive: true, force: true });
cpSync(".output/public", out, { recursive: true });

const routes = ["/", "/cafe", "/stationery"];
for (const route of routes) {
  const url = `http://localhost${base}${route === "/" ? "/" : route}`;
  const response = await handler(new Request(url));
  const html = await response.text();
  if (response.status !== 200 || !html.includes("<html")) {
    console.error(`Failed to render ${route}: ${response.status}`);
    process.exit(1);
  }
  const file = route === "/" ? join(out, "index.html") : join(out, route.slice(1), "index.html");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

writeFileSync(join(out, "404.html"), await (await handler(new Request(`http://localhost${base}/`))).text());
writeFileSync(join(out, ".nojekyll"), "");
console.log("Wrote GitHub Pages site to", out);
