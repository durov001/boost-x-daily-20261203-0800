// Boost X Daily entry for make.fun (Node 22, standard library only).
//
// The entry is four quote posts on X, not this program: the program's only
// job is to hand POSTS.json to the grader. Before handing it over it reads
// and validates POSTS.json — it must be an object with a `posts` array of
// 1 to 4 https://x.com/<handle>/status/<digits> URLs — and refuses to
// write anything when the list is malformed. Nothing this program writes
// is scored.
//
// Run locally with:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const POST_URL = /^https:\/\/x\.com\/[^/]+\/status\/\d+$/;

function fail(message: string): never {
  console.error(`POSTS.json is not usable: ${message}`);
  process.exit(1);
}

let posts: unknown;
try {
  posts = JSON.parse(readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8'));
} catch (err) {
  fail(`could not be read or parsed as JSON (${(err as Error).message})`);
}

if (typeof posts !== 'object' || posts === null || Array.isArray(posts)) {
  fail('top level must be an object with a `posts` array');
}

const list: unknown = (posts as { posts?: unknown }).posts;
if (!Array.isArray(list) || list.length < 1 || list.length > 4) {
  fail('`posts` must be an array of 1 to 4 entries');
}

for (const entry of list) {
  if (typeof entry !== 'string' || !POST_URL.test(entry)) {
    fail(
      `every entry must be an https://x.com/<handle>/status/<digits> URL, got: ${JSON.stringify(entry)}`,
    );
  }
}

mkdirSync(OUTPUT_DIR, { recursive: true });

try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(
    `Could not copy POSTS.json from ${BOT_DIR} to ${OUTPUT_DIR}: ${(err as Error).message}`,
  );
  process.exit(1);
}

console.log(`Handed over ${list.length} post(s) to ${join(OUTPUT_DIR, 'POSTS.json')}.`);
