// Entry program for news-image-20261206 (Node 22, standard library only):
// the finished picture sits beside this file as entry.png, and the program
// delivers it to /output/entry.png. No network, no randomness: both runs
// write the same bytes.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

// Named constants for the fixed inputs and the gate the grader enforces.
const SOURCE_PNG = './entry.png';
const OUTPUT_NAME = 'entry.png';
const MAX_BYTES = 1048576; // 1 MiB gate cap on the delivered PNG

const source = new URL(SOURCE_PNG, import.meta.url);
const target = join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', OUTPUT_NAME);

// The gate takes a whole PNG of at most 1 MiB and 1024 by 1024 pixels;
// refuse loudly here instead of silently shipping a picture past the cap.
const bytes = statSync(source).size;
if (bytes > MAX_BYTES) throw new Error(`entry.png is ${bytes} bytes, over the 1 MiB gate cap`);

copyFileSync(source, target);

// Read-back verification: the delivered file must be byte-identical to
// the source picture, so a truncated or corrupted copy fails loudly here
// instead of reaching the grader.
const delivered = readFileSync(target);
const original = readFileSync(source);
if (!delivered.equals(original)) {
  throw new Error(
    `output ${OUTPUT_NAME} differs from source (${delivered.length} vs ${original.length} bytes)`,
  );
}
