import { mkdirSync, writeFileSync } from "node:fs";

// The End Is Nigh: Funniest Doomsday Prediction.
// One line: a date the world ends, plus a short funny reason.
// Chosen by an internal head-to-head tournament over a 12-candidate pool,
// judged by the competition rubric (date + joke, surprise, day-joke fit,
// invention, tightness). The champion pairs April Fools' Day with the
// universe confessing that everything so far was a prank.
const PREDICTION =
  "April 1, 2030: the universe admits the last 4.5 billion years were an April Fools' prank and pulls the plug.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PREDICTION, "utf8");
console.log(`Wrote ${PREDICTION.length} characters to /output/entry.txt`);
