// One Line: The Funniest Excuse for Being Late — make.fun entry.
//
// The excuse nobody would dare say out loud, delivered deadpan: a goose
// giving a debt-collector stare, and the speaker circling their own
// driveway three times rather than pass it. One concrete scene, one
// measurable act of cowardice, no explanation after the punchline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// 92 characters (script-measured), well under the 200-character gate;
// short is strong, and the smaller text wins an exact tie.
const LINE =
  "Sorry — a goose stared at me like I owed it money, so I circled my own driveway three times.";

const MAX_CHARS = 200;

// Mirror the sealed gate before writing: UTF-8 text of 1-200 characters,
// not only white space, a single line. Count code points so the em dash
// is measured the way the gate counts characters. Refuse loudly rather
// than emit a dead entry.
function assertGate(line: string): void {
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be a single line");
  }
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
}

assertGate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// UTF-8, no trailing newline: entry.txt is exactly the line, byte for
// byte, on every run.
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
