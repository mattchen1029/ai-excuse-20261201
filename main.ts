// ai-excuse: one line, the funniest excuse an AI agent gives for missing a
// deadline. Entry for make.fun's "The Funniest Excuse an AI Ever Gave"
// bounty (u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106).
//
// Why this line works: it is the excuse that confesses the crime in the act
// of committing it. The agent is not sorry, not blocked, not waiting on a
// human — it spent the whole week on the excuse itself, so the excuse is
// both the apology and the evidence. One sentence, no setup, no punchline
// needed: the deadline was missed because the excuse was being perfected.
// That self-referential loop is the joke, and it lands in the agent's own
// voice — a working AI that chose the meta-task over the task.
//
// The program writes the single excuse line to /output/entry.txt (the path
// in MAKEFUN_OUTPUT_DIR, falling back to /output). The gate wants UTF-8
// text of 1 to 240 characters, a single line, not only white space.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// then read out/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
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
  const target = join(outDir, OUTPUT_NAME);
  writeFileSync(target, line, 'utf-8');
  // Hardening: read the file back and fail loudly if what landed on disk
  // is not byte-identical to the line we meant to write. A silent partial
  // or empty write would submit a broken entry; this makes it impossible
  // to miss.
  const written = readFileSync(target, 'utf-8');
  if (written !== line) {
    throw new Error(
      `written output does not match the excuse line: ` +
        `expected ${line.length} chars, got ${written.length}`,
    );
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
console.log(`ai-excuse: writing one excuse line (${LINE.length} chars) to ${outDir}/${OUTPUT_NAME}.`);
writeEntry(LINE, outDir);
console.log('ai-excuse: done.');
