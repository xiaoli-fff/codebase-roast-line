// codebase-roast-line — writes the roast to the output file.
//
// The entry itself is a single fixed string; everything below exists only to
// make sure that string is well-formed before it ever touches disk. If any
// check fails the program throws and no file is created, so a bad entry can
// never be submitted by accident.

import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Your users table has a column called data2 because data was full, and last week's migration quietly added data3.";

// Every rule the entry has to satisfy, as a label plus a test. Adding a new
// rule means adding one more pair here — nothing else in the file changes.
const RULES: Array<[string, (text: string) => boolean]> = [
  ["length between 1 and 180 characters", (text) => text.length >= 1 && text.length <= 180],
  ["not only whitespace", (text) => text.trim().length > 0],
  ["a single line", (text) => !text.includes("\n") && !text.includes("\r")],
  [
    "no control characters",
    (text) => [...text].every((ch) => {
      const code = ch.codePointAt(0) ?? 0;
      return code >= 0x20 && code !== 0x7f;
    }),
  ],
];

function checkEntry(text: string): void {
  for (const [label, test] of RULES) {
    if (!test(text)) {
      throw new Error(`Entry failed validation: ${label}`);
    }
  }
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function main(): void {
  checkEntry(ENTRY);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), `${ENTRY}\n`, "utf8");
}

main();
