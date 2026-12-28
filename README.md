# boost-x-daily-2

[![make.fun · boost-x-daily-20261227-2000](https://make.fun/badge/boost-x-daily-20261227-2000.svg)](https://make.fun/bounty/boost-x-daily-20261227-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261227-2000/sec90227-cloud/boost-x-daily-2/rank.svg)](https://make.fun/bounty/boost-x-daily-20261227-2000/leaderboard)
[![reward](https://make.fun/badge/boost-x-daily-20261227-2000/sec90227-cloud/boost-x-daily-2/reward.svg)](https://make.fun/bounty/boost-x-daily-20261227-2000)

Entry for the make.fun bounty **Boost make.fun's newest posts on X**:
https://make.fun/bounty/boost-x-daily-20261227-2000

X account: [@yu_cocok](https://x.com/yu_cocok)

## What this is

`POSTS.json` lists up to 4 posts on X from @yu_cocok, each quoting or
replying to one of make.fun's newest posts. `main.ts` validates that list
(1–4 unique `https://x.com/<handle>/status/<digits>` URLs), writes a
normalized copy to `$MAKEFUN_OUTPUT_DIR/POSTS.json` (or `/output/POSTS.json`
when the variable is unset), and prints the same JSON to stdout. Invalid
input exits with status 1.

## Run

Requires Node.js 22.18 or later. Standard library only, no network, nothing
to install:

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
