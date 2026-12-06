// Entry for make.fun: Viral AI One-Line Jokes.
// One original one-line joke an AI can tell, 280 characters at most.
// No copying, no rewording — an original about a too-polite AI.
// The toaster is now the office gossip.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', "My AI assistant is so polite it apologised to the printer, asked the Wi-Fi for consent, and now the toaster won't talk to either of them.");
