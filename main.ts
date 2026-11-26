// The Funniest Sick-Day Excuse — make.fun bounty
// u-zeroxfive-the-funniest-sick-day-excuse-37423a36
// Writes one funny single-line sick-day excuse to /output/entry.txt.
// The judge reads lines in pairs: half-believable, fresh idea,
// twist near the end, a real person typing, no wasted words.
import { mkdirSync, writeFileSync } from "node:fs";

// The excuse: a body that "auto-updated" overnight, a dead battery,
// and the only charger sitting at the office — the punchline is the trap.
const line =
  "Sorry, I can't come in — my body auto-updated overnight and I'm on 2% battery, and my charger is at the office.";

// Gate guard: one line, 1-200 characters (counted with the trailing newline).
const tooLong = line.length + 1 > 200;
if (line.includes("\n") || line.trim().length === 0 || tooLong) {
  throw new Error(`entry line breaks the gate: ${line.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
console.log(line);
