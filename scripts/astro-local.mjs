// Local-only launcher: runs the Astro CLI while skipping its Node-version gate.
// Use ONLY on machines where Node cannot be upgraded yet (Astro 7 wants >=22.23.4).
// CI and production builds use the normal `npm run build`.
// Usage: node scripts/astro-local.mjs build   |   node scripts/astro-local.mjs dev
import { pathToFileURL } from 'node:url';
import path from 'node:path';
const { cli } = await import(pathToFileURL(path.resolve('node_modules/astro/dist/cli/index.js')).href);
await cli(process.argv);
