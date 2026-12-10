import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The funniest one-line excuse for being late.
// Dry, specific, surprising: a named micro-anecdote with an exact time,
// a small crowd, and a reveal that makes the lateness almost reasonable.
const EXCUSE =
  "Mara, I'm late — at 8:12 our bus stopped on Mill Road for a duck crossing, and all thirty of us applauded it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
