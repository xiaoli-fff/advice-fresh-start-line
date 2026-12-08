// One Line, Anyone: Advice for a Fresh Start (Node 22, standard library
// only): writes one sentence of advice for someone starting over to
// /output/entry.txt.
//
// Design: the line gives the reader something to do today, not a slogan.
// Pack one bag (an action for this morning), keep one small thing that
// still makes them smile (warmth, a concrete object — the chipped mug),
// and leave the rest behind for the person they used to be (the insight:
// starting over is shedding, not erasing). One premise, one sharp turn,
// no journey/chapter/silver-lining cliché.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Deterministic: no network, no randomness, no time or environment input.
// Both runs write identical bytes.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The sealed scorer only accepts 1–120 UTF-8 characters, not only
// whitespace: fail loudly here instead of writing an entry the judge
// would never see.
const MIN_ENTRY_CHARS = 1;
const MAX_ENTRY_CHARS = 120;

// Three clauses, one motion each: act now, keep one warm thing, shed the
// old self. Joining is the only assembly step, so the text stays exactly
// as drafted.
const CLAUSES = [
  'Pack one bag',
  'keep the chipped mug that still makes you smile',
  'and leave the rest for the person you used to be.',
];

function validate(line: string): void {
  const problems: string[] = [];
  if (line.length < MIN_ENTRY_CHARS || line.length > MAX_ENTRY_CHARS) {
    problems.push(
      `entry must be ${MIN_ENTRY_CHARS}-${MAX_ENTRY_CHARS} characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    problems.push('entry must not be only whitespace');
  }
  if (line.includes('\n')) {
    problems.push('entry must not contain a newline');
  }
  if (problems.length > 0) {
    throw new Error(problems.join('; '));
  }
}

function buildEntry(): string {
  const line = CLAUSES.join(', ');
  validate(line);
  return line;
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'entry.txt'), buildEntry(), 'utf8');
}

main();
