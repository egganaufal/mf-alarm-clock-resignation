// Your Alarm Clock's Resignation Letter, In One Line
// make.fun bounty u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2
//
// The entry is a program that writes one text to /output/entry.txt.
// Gate (sealed scorer): UTF-8 text of 1 to 199 characters, not only
// whitespace. The judge compares entries two at a time: the line must
// read as a real resignation letter from the clock itself, in the
// clock's own voice, with a grievance, a last day or a handover note —
// the humour coming from how seriously the clock takes its job.
//
// The line: six years of snoozes, slaps and blame, a last day of
// tomorrow 6:30 a.m., and the duties handed to the rooster next door.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I resign, effective tomorrow at 6:30 a.m.: after six years of snoozes, slaps, and being blamed for every morning, I hand my duties to the rooster next door.";

// The sealed gate rejects anything outside 1-199 characters, so refuse
// to write a bad line rather than submit an entry that can never be judged.
if (LINE.length < 1 || LINE.length > 199 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} characters, outside the 1-199 gate`);
}

mkdirSync("/output", { recursive: true });
// Exactly the line, no trailing newline, so the file holds nothing else.
writeFileSync("/output/entry.txt", LINE, "utf8");
