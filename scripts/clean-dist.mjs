import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const cleanTargets = [
  'assets',
  'media',
  'portafolio',
  'videoclips',
  'fotografia',
  'locaciones',
  'servicios',
  'sobre-mi',
  'agendar',
  'contacto',
];

for (const rel of cleanTargets) {
  const full = path.join(rootDir, rel);
  if (fs.existsSync(full)) {
    fs.rmSync(full, { recursive: true, force: true });
  }
}
