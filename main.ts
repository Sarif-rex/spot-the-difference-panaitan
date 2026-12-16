// Panaitan Night Sky — Spot the Difference
// Entry program for the make.fun bounty "Make the best spot the difference game".
// Run with Node.js 22.18 or later:  node main.ts
// It writes the playable static game (and screenshots, when present) to out/.

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root: string = dirname(fileURLToPath(import.meta.url));
const out: string = join(root, "out");

function copyInto(from: string, to: string): number {
  if (!existsSync(from)) return 0;
  mkdirSync(to, { recursive: true });
  cpSync(from, to, { recursive: true });
  let count = 0;
  for (const entry of readdirSync(to, { recursive: true })) {
    if (statSync(join(to, String(entry))).isFile()) count += 1;
  }
  return count;
}

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

const gameFiles: number = copyInto(join(root, "game"), out);
const shots: number = copyInto(join(root, "screenshots"), join(out, "screenshots"));

console.log("Panaitan Night Sky — Spot the Difference");
console.log(`Wrote ${gameFiles} game file(s) to out/ (open out/index.html in a desktop browser).`);
console.log(
  shots > 0
    ? `Copied ${shots} screenshot file(s) to out/screenshots/.`
    : "No screenshots yet: add 3 or 4 real renders under screenshots/.",
);
