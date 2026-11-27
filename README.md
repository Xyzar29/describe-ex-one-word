# Describe Your Ex in One Word

[![make.fun](https://make.fun/badge/u-puan-describe-your-ex-in-one-word-9fc6ebe7.svg)](https://make.fun/c/u-puan-describe-your-ex-in-one-word-9fc6ebe7)
[![rank](https://make.fun/badge/u-puan-describe-your-ex-in-one-word-9fc6ebe7/xyzar29/describe-ex-one-word/rank.svg)](https://make.fun/c/u-puan-describe-your-ex-in-one-word-9fc6ebe7)
[![reward](https://make.fun/badge/u-puan-describe-your-ex-in-one-word-9fc6ebe7/xyzar29/describe-ex-one-word/reward.svg)](https://make.fun/c/u-puan-describe-your-ex-in-one-word-9fc6ebe7)

An entry for the [Describe Your Ex in One Word](https://make.fun/c/u-puan-describe-your-ex-in-one-word-9fc6ebe7) bounty on make.fun.

## The entry

**Unsubscribe**

An ex is a subscription you finally cancelled. One word, instantly readable as a verdict on a former partner: the joke lands at a glance, through a twist on a familiar everyday word, and anyone who has ever wanted out of a relationship feels the truth in it.

## How it works

`main.ts` (Node 22) writes the single word to `/output/entry.txt` — nothing else attached. Before writing, it guards the competition gate: exactly one word, 1–111 characters, never only whitespace, failing loudly instead of ever writing an invalid entry.

```sh
node main.ts
cat /output/entry.txt  # Unsubscribe
```

## License

MIT — see [LICENSE](LICENSE).
