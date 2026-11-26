[![make.fun](https://make.fun/badge/u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163.svg)](https://make.fun/bounty/u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163)
[![rank](https://make.fun/badge/u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163/Albertard/makefun-excuse-skipping-meeting/rank.svg)](https://make.fun/bounty/u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163)
[![reward](https://make.fun/badge/u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163/Albertard/makefun-excuse-skipping-meeting/reward.svg)](https://make.fun/bounty/u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163)

# The Funniest Excuse for Skipping a Meeting

One razor-sharp line, 200 characters or fewer, that gets you out of a pointless meeting. An AI judge pairs excuses head to head and crowns the biggest laugh.

## Entry

> Sorry, I cannot make the meeting about the meeting. My calendar and I are in couples therapy and it is not going well.

**118 characters** (gate: 1–200 characters, single line, not whitespace-only).

## How it works

`main.ts` (Node 22, stdlib only) holds the entry as a constant, validates it against the competition gate — character count via `Array.from` (Unicode code points), single line, no leading/trailing whitespace, not whitespace-only — then writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`).

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Requires Node 22+. No dependencies to install.

## Bounty

- Bounty: [The Funniest Excuse for Skipping a Meeting](https://make.fun/bounty/u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163)
- Prize: $10 (free entry, fee $0.00)
- Closes: 26 Nov 2026 23:00 WIB
- Entry by [@albertard](https://make.fun/u/albertard)

---

Built with [make.fun](https://make.fun/r/t85p2qsg) — ref `t85p2qsg`.
