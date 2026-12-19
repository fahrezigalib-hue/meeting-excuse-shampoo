// The Funniest Excuse for Missing a Meeting — make.fun one-liner entry.
// Writes the entry line to entry.txt in MAKEFUN_OUTPUT_DIR (or /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Sorry, I rehearsed my update in the shower and my shampoo promoted me to a longer meeting.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
