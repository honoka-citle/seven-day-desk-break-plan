// Seven-Day Desk-Break Plan (make.fun): a seven-day plan of short
// desk breaks, five minutes daily, at most 1000 characters.
// The sealed gate reads /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = [
  "SEVEN-DAY DESK-BREAK PLAN (5 minutes a day, no equipment)",
  "Day 1 — Stand, roll your shoulders 10 times each way, then reach for the ceiling and fold forward; let your head hang for 30 seconds.",
  "Day 2 — Walk to the farthest water point in the office and back, swinging your arms; take the stairs if there are any.",
  "Day 3 — Seated figure-fours: ankle on opposite knee, lean in gently, 30 seconds a side, twice.",
  "Day 4 — Stand and do 20 slow calf raises holding the desk edge, then shake out both legs.",
  "Day 5 — Neck release: ear to shoulder, 20 seconds a side, then slow half-circles, never full rolls.",
  "Day 6 — Window watch: look at the farthest thing you can see for 2 minutes, blinking slowly, to rest your eyes.",
  "Day 7 — Full reset: stand, breathe in for 4 counts and out for 6, five rounds, then tidy one drawer.",
].join("\n");

// Write the text verbatim so every run is byte-identical.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
console.log(text);
