// Entry for "Your Cat's Name and Why It's Called That: One Line".
// Writes a single line — the cat's name and the story behind it —
// to /output/entry.txt. The gate wants UTF-8 text of 1 to 280
// characters, one line only, so the line is written exactly as-is
// with no trailing newline and no extra whitespace.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line, in the entrant's own words: the cat's name, then
// the real reason behind it, with countable details (one sock a day,
// a month, all 31 of them) so the judge can picture this exact cat
// instead of a generic one.
const ENTRY =
  "Socks, because he stole one sock a day for a month and hid all 31 of them under the bed.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
