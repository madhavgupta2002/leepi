/*
 * Emits each language's full word / sentence list as a static JSON asset under
 * public/data/<lang>/<kind>.<hash>.json. The pages only render a first batch;
 * the client fetches the rest from here (cached immutably; the hash changes
 * whenever the data does). File names come from src/lib/corpus.ts, so the
 * URLs the pages reference always match what this script writes.
 *
 * Runs automatically before `npm run dev` and `npm run build` (predev/prebuild).
 * Run manually with: npm run data:public
 */
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { LANGUAGES } from "../src/lib/languages";
import { corpusAsset } from "../src/lib/corpus";
import type { CorpusKind } from "../src/lib/corpus-data";

const __dirname = dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = join(__dirname, "..", "public");
const OUT_DIR = join(PUBLIC_DIR, "data");

// Start clean so assets for old hashes don't pile up.
rmSync(OUT_DIR, { recursive: true, force: true });

let files = 0;
let bytes = 0;
for (const lang of LANGUAGES) {
    const kinds: CorpusKind[] = lang.hasSentences ? ["words", "sentences"] : ["words"];
    for (const kind of kinds) {
        const asset = corpusAsset(lang.code, kind);
        if (asset.total === 0) continue;
        const file = join(PUBLIC_DIR, ...asset.url.split("/").filter(Boolean));
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(file, asset.json);
        files++;
        bytes += Buffer.byteLength(asset.json);
    }
}
console.log(`public data: wrote ${files} files (${(bytes / 1024).toFixed(0)} KB) to public/data`);
