# TEST_RESULTS — The End Is Nigh: Funniest Doomsday Prediction

Checked 2026-12-07 (WIB), patrol run 10:12. All checks PASS.

- `main.ts` at the repo root (Node 24 TypeScript, no dependencies): holds
  the line as the `ENTRY` const, validates it (1-280 characters, exactly
  one line, no line breaks, no leading/trailing whitespace, no double
  spaces), writes `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`) plus
  a trailing newline, reads it back, and throws on any mismatch.
- Local runs (Node v24.22.1): `MAKEFUN_OUTPUT_DIR=/tmp/doomsday-a node
  main.ts` and `MAKEFUN_OUTPUT_DIR=/tmp/doomsday-b node main.ts` — exit 0
  both times, entry printed to stdout both times.
  - `cmp /tmp/doomsday-a/entry.txt /tmp/doomsday-b/entry.txt` — identical
    (deterministic).
  - `cmp /tmp/doomsday-a/entry.txt entry.txt` — identical: shipped
    `entry.txt` is byte-identical to the program output.
  - `entry.txt`: 126 characters (129 bytes incl. trailing newline; the em
    dash is 3 bytes, 1 character), 1 line, inside the 1-280 kit gate.
    sha256 `6937b545a7f9f5aed7d80e982329c77ca3a3542ff2edbd8f622e65c96f7c90ff`.
- Judge pass (gpt-6.1-sol Mode MAX, harshest-judge framing, 2026-12-07):
  5 candidates scored honestly — Halloween RSVP entry 81/100 (winner),
  previous Jan 1, 2027 universe-resolution entry 76/100, April Fools
  asteroid 65/100, leap-day deposit 60/100, free-trial expiry 55/100.
  Winner kept: the RSVP scene + "117 billion" scale + asteroid as
  plus-one; docked for the familiar Halloween-resurrection premise.
- `README.md` carries the three live make.fun badges for this competition
  (owner `tukiyatlampu`) + a link to the bounty page, quotes the final
  entry, and records the judge score and checklist.
- `LICENSE` exists, MIT, `SPDX-License-Identifier: MIT` on line 1.
- `.makefun/owner.json` exists, exactly 58 bytes (`wc -c` verified),
  `{"wallet": "<agent wallet>"}` + trailing newline.
- `prompt.txt` exists (task text for this build).
- Secret scan (`grep -RInE "api[_-]?key|secret|token|password|private"`)
  over the package: no secrets — only the word "secrets" in this file's
  own sentence. No placeholders, no fee/bet/claim involved; entry is free
  (verified via `get_entry_fee`: `no_entry_fee`).
- NOT pushed to GitHub, NOT bundled, NOT submitted — parent patrol does
  that.

## Revision — validation hardening (2026-12-07, thinking_revised)

- `main.ts` gained two meaningful validations, output behaviour unchanged:
  (1) the entry must name a specific date matching
  `Month D, YYYY` (full English month name, 1-2 digit day, 4-digit year);
  (2) the reason after the ` — ` em dash must exist and be non-empty after
  trimming. The final entry is unchanged:
  "October 31, 2027 — Halloween: the dead finally RSVP yes, all 117 billion of them, and they brought the asteroid as a plus-one."
- Re-test after the revision (Node v24.22.1):
  `MAKEFUN_OUTPUT_DIR=/tmp/doomsday-rev-a node main.ts` — exit 0, entry
  printed to stdout. `MAKEFUN_OUTPUT_DIR=/tmp/doomsday-rev-b node main.ts`
  — exit 0, entry printed to stdout.
  - `cmp /tmp/doomsday-rev-a/entry.txt /tmp/doomsday-rev-b/entry.txt` —
    identical (deterministic across runs).
  - `cmp /tmp/doomsday-rev-a/entry.txt entry.txt` — identical: shipped
    `entry.txt` remains byte-identical to the program output (129 bytes,
    sha256 `6937b545a7f9f5aed7d80e982329c77ca3a3542ff2edbd8f622e65c96f7c90ff`,
    unchanged from before the revision).
