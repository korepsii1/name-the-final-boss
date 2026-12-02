// Name the Final Boss — entry program.
// Writes one original final-boss name to /output/entry.txt.
// Gate: UTF-8 text, 1-60 characters, not only whitespace.
// Judge (1-3 words; epic when spoken, memorable, fits the last
// encounter, fresh): "The Pale Verdict" — a verdict is the final
// judgment, so it fits the last encounter better than a coronation
// (a beginning) or applause (not threatening); "pale" adds dread
// without using a familiar fantasy/sci-fi part. Reviewed against
// "Hollow Coronation", "The Last Applause", "Vesper Toll" and
// "The Ninth Silence" — verdict wins on epicness and fit, the two
// criteria the judge weighs before freshness.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "The Pale Verdict";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
