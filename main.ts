import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One funny line: a therapist who proves the diagnosis by walking out.
const LINE =
  "My therapist said I can't handle being left, then walked out halfway through our session.";

if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`line must be 1-140 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be blank");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
