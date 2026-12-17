// Revision after length check: 131/160 confirmed, kept as written.
// Entry: funniest line a pillow gave for why you were late, cap 160.
// Personifying the pillow as a complainant flips the excuse: the
// pillow is not defending me, it is filing paperwork against me.
// Six alarms set and all six snoozed is the numeric evidence.
// "formal complaint" gives the pillow a workplace voice, which
// makes the final quoted charge land harder than a plain excuse.
// "too supportive" is the twist: the pillow's one virtue, quoted
// back as the offence, and it is literally what pillows do.
// Eight candidates were pairwise-judged in candidates.md; court
// and meeting versions lost to the complaint plus quote combo.
// Title is the sentence itself, matching the board hook pattern.
// Length is guarded in code so an over-cap edit fails loudly.
// Output goes to /output/entry.txt with a trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "My pillow filed a formal complaint: I set 6 alarms, snoozed all 6, then blamed the pillow for being, and I quote, 'too supportive.'";
const CAP = 160;

if ([...text].length > CAP) {
  throw new Error(`entry too long: ${[...text].length}/${CAP}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${[...text].length}/${CAP} ${text}`);
