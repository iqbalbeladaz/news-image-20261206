// Entry program for news-image-20261206 (Node 22, standard library only):
// the finished picture sits beside this file as entry.png, and the program
// delivers it to /output/entry.png. No network, no randomness: both runs
// write the same bytes.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const source = new URL('./entry.png', import.meta.url);
const target = join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'entry.png');

// The gate takes a whole PNG of at most 1 MiB and 1024 by 1024 pixels;
// refuse loudly here instead of silently shipping a picture past the cap.
const bytes = statSync(source).size;
if (bytes > 1048576) throw new Error(`entry.png is ${bytes} bytes, over the 1 MiB gate cap`);

copyFileSync(source, target);
