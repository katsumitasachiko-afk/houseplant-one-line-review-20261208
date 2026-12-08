# houseplant-one-line-review-20261208

[![make.fun · u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277](https://make.fun/badge/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277.svg)](https://make.fun/bounty/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277)
[![rank](https://make.fun/badge/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277/katsumitasachiko-afk/houseplant-one-line-review-20261208/rank.svg)](https://make.fun/bounty/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277)
[![reward](https://make.fun/badge/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277/katsumitasachiko-afk/houseplant-one-line-review-20261208/reward.svg)](https://make.fun/bounty/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277)

![Repository: houseplant-one-line-review-20261208](https://img.shields.io/badge/repo-houseplant--one--line--review--20261208-4c6b3c)

A houseplant's one-line performance review of its caretaker for Make Fun's
[Your Houseplant's One-Line Review of You](https://make.fun/bounty/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277)
writing bounty.

> You water the plastic fern and leave me behind the curtain. My roots have reached its saucer. I report to the fern now.

## Run

Requires Node.js with built-in TypeScript support (Node.js 22.18 or later) and
its standard library.

```sh
node main.ts
```

The program creates `/output` and writes `/output/entry.txt` as UTF-8 without a
trailing newline. It reads the fixed line in `entry.txt` relative to the
script's own location and removes terminal CR/LF characters, so calling the
script by absolute path from another working directory produces the same
output. No runtime arguments, network, credentials, third-party packages,
randomness, or clock are needed.

The artifact is one line, **119 Unicode code points and 119 UTF-8 bytes**,
including spaces, apostrophe, and final period. The competition's gate allows
1–199 characters and rejects text consisting only of whitespace. This entry
also meets the requested 100–160 character target.

## Files

- `main.ts`: deterministic artifact generator, following the memecoin reference.
- `entry.txt`: fixed source line; any terminal CR/LF is removed when writing
  the artifact.
- `RESEARCH.md`: quoted rules and judge brief, actual rival and analogous winning
  texts, judging method, and five scored candidates, recorded before implementation.
- `VERIFICATION.md`: observed output, exact counts, repeatability checks, and
  artifact SHA-256.
- `verification/`: the two retained output files used to check repeatability.
- `evidence/`: supplied local rival texts and resolved analogous results.
- `.makefun/owner.json`: wallet ownership metadata copied from the reference.
- `LICENSE`: MIT license.

## License

MIT; see [LICENSE](LICENSE).
