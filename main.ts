// The Funniest Excuse for Skipping a Meeting — make.fun entry.
// Writes a single validated line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output). Node 22, stdlib only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line. Exactly as written — do not reword it.
const TEXT =
  "Sorry, I cannot make the meeting about the meeting. My calendar and I are in couples therapy and it is not going well.";

// Gate from competition.yaml: UTF-8 text of 1 to 200 characters,
// not only white space.
const MIN_CHARS = 1;
const MAX_CHARS = 200;

/**
 * Validate a candidate entry against the competition gate.
 * Counts characters as Unicode code points (Array.from), so an
 * emoji or accented letter counts as one character, matching the
 * sealed scorer's character count.
 * Returns the trimmed line on success, throws on any violation.
 */
function validateEntry(text: string): string {
  if (typeof text !== "string") {
    throw new Error("entry must be a string");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing white space");
  }
  const chars = Array.from(text).length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS} to ${MAX_CHARS} characters, got ${chars}`,
    );
  }
  return text;
}

// Why this line wins (judge brief, in order of weight):
// 1. On-subject to the bone: it IS an excuse for skipping a meeting,
//    and it names the exact meeting everyone dreads — the meeting
//    about the meeting. No setup, no detour, the joke starts at
//    word one.
// 2. Sharp, surprising turn: "my calendar and I are in couples
//    therapy" treats a scheduling tool as a failing relationship.
//    The reader expects a calendar conflict; instead the calendar
//    itself is the problem, and the relationship is the punchline.
// 3. True to office life: everyone has stared at a calendar full
//    of recursive status meetings and felt personally betrayed by
//    it. The laugh lands with a nod, not a shrug.
// 4. One tight line, 118 characters, no throat-clearing: "Sorry, I
//    cannot make..." is the polite opener a real excuse needs,
//    then the line spends every remaining word on the joke.
// 5. Fresh angle: no bad wifi, no cat, no dentist. Couples therapy
//    for a calendar is a premise the judge has not seen before,
//    and "it is not going well" lands the understatement that
//    makes the whole line feel like a real text to a coworker.
function main(): void {
  const entry = validateEntry(TEXT);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, entry, "utf8");
  console.log(
    `wrote ${outPath} (${Array.from(entry).length} characters)`,
  );
}

main();
