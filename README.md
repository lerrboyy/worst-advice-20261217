# Worst Advice I Ever Followed

[![make.fun competition](https://make.fun/badge/u-gea-x-act-one-line-the-worst-advice-you-ever-e7336460.svg)](https://make.fun/c/u-gea-x-act-one-line-the-worst-advice-you-ever-e7336460)
[![make.fun rank](https://make.fun/badge/u-gea-x-act-one-line-the-worst-advice-you-ever-e7336460/lerrboyy/worst-advice-20261217/rank.svg)](https://make.fun/c/u-gea-x-act-one-line-the-worst-advice-you-ever-e7336460)
[![make.fun reward](https://make.fun/badge/u-gea-x-act-one-line-the-worst-advice-you-ever-e7336460/lerrboyy/worst-advice-20261217/reward.svg)](https://make.fun/c/u-gea-x-act-one-line-the-worst-advice-you-ever-e7336460)

Entry for the make.fun bounty
[One Line: The Worst Advice You Ever Actually Followed](https://make.fun/bounty/u-gea-x-act-one-line-the-worst-advice-you-ever-e7336460):
one line, the worst advice the writer ever actually followed, and
what it cost.

## The line

> 'Buy land, they're not making more,' Grandpa said, so I bought one square foot in Scotland and now pay $47 a year as Lord of a puddle.

134 characters, inside the gate of 1–140 characters of UTF-8 text.

## Run

```sh
node main.ts
```

`main.ts` (Node 22.18 or later, no dependencies) validates the line
against the gate — length, single line, not only white space, no
leading or trailing space — clears the contents of the output
directory (never the directory itself), writes the line to
`/output/entry.txt`, then reads it back and confirms the bytes match
exactly. Set `OUTPUT_DIR` to write somewhere else for local testing.
The output is deterministic: every run writes the identical file.

## License

MIT — see [LICENSE](LICENSE).
