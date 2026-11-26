// One Line, No Deadline Met — make.fun bounty entry program.
//
// Writes exactly one line — a joke excuse for a missed deadline — to
// /output/entry.txt. Node stdlib only, no network, fully deterministic:
// the same entry is produced on every run.
//
// Bounty: https://make.fun/bounty/u-markk-st-one-line-no-deadline-met-6adc00ce
// Gate (from the bounty page): a single line, at most 200 characters,
// an excuse for a missed deadline, and nothing else — no picture,
// no link, no second line to set it up.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "I set five reminders for the deadline and snoozed every single one, so by the fifth the deadline had given up on me too.";

const MAX_CHARS = 200;
const OUT_PATH = "/output/entry.txt";

function fail(message: string): never {
  console.error(`gate failed: ${message}`);
  process.exit(1);
}

// --- Gate checks on the entry itself (before writing) ---
if (ENTRY.length === 0) fail("entry is empty");
if (ENTRY.length > MAX_CHARS) {
  fail(`entry is ${ENTRY.length} characters, over the ${MAX_CHARS} cap`);
}
if (/[\r\n]/.test(ENTRY)) fail("entry must be a single line");
if (/https?:\/\//.test(ENTRY)) fail("entry must not contain a link");
if (ENTRY !== ENTRY.trim()) fail("entry has leading or trailing whitespace");
// The line must actually be an excuse for a missed deadline: it has to
// name the deadline and give a first-person reason it was missed.
if (!/deadline/i.test(ENTRY)) fail("entry does not mention the deadline");
if (!/\b(I|my)\b/i.test(ENTRY)) {
  fail("entry does not read as a first-person excuse");
}

// --- Write, then read back and verify ---
mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, ENTRY, "utf8");

const bytes = readFileSync(OUT_PATH);
const readBack = bytes.toString("utf8");
if (readBack !== ENTRY) fail("read-back content differs from entry");
if (bytes.length !== Buffer.byteLength(ENTRY, "utf8")) {
  fail("read-back byte length differs from entry");
}

console.log(`entry (${ENTRY.length} chars, ${bytes.length} UTF-8 bytes):`);
console.log(ENTRY);
console.log(`wrote and verified ${OUT_PATH}`);
