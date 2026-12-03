// The Most Honest Warning Label for Humans.
// Writes one warning label for the box of a human being: a single line of
// plain text, at most 25 words and <=180 characters. The label names a truth
// almost everyone recognises in themselves — swearing they read the terms
// without reading them, then blaming everyone else — in the flat, deadpan
// voice of a printed warning. Witty, not crude; honest, not cruel.
//
// Run: node main.ts  (writes /output/entry.txt; override with
// MAKEFUN_OUTPUT_DIR for a local run)
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const ENTRY =
  "WARNING: This human will claim to have read the terms and conditions without reading them, then blame everyone else when it goes wrong.";

if ([...ENTRY].length > 180) throw new Error('entry over 180 characters');
if (ENTRY.trim().split(/\s+/).length > 25) throw new Error('entry over 25 words');
if (!ENTRY.trim()) throw new Error('entry is empty');

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'entry.txt'), ENTRY, 'utf8');
console.log(ENTRY);
