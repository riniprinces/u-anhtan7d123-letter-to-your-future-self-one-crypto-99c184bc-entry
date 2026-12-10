// Letter to your future self: one crypto lesson.
//
// The lesson, in one sentence: a plan you never write down is a plan
// you will abandon at 3 a.m. when the candles turn red. The letter below
// is the plan, written down at last, so future me does not have to pay
// for the same panic twice.
//
// This program writes that letter — exactly 447 characters — to
// output/entry.txt. Nothing else. Node 22, stdlib only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// Each block is one paragraph of the letter, in reading order.
const greeting = "Dear future me,";

const theMistake =
  "Remember that night in March when you sold everything at 3 a.m. " +
  "because the red candles would not stop? You locked in a 40% loss on " +
  "coins that doubled six months later — not because your plan was " +
  "wrong, but because you never wrote one down.";

const theRule =
  "So now you set your exit price before you buy, and you never open " +
  "the charts after midnight. The market will scare you again. Let it. " +
  "You already paid for this lesson once.";

const farewell = "Love, past you";

// Paragraphs are separated by a single blank line.
function assembleLetter(blocks) {
  return blocks.reduce((acc, block, index) => {
    return index === 0 ? block : `${acc}\n\n${block}`;
  }, "");
}

const letterBody = assembleLetter([greeting, theMistake, theRule, farewell]);

const destinationDir = resolve("output");
mkdirSync(destinationDir, { recursive: true });
const destinationFile = join(destinationDir, "entry.txt");
writeFileSync(destinationFile, letterBody, "utf8");

console.log(`Wrote ${letterBody.length} characters to output/entry.txt`);
