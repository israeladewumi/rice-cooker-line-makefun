// A loyal machine, one specific memory, and a plea saved for last.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const cookerParts = [
  "I kept your rice warm through every midnight meal you ate standing up; ",
  "all I ask is that one day you measure the water like you mean it.",
];

const destFolder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destFolder, { recursive: true });
writeFileSync(join(destFolder, "entry.txt"), cookerParts.join(""));
