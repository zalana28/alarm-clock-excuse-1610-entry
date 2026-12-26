// Your Alarm Clock Writes Your Excuse Note
//
// How the line was built, in the clock's own voice:
//   1. Excuse-note framing: "Please excuse him" is the exact register
//      of a note handed to a teacher or a boss, which makes the clock
//      sound dutiful right up until it stops being dutiful.
//   2. Escalating evidence: rang on time, snoozed seven times, thrown
//      at the wall. Each beat shifts more blame onto the owner and
//      more sympathy onto the clock, and the snooze button takes its
//      share of the blame as the brief suggests.
//   3. Smug landing: "let us both have a lie-in" reveals the clock was
//      never a victim - it wanted the morning off too.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Please excuse him: I rang at 6:00, he snoozed me seven times and " +
  "threw me at the wall, so I took the hint and let us both have a " +
  "lie-in.";

function check(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be one line");
  }
  if (!/^[ -~]+$/.test(line)) {
    throw new Error("entry must be plain ASCII");
  }
  if (line.length > 180) {
    throw new Error(`entry is ${line.length} characters, over 180`);
  }
  if (!line.endsWith(".") || line.split(".").length !== 2) {
    throw new Error("entry must be exactly one sentence");
  }
}

check(LINE);
const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE + "\n", "utf8");
console.log(LINE);
console.log(`(${LINE.length} characters, written to ${out})`);
