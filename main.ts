import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// One line in the rice cooker's voice, after years on the counter.
const entryParts = [
  "Six years of guessed water, midnight meals eaten standing up, ",
  "and a burnt bottom scraped in secret, and I still keep it warm for you.",
];
const entry = entryParts.join("");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(entryFile, entry, "utf8");
