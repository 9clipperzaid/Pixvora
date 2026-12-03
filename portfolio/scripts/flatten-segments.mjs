// Runs after `next build` (npm "postbuild").
//
// With `output: "export"`, Next writes link-prefetch data as nested files, e.g.
//   out/about/__next.about/__PAGE__.txt
// but the browser requests a flat name in the same folder:
//   out/about/__next.about.__PAGE__.txt
// A static host (Render) has no rewrite for this, so prefetches 404. This script writes the
// flat copies next to the nested ones. Pages work without it; it just restores instant navigation.
import { cpSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const out = new URL("../out", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
if (!existsSync(out)) process.exit(0);

let count = 0;
function walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (!statSync(full).isDirectory()) continue;
    if (name === "_next") continue;
    if (name.startsWith("__next.")) flatten(dir, full);
    else walk(full);
  }
}
function flatten(pageDir, segDir) {
  for (const name of readdirSync(segDir)) {
    const full = join(segDir, name);
    if (statSync(full).isDirectory()) { flatten(pageDir, full); continue; }
    const flat = relative(pageDir, full).split(sep).join(".");
    cpSync(full, join(pageDir, flat));
    count++;
  }
}
walk(out);
console.log(`flatten-segments: wrote ${count} prefetch file(s)`);
