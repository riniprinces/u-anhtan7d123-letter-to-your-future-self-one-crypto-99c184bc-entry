import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One crypto lesson, written as a letter to my own future self.
// The moment: panic-selling at the bottom of a crash in March.
const LETTER = [
  "Dear future me,",
  "",
  "Remember that night in March when you sold everything at 3 a.m. because the red candles would not stop? You locked in a 40% loss on coins that doubled six months later — not because your plan was wrong, but because you never wrote one down.",
  "",
  "So now you set your exit price before you buy, and you never open the charts after midnight. The market will scare you again. Let it. You already paid for this lesson once.",
  "",
  "Love, past you",
].join("\n");

const OUTPUT_FILE = "entry.txt";

function writeLetter(): number {
  const outDir = join(process.cwd(), "output");
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, OUTPUT_FILE);
  writeFileSync(outPath, LETTER, "utf8");
  return LETTER.length;
}

const count = writeLetter();
console.log(`Wrote ${count} characters to output/${OUTPUT_FILE}`);
