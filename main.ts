// One Line, No Mercy: Roast Your Codebase — one original one-line roast
// of a messy codebase, written to entry.txt.
//
// The entry is a single line of plain text (at most 180 characters, no
// control characters). Every rule is checked by its own validator; if the
// line ever broke a rule, the program fails instead of writing a bad entry.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 180;

const LINE =
  "Your users table has a column called data2 because data was full, and last week's migration quietly added data3.";

type Check = (text: string) => string | null;

interface Rule {
  name: string;
  test: Check;
}

function checkLength(text: string): string | null {
  if (text.length < 1 || text.length > MAX_CHARS) {
    return "entry must be between 1 and 180 characters";
  }
  return null;
}

function checkNotBlank(text: string): string | null {
  if (text.trim().length === 0) {
    return "entry must not be only whitespace";
  }
  return null;
}

function checkSingleLine(text: string): string | null {
  if (text.includes("\n") || text.includes("\r")) {
    return "entry must be a single line";
  }
  return null;
}

function checkNoControlChars(text: string): string | null {
  for (const ch of text) {
    const code = ch.codePointAt(0);
    if (code !== undefined && (code < 0x20 || code === 0x7f)) {
      return "entry must not contain control characters";
    }
  }
  return null;
}

// Each gate rule is now a named record, so a failure names the rule that
// caught it instead of only the message.
const RULES: Rule[] = [
  { name: "length", test: checkLength },
  { name: "not-blank", test: checkNotBlank },
  { name: "single-line", test: checkSingleLine },
  { name: "no-control-chars", test: checkNoControlChars },
];

function collectProblems(text: string): string[] {
  const problems: string[] = [];
  for (const rule of RULES) {
    const problem = rule.test(text);
    if (problem !== null) {
      problems.push(`${rule.name}: ${problem}`);
    }
  }
  return problems;
}

function assertValidEntry(text: string): void {
  const problems = collectProblems(text);
  if (problems.length > 0) {
    throw new Error(problems.join("; "));
  }
}

function writeEntry(outDir: string, text: string): void {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
}

function main(): void {
  assertValidEntry(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  writeEntry(outDir, LINE);
}

main();
