// One-star review, written by the cat.
// Writes the cat's verdict on its owner's work-from-home setup to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const review =
  "One star. He stole my sunny spot for a standing desk, hogs MY keyboard, and gasps when I nap on his laptop mid-call.";

function resolveOutputDir(): string {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  return outDir;
}

function main(): void {
  // Paths resolve relative to this script file, never process.cwd().
  const scriptDir = dirname(fileURLToPath(import.meta.url));

  // Gate: UTF-8 text, 1 to 130 characters (entry is 116 chars).
  if (review.length < 1 || review.length > 130) {
    throw new Error(`Review length ${review.length} is outside the 1-130 character gate`);
  }

  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), review + "\n", "utf8");
  console.log(`Wrote entry.txt (${review.length + 1} bytes) to ${outDir} (from ${scriptDir})`);
}

main();
