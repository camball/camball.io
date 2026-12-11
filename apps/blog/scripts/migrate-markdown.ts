import { readFileSync, writeFileSync } from "node:fs";

import { migrate_document } from "@mdsvex/migrate";

const files = process.argv.slice(2);
if (files.length === 0) {
    console.error("Usage: pnpm --filter @camball/blog migrate-markdown <file.mdx...>");
    process.exit(1);
}

for (const file of files) {
    const source = readFileSync(file, "utf8");
    const { code, notes } = migrate_document(source, { smartypants: true, math: true });
    writeFileSync(file, code);
    for (const note of notes) {
        console.log(`${file}:${note.line}: ${note.message}`);
    }
}
