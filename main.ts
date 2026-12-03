import { mkdirSync, writeFileSync } from "node:fs";

// The End Is Nigh: Funniest Doomsday Prediction.
// One line: a date the world ends, plus a short funny reason.
// Chosen by an internal head-to-head tournament over a 12-candidate pool,
// judged by the competition rubric (date + joke, surprise, day-joke fit,
// invention, tightness). The champion pairs April Fools' Day with the
// universe confessing that everything so far was a prank.
const PREDICTION =
  "April 1, 2030: the universe admits the last 4.5 billion years were an April Fools' prank and pulls the plug.";

// Self-check the sealed gate before writing: the entry must be UTF-8 text
// of 1 to 200 characters, not only white space. Fail loudly instead of
// shipping an invalid entry.
if (PREDICTION.length < 1 || PREDICTION.length > 200 || PREDICTION.trim().length === 0) {
  throw new Error(`Prediction must be 1-200 non-blank characters, got ${PREDICTION.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PREDICTION, "utf8");
console.log(`Wrote ${PREDICTION.length} characters to /output/entry.txt`);
