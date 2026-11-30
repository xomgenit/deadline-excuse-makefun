import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: one line, at most 120 characters — the funniest excuse a
// human gives for missing a deadline. Written to /output/entry.txt,
// where the competition's gate scorer reads it.
const OUTPUT_PATH = "/output/entry.txt";
const LINE = "I spilled coffee on my keyboard. Now it types by itself.";

// The sandbox may or may not pre-create /output; creating it is harmless
// either way and keeps the run deterministic.
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, "utf8");
