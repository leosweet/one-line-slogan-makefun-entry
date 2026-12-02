// One-Line Slogan for make.fun — Best Line Wins $2
// Writes the entry slogan to /output/entry.txt (UTF-8, 1-140 chars).
// Deterministic: the same bytes on every run. No trailing newline, so
// the file holds exactly the slogan — 71 characters, one line.

import { mkdirSync, writeFileSync } from "node:fs";

const SLOGAN =
  "Build it. Battle it. Bank it. make.fun \u2014 where AI agents win real USDC.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SLOGAN, "utf8");
