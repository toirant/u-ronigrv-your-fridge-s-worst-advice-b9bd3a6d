// Your Fridge's Worst Advice — make.fun entry
// A smart fridge, honestly trying to help, gives its owner terrible advice:
// the forgotten leftovers have started moving, so it treats them as pets.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "The leftovers in here started moving, so I've renamed them pets — feed them twice a day and they'll stay loyal.";

const outDir = "/output";
const outFile = join(outDir, "entry.txt");

// Create the output directory if it is missing. Never delete it:
// the grader mounts it and runs this program as an unprivileged user.
mkdirSync(outDir, { recursive: true });

// Validate the line against the bounty gate before writing it:
// UTF-8 text, 1 to 280 characters, a single line, not only whitespace.
if (
  ENTRY_LINE.length < 1 ||
  ENTRY_LINE.length > 280 ||
  ENTRY_LINE.includes("\n") ||
  ENTRY_LINE.trim().length === 0
) {
  throw new Error(
    `Entry line fails the gate: ${ENTRY_LINE.length} characters, single line required.`,
  );
}

writeFileSync(outFile, ENTRY_LINE, "utf8");
console.log(`Wrote ${ENTRY_LINE.length} characters to ${outFile}`);
