// Entry for make.fun's "The Hundred-Play Pitch Jam".
// One original game pitch in exactly four lines: Name, Hook, Core loop, Why replay.
import { mkdirSync, writeFileSync } from 'node:fs';

const PITCH = [
  'Name: Night Shift Snacks',
  'Hook: after midnight, the snacks in a 24-hour corner shop wake up, and the shelves become their playground.',
  'Core loop: as the night clerk, restock the shelves, barter with the living snacks, and outsmart them in 30-second rounds before dawn.',
  'Why replay: every night restocks at random, and the regulars remember how you treated them.',
].join('\n');

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, PITCH, 'utf8');
