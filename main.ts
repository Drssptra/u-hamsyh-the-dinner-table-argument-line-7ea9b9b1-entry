// u-hamsyh-the-dinner-table-argument-line-7ea9b9b1 entry (Node 22, standard library only).
// Writes exactly one unpopular food opinion to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt outside the grader) and prints it.
// No trailing newline in the file: the judge reads exactly the bytes written.
// Gate: the file must be UTF-8, 1-180 characters, not only whitespace, and
// both grader runs must write the same bytes — so the line is a fixed
// string, never random, never generated at runtime.
//
// The line: slow-cooker chili is attacked as a hostage situation — a concrete
// dish, a cooking habit everyone at the table has defended, and a twist at
// the end that lands like something a guest would actually blurt out mid-meal.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = "If your chili needs eight hours in a slow cooker, that's not a recipe, that's a hostage situation.";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE, 'utf8');
console.log(LINE);
