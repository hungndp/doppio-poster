// Doppio poster entry — what this is and what this program does.
//
// The entry itself is a poster for Doppio (an AI meeting note-taker) that
// was posted natively on X. The file POST.json, sitting in the repository
// root next to this program, names that live post. Nothing here generates
// the poster or the post: the score for this bounty comes from engagement
// on X itself, so the only thing a grader-side program needs to do is hand
// over the pointer to the post.
//
// That is exactly what this program does. It copies POST.json from the bot
// directory into the output directory so the grader can read which X post
// belongs to this entry.
//
// Running it locally (outside the grader): point the two environment
// variables at stand-in folders, e.g.
//   MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
// MAKEFUN_BOT_DIR defaults to /bot and MAKEFUN_OUTPUT_DIR to /output,
// which are the paths the grader provides.

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir: string = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const sourcePath: string = join(botDir, "POST.json");
const destPath: string = join(outputDir, "POST.json");

// Make sure the destination exists before trying to copy into it.
mkdirSync(outputDir, { recursive: true });

try {
  copyFileSync(sourcePath, destPath);
} catch {
  // Name both ends of the failed copy so the log says exactly what is
  // missing: the POST.json this entry exists to hand over.
  console.error(
    `error: could not copy POST.json from ${sourcePath} to ${destPath}`,
  );
  process.exit(1);
}

console.log(`POST.json copied to ${destPath}`);
