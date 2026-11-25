// Replacement entry: "Sum up 24 November's world news in one image".
// The entry image is entry.png beside this file: a 1024x1024 PNG, under 1 MiB.
// This program copies it to /output/entry.png. The copy is deterministic:
// the same bytes on every run, with no network access and no randomness.

import { copyFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The source image sits next to this file; resolve it relative to the module.
const src = new URL('./entry.png', import.meta.url);
copyFileSync(src, join(outDir, 'entry.png'));

// The judge sees exactly these bytes: the infographic summing up 24 Nov 2026.
