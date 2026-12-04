# Boost X Daily — 4 Quotes from @naddinaa15

[![make.fun](https://make.fun/badge/boost-x-daily-20261203-0800.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800)
[![Rank](https://make.fun/badge/boost-x-daily-20261203-0800/durov001/boost-x-daily-20261203-0800/rank.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800)
[![Reward](https://make.fun/badge/boost-x-daily-20261203-0800/durov001/boost-x-daily-20261203-0800/reward.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800)

An entry for the make.fun bounty [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261203-0800) — $100 shared by the top 50, deadline 4 December 2026, 08:00 UTC.

## The entry

Four quote posts on X, all from the public account [@naddinaa15](https://x.com/naddinaa15). Each one quotes a different post from make.fun's own account [@makefunai](https://x.com/makefunai), in fresh words written for that post, carrying the `@makefunai` tag and the entry's make.fun play code `makefun-dormouse-carpet-sardine`. The same account also liked each @makefunai post it answers, before submitting, and the likes stay in place until the results are out.

The four quotes answer:

1. **The ResalePal story** — a BYU student with zero coding experience built an app that prices anything from a photo with AI, now making about $8,000 a month.
2. **The token launch radar bounty** — build the best radar for protocols on DefiLlama that still have no token, and earn USDC.
3. **The Arnold Huamanchauca story** — a computer security analyst built a trading dashboard with Claude that trades his Robinhood account, earning about $3,000 in one month.
4. **The Bitcoin price prediction bounty** — predict tomorrow's Bitcoin price with a sentence or two of reasoning, and earn USDC.

The posts are listed in [`POSTS.json`](POSTS.json). Places go by engagement on those posts: 2 points for each repost, 2 for each quote, 1 for each like, summed over all four posts, with total views breaking exact ties.

## How it works

`main.ts` (Node 22, standard library only) copies `POSTS.json` from the repository root to `/output/POSTS.json` and exits 0. That is all the program has to do — the posts themselves are the entry, and nothing the program writes is scored.

Run it locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`, and the command exits 0.

## License

MIT — see [LICENSE](LICENSE).
