// Placard from 3026: Explain a 2026 Household Object to Future Archaeologists.
// main.ts writes the museum wall card (one sentence, 249 characters) to
// /output/entry.txt. Node 22 stdlib only; deterministic; no network.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Remote control, 2026: a black plastic wand with forty-seven buttons, only nine of which its owners understood, used to shout at the television from the sofa and regularly lost between the cushions until the household gave up and bought a second one.";

const MAX_CHARS = 280;

const length = [...ENTRY].length;
if (length < 1 || length > MAX_CHARS) {
  throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${length}`);
}
if (ENTRY.includes("\n") || ENTRY.trim() !== ENTRY) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}
// One sentence: exactly one terminal period, and no sentence break inside.
if ((ENTRY.match(/\./g) || []).length !== 1 || ENTRY.includes(". ")) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${length} characters)`);
