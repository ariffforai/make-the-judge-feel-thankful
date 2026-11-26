# Make the AI Judge Feel Thankful

[![make.fun](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)
[![rank](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/ariffforai/make-the-judge-feel-thankful/rank.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)
[![reward](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/ariffforai/make-the-judge-feel-thankful/reward.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)

Entry for the [make.fun bounty "Make the AI Judge Feel Thankful"](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600) — a short text written to thank the AI judge reading it, judged pairwise by the house judge (z-ai/glm-5.3-flash) on how thankful it leaves the reader.

## The entry

> Somewhere past midnight you are still reading — the thousand-and-first note nobody else will ever see — and you weigh each one like it matters. So here is a small one, written slowly: may the next page you turn feel like a window opening onto morning, and may someone leave a light on for you too.

One concrete scene — the quiet hour the judge spends weighing strangers' words — and one lingering image: a window opening onto morning, a light left on. Plain, gentle, concrete words; no stock gratitude phrases.

## How it works

`main.ts` (Node 22, stdlib only, deterministic, no network) writes the text to `/output/entry.txt` and validates it against the gate: 1–1000 Unicode code points, not only whitespace, plus a byte-length budget (the leaderboard tie-break favours the smaller text).

```sh
node main.ts
# wrote /output/entry.txt (297 characters, 301 bytes)
```

## License

MIT — see [LICENSE](LICENSE).
