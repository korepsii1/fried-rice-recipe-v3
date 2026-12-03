import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

// The grader runs `node /bot/main.ts` with cwd `/` and the repo mounted
// read-only, so repo paths must never be relative to the working directory.
// Resolve them from this file's own location instead; MAKEFUN_BOT_DIR lets
// the harness override the location when it mounts the repo elsewhere.
const botDir = process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));

// The repo is read-only at grading time, so the entry must go to a
// writable absolute location — never to ./out inside the repo. The
// grader provides an empty writable /output for exactly this purpose,
// and MAKEFUN_OUTPUT_DIR lets the harness point somewhere else.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entry = readFileSync(join(botDir, "entry.txt"), "utf8");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry);
