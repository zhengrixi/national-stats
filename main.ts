// main.ts — hand-in program for the China in Numbers entry (Node 22, standard
// library only). The site itself is the plain static files under app/: five
// linked HTML pages, one stylesheet, and three scripts (data, charts, app),
// with no build step and no network requests. This program copies app/ and
// screenshots/ into the output directory and writes dossier.json there with
// buildDossier from the vendored make.fun library, exactly as the kit's
// starter does. vendor/makefun-frontend.ts stays byte for byte the kit's
// copy: the scorer rebuilds the dossier with its own copy and compares.
//
// Run it outside the grader with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Serve the site locally with: node serve.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
cpSync(join(repoRoot, 'app'), join(outputDir, 'app'), { recursive: true });

const shotsSource = join(repoRoot, 'screenshots');
if (existsSync(shotsSource)) {
  mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
  cpSync(shotsSource, join(outputDir, 'screenshots'), { recursive: true });
}

// The caps mirror the scorer's own limits: at most 4 screenshots of at most
// 256 KiB each, at most 993 files and directories in app/, at most 16 MiB of
// app files, and the dossier text capped at 160 KiB.
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, 'dossier.json'), dossier);
console.log('dossier.json written to ' + outputDir);
