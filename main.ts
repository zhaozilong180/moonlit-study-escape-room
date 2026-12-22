// Moonlit Garden — a small browser game shipped as static files in game/.
// This entry script prepares the submission directory for the make.fun bounty.
//
// How to run locally (serving the game in a desktop browser):
//   npx serve game   # or any static file server pointing at game/
//   then open http://localhost:3000 in your browser.
//
// How to build the dossier (the graded artifact):
//   MAKEFUN_OUTPUT_DIR=/tmp/moonlit-out node main.ts
// With no MAKEFUN_OUTPUT_DIR set, the dossier lands in /output.
//
// What it does: copies game/ and screenshots/ into the output directory,
// then calls the vendored buildDossier helper on it and saves the returned
// canonical JSON as dossier.json.

import { buildDossier } from './vendor/makefun-game.ts';
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// Resolve relative to this script's own directory, not process.cwd(),
// so the run works regardless of the caller's working directory.
const scriptDir = fileURLToPath(new URL('.', import.meta.url));

const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
} as const;

try {
  const out = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
  mkdirSync(out, { recursive: true });

  // game/ -> <out>/game/
  cpSync(join(scriptDir, 'game'), join(out, 'game'), { recursive: true });

  // screenshots/ -> <out>/screenshots/ (created even when empty)
  mkdirSync(join(out, 'screenshots'), { recursive: true });
  const shots = join(scriptDir, 'screenshots');
  try {
    cpSync(shots, join(out, 'screenshots'), { recursive: true });
  } catch {
    // source screenshots/ missing: leave the empty output dir in place
  }

  const dossier = buildDossier(out, caps);
  const dossierPath = join(out, 'dossier.json');
  writeFileSync(dossierPath, dossier);
  console.log(`dossier written: ${dossierPath} (${dossier.length} bytes)`);
} catch (err) {
  console.error(err instanceof Error ? err.message : String(err));
  process.exitCode = 1;
}
