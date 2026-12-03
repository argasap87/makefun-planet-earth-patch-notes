// Planet Earth v2.0 Patch Notes — a make.fun entry.
// The joke: late-night calories are no longer a warning, they are a
// critical error — and the breaking change is that pizza no longer
// works with your body. A regression note, in a straight changelog voice:
// the metabolism shipped a stricter severity level and dropped support
// for the one dependency everyone actually uses after midnight.
// Runs on Node 22 with the standard library only, and writes the patch
// note to /output/entry.txt (or MAKEFUN_OUTPUT_DIR when that is set).
// The output directory is created first, so the write also works when
// the sandbox hands the entry a fresh, empty output folder.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE = "Regression: Metabolism v2.1 now flags late-night calories as `CRITICAL_ERROR` instead of `WARNING`, breaking `Pizza` compatibility.";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE);
// One line, no trailing newline: the gate counts 1-180 characters as written.
