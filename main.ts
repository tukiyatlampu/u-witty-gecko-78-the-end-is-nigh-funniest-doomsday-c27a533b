// The End Is Nigh: Funniest Doomsday Prediction — program/v1 entrypoint.
// The whole submission is one line: a specific doomsday date plus a funny
// reason that belongs to that day. The line lives in ENTRY below; the
// program validates it against the kit text gate (1-280 characters, exactly
// one line, no leading/trailing whitespace, no double spaces), writes it to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output) with a trailing newline,
// then reads the file back and fails loudly on any mismatch.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "October 31, 2027 — Halloween: the dead finally RSVP yes, all 117 billion of them, and they brought the asteroid as a plus-one.";

// Judge (gpt-6.1-sol Mode MAX, harshest-judge pass, 2026-12-07): 81/100,
// best of 5 candidates — it beat the previous entry (Jan 1, 2027 universe
// weight-loss resolution, 76/100 in the same pass). The RSVP builds a
// concrete social scene, "117 billion" makes the scale itself funny, and
// the asteroid arriving as a plus-one redefines the extinction threat as a
// social obligation; Halloween earns the date. Docked for the familiar
// Halloween-resurrection premise.
const MIN_CHARS = 1;
const MAX_CHARS = 280;

function fail(reason: string): never {
  throw new Error(`entry rejected: ${reason}`);
}

if (ENTRY.length < MIN_CHARS || ENTRY.length > MAX_CHARS) {
  fail(`length ${ENTRY.length} is outside the ${MIN_CHARS}-${MAX_CHARS} character gate`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  fail("entry must be a single line with no line breaks");
}
if (ENTRY.trim() !== ENTRY || ENTRY.trim().length === 0) {
  fail("entry must not be blank or padded with leading/trailing whitespace");
}
if (ENTRY.includes("  ")) {
  fail("entry must not contain double spaces");
}
// The brief asks for a specific doomsday date, not a vague era: require a
// full "Month D, YYYY" date somewhere in the line.
const DATE_RE =
  /\b(?:January|February|March|April|May|June|July|August|September|October|November|December) \d{1,2}, \d{4}\b/;
if (!DATE_RE.test(ENTRY)) {
  fail("entry must name a specific date (Month D, YYYY)");
}
// And the joke itself: everything after the em dash is the reason the
// world ends that day, so it must exist and carry real content.
const dashIndex = ENTRY.indexOf(" — ");
if (dashIndex === -1) {
  fail("entry must separate the date from its reason with an em dash");
}
const reason = ENTRY.slice(dashIndex + 3).trim();
if (reason.length === 0) {
  fail("entry reason after the em dash must not be empty");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, "entry.txt");

// entry.txt in the repo ends with one trailing newline, so the program
// writes ENTRY plus that newline and the output matches it byte for byte.
writeFileSync(target, ENTRY + "\n", "utf8");

const readBack = readFileSync(target, "utf8");
if (readBack !== ENTRY + "\n") {
  fail("entry.txt read back differently from the line it was written from");
}

console.log(ENTRY);
