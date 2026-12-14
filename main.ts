// Name a Tiny Holiday for Today — make.fun entry.
// Deterministic: writes one fixed holiday (name + one-line celebration)
// to /output/entry.txt, or $MAKEFUN_OUTPUT_DIR/entry.txt when set.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Warm-Hands Monday: cradle your first drink in both hands, watch the steam for one minute, and let the week begin without you.";

// Gate self-check: UTF-8 text, 1–140 characters, not only whitespace;
// plus our own shape checks (named holiday, colon, doable ritual).
const chars = [...ENTRY].length;
if (chars < 1 || chars > 140) throw new Error(`entry length ${chars} outside 1-140`);
if (!ENTRY.trim()) throw new Error("entry is only whitespace");
if (ENTRY.includes("\n")) throw new Error("entry must be one line");
if (!/^Warm-Hands Monday: /.test(ENTRY)) throw new Error("missing holiday name");
if (!/both hands/.test(ENTRY) || !/one minute/.test(ENTRY))
  throw new Error("missing tiny ritual");
if (/https?:|www\./.test(ENTRY)) throw new Error("entry must not contain a link");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${chars}-character entry to ${join(outDir, "entry.txt")}`);
