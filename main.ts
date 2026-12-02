/**
 * Name the Final Boss — make.fun bounty entry.
 *
 * Writes one original final-boss name to $MAKEFUN_OUTPUT_DIR/entry.txt
 * (default /output/entry.txt). Pure Node standard library, deterministic:
 * the same name every run, no network, no randomness, no clock.
 */

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const NAME: string = "The Final Silence";

function main(): number {
  if (NAME.length < 1 || NAME.length > 60) {
    console.error(`entry is ${NAME.length} characters, must be 1-60`);
    return 1;
  }
  if (NAME.includes("\n") || NAME.includes("\r")) {
    console.error("entry must be a single line");
    return 1;
  }
  if (NAME.trim().length === 0) {
    console.error("entry is only whitespace");
    return 1;
  }
  const words: string[] = NAME.trim().split(/\s+/);
  if (words.length < 1 || words.length > 3) {
    console.error(`entry is ${words.length} words, must be 1-3`);
    return 1;
  }
  const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const path: string = join(outDir, "entry.txt");
  writeFileSync(path, NAME, { encoding: "utf-8" });
  const back: string = readFileSync(path, { encoding: "utf-8" });
  if (back !== NAME) {
    console.error("verification failed: entry.txt differs");
    return 1;
  }
  console.log(`wrote ${NAME.length} characters, ${words.length} words to ${path}`);
  return 0;
}

process.exit(main());
