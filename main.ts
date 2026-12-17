import { mkdirSync, writeFileSync } from "node:fs";
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
const entry = "I left on time, but my cat sat on my keys - negotiations cost me twenty minutes and one can of tuna.";
writeFileSync(out + "/entry.txt", entry + "\n");
