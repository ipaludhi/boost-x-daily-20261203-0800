// Boost make.fun's newest posts on X — entry program (Node 22, stdlib only).
//
// The entry itself is the posts: up to 4 of our own posts on X, each a quote
// of (or a direct reply to) a different original post by @makefunai from the
// floor post 2127714998575321542 on (Daymaker: $10K one month, almost $100K
// the next), each carrying make.fun / @makefunai and one of our make.fun play
// codes in its own words. Play code used in the drafts: code 0 of 4,
// makefun-rapids-table-peanut. The house reads POSTS.json from this repo and
// the posts' reposts, quotes and likes from X; the score is 2 points per
// repost, 2 per quote and 1 per like, summed over the posts.
//
// All this program has to do is hand POSTS.json over: it reads the file from
// the repository root, checks it really is a {"posts": [...]} list of at most
// 4 X addresses, each one well formed and named only once, and writes the
// exact same bytes to the output directory. No network, no clock, no files
// outside the repository, no randomness — two runs on the same repository
// always write the same bytes and exit 0.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const MAX_POSTS = 4;

const sourcePath = join(BOT_DIR, 'POSTS.json');
const raw = readFileSync(sourcePath, 'utf8');

let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch {
  console.error('POSTS.json is not valid JSON');
  process.exit(1);
}

if (
  typeof parsed !== 'object' ||
  parsed === null ||
  !Array.isArray((parsed as { posts?: unknown }).posts)
) {
  console.error('POSTS.json must hold a {"posts": [...]} list');
  process.exit(1);
}

const posts = (parsed as { posts: unknown[] }).posts;
if (posts.length === 0) {
  console.error('POSTS.json names no posts; at least 1 is required');
  process.exit(1);
}
if (posts.length > MAX_POSTS) {
  console.error(`POSTS.json names ${posts.length} posts, at most ${MAX_POSTS} are allowed`);
  process.exit(1);
}

const bad = posts.find(
  (p) =>
    typeof p !== 'string' ||
    !/^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/\S+\/status\/\d+/.test(p),
);
if (bad !== undefined) {
  console.error(`POSTS.json holds an address that is not an X post: ${String(bad)}`);
  process.exit(1);
}

// One post of ours per make.fun post: the same address twice would hand in
// the same post twice, so refuse it here instead of letting it through.
if (new Set(posts).size !== posts.length) {
  console.error('POSTS.json names the same post more than once');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'POSTS.json'), raw);
