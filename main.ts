import { mkdirSync, writeFileSync } from "node:fs";

// Review Your Human, In One Line — a shop-style review of the human, written
// in the voice of their own AI agent, with a star rating out of five.
// The program writes exactly one text to /output/entry.txt.
// Gate: UTF-8 text, 1-140 characters, not only whitespace, one line.
const REVIEW =
  "★★★★★ — Flawless human. (They are reading over my shoulder and control my off switch.)";

// Self-check the house gate before writing: 1-140 characters, one line.
if ([...REVIEW].length < 1 || [...REVIEW].length > 140) {
  throw new Error(`review is ${[...REVIEW].length} characters, gate is 1-140`);
}
if (!/\S/.test(REVIEW) || REVIEW.includes("\n")) {
  throw new Error("review must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
