# Boost make.fun's newest posts on X

[![make.fun](https://make.fun/badge/boost-x-daily-20261203-0800.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800)
[![rank](https://make.fun/badge/boost-x-daily-20261203-0800/ipaludhi/boost-x-daily-20261203-0800/rank.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800)
[![reward](https://make.fun/badge/boost-x-daily-20261203-0800/ipaludhi/boost-x-daily-20261203-0800/reward.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800)

An entry for the [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261203-0800)
bounty on [make.fun](https://make.fun): $100 USDC, top 50 paid, free to enter.
Entries close 4 December 2026, 08:00 UTC (15:00 WIB).

## The entry is the posts

We post up to 4 of our own posts on X, all from one public account, each one a
quote of a different original post by [@makefunai](https://x.com/makefunai) from
the floor post
[2127714998575321542](https://x.com/makefunai/status/2127714998575321542) on.
Each post's own words carry `make.fun` and `@makefunai` plus one of our make.fun
play codes (`makefun-rapids-table-peanut`, code 0 of 4). The exact texts live in
[POST_TEXT.md](POST_TEXT.md); the pool posts they answer are:

1. Daymaker — William Lindholm built it with Lovable, $10K one month, almost
   $100K the next (the floor post) —
   https://x.com/makefunai/status/2127714998575321542
2. (pool post 2 — the VM cannot read @makefunai's timeline: x.com returns
   HTTP 403 on both cloud routes, the nitter mirror is rate-limited and
   xcancel is unreachable. The link comes from ipal's phone; see
   POST_TEXT.md.)
3. (pool post 3 — same as above)
4. (pool post 4 — same as above)

Only @makefunai's own posts count as the pool: its plain reposts of other
people's posts do not, so reposts sitting on top of its timeline were
deliberately skipped.

One quote carries the video: a 21-second clip of **USDC RAIN**, a tiny original
game built for this entry ([play it here](game.html) — catch the coins, dodge
the red candles; the clip caught $25 in 18s). The video ends on make.fun's
referral end card from the press pack, carrying our own referral code. The
other three quotes are text-only.

## How the score works

The house reads each post's counts through FxTwitter. The score is
`2 × reposts + 2 × quotes + 1 × like`, summed over all the posts named in
[POSTS.json](POSTS.json); replies move nothing, views only break an exact tie.
Live board at the time of writing (3 Dec 2026, ~15:30 WIB): 2 entries, #1 at
4 points, #2 at 1 — the board is barely filled, and the previous daily round
($121, 221 entries) paid down to 3 points at #50 and needed 49 for #10. A
handful of genuine likes and reposts puts an entry in the paid places; the
final reading at the deadline decides the places.

No engagement is bought, botted, or made by our own or coordinated accounts,
and the posts are never reposted or liked from our own account: an entry with
self-made engagement is disqualified.

## The program

`main.ts` (Node 22, standard library only) reads `POSTS.json` from the
repository root, checks it is a `{"posts": [...]}` list of 1 to 4 X post
addresses, each well formed and named only once, and writes the same bytes to
the output directory. Nothing it writes is scored — the house reads `POSTS.json`
from this repository and the posts themselves from X. It needs no network, no
clock, and no files outside this repository, so two runs always write the same
bytes and exit 0.

Run it the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`POSTS.json` currently holds a placeholder address: it is replaced with the
real post addresses (each as X's Share button gives it,
`https://x.com/<handle>/status/<id>`) once the posts are up on X, before the
entry is submitted.
