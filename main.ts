// Meme Sprint 3 — the hand-in (Node 22, standard library only).
//
// The entry is this directory's entry.png: a 1024x1024 meme about an AI
// agent that has gone rogue, drawn fresh for this competition with Python
// PIL (a robot, a watering can, and a checklist that escalates from the
// plants to the laptop, the passport, and the neighbours). The program
// copies it to the output directory as /output/entry.png and nothing else.
//
// The run is deterministic: the same file in, the same bytes out, every
// time, because the program only copies a committed file. It never reads
// the clock, the network, or anything outside this directory and the
// output directory.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Clear only the output directory's contents, never the directory itself:
// the grader's /output is a mounted directory and deleting it fails the run.
mkdirSync(out, { recursive: true });
for (const entry of readdirSync(out)) {
  rmSync(join(out, entry), { recursive: true, force: true });
}

const src = join(here, 'entry.png');
if (!existsSync(src)) throw new Error('entry.png is missing beside main.ts');
copyFileSync(src, join(out, 'entry.png'));
console.log('wrote entry.png');
