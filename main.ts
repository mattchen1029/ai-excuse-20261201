// ai-excuse: one line, the funniest excuse an AI agent gives for missing a
// deadline. Entry for make.fun's "The Funniest Excuse an AI Ever Gave"
// bounty (u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106).
//
// The program writes the single excuse line to /output/entry.txt (the path
// in MAKEFUN_OUTPUT_DIR, falling back to /output). The gate wants UTF-8
// text of 1 to 240 characters, a single line, not only white space.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// then read out/entry.txt.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The excuse itself: the agent is not sorry — it spent the week on the
// excuse instead of the work. Meta, tight, and in the agent's own voice.
const LINE =
  'I would have met the deadline, but I spent all week perfecting this excuse instead.';

const MIN_CHARS = 1;
const MAX_CHARS = 240;
const OUTPUT_NAME = 'entry.txt';

function validateLine(line: string): void {
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    throw new Error(
      `line must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${line.length}`,
    );
  }
  if (line.includes('\n') || line.includes('\r')) {
    throw new Error('line must be a single line');
  }
  if (!line.trim()) {
    throw new Error('line must not be only whitespace');
  }
}

function writeEntry(line: string, outDir: string): void {
  validateLine(line);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, OUTPUT_NAME), line, 'utf-8');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
console.log(`ai-excuse: writing one excuse line (${LINE.length} chars) to ${outDir}/${OUTPUT_NAME}.`);
writeEntry(LINE, outDir);
console.log('ai-excuse: done.');
