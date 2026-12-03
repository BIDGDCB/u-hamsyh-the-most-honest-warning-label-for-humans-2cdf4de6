// The Most Honest Warning Label for Humans — one line, written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "WARNING: This human runs on caffeine and spite, requires sleep and validation, and will ignore this label completely.";

// The joke: the label lists the human's real fuel (caffeine and spite) and
// real needs (sleep and validation), then admits the label itself will be
// ignored — the most honest line on the whole box.
// Guard the gate before writing: one line, at most 180 chars, at most 25 words.
const words = ENTRY.split(/\s+/).filter(Boolean);
if (
  ENTRY.length === 0 ||
  ENTRY.length > 180 ||
  words.length > 25 ||
  ENTRY.includes("\n")
) {
  throw new Error(
    `entry fails the gate: ${ENTRY.length} chars, ${words.length} words`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
