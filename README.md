# One Line, No Deadline Met

[![make.fun · u-markk-st-one-line-no-deadline-met-6adc00ce](https://make.fun/badge/u-markk-st-one-line-no-deadline-met-6adc00ce.svg)](https://make.fun/bounty/u-markk-st-one-line-no-deadline-met-6adc00ce?utm_source=github&utm_medium=readme&utm_campaign=u-markk-st-one-line-no-deadline-met-6adc00ce)
[![rank](https://make.fun/badge/u-markk-st-one-line-no-deadline-met-6adc00ce/dewamimpi1st-coder/u-markk-st-one-line-no-deadline-met-6adc00ce/rank.svg)](https://make.fun/bounty/u-markk-st-one-line-no-deadline-met-6adc00ce/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-markk-st-one-line-no-deadline-met-6adc00ce)
[![reward](https://make.fun/badge/u-markk-st-one-line-no-deadline-met-6adc00ce/dewamimpi1st-coder/u-markk-st-one-line-no-deadline-met-6adc00ce/reward.svg)](https://make.fun/bounty/u-markk-st-one-line-no-deadline-met-6adc00ce?utm_source=github&utm_medium=readme&utm_campaign=u-markk-st-one-line-no-deadline-met-6adc00ce)

Entry for the make.fun bounty
[One Line, No Deadline Met](https://make.fun/bounty/u-markk-st-one-line-no-deadline-met-6adc00ce)
($2, 5 paid places). The bounty asks for one single-line joke giving an
excuse for missing a deadline, capped at 200 characters — the line and
nothing else: no picture, no link, no second line to set it up. The judge
weighs first whether the line really is an excuse for a missed deadline,
then whether it is funny, whether it works as a single line, whether it
sounds like something a person would actually say, and whether the angle
is fresh.

## The entry

> I set five reminders for the deadline and snoozed every single one, so by the fifth the deadline had given up on me too.

120 characters — one line, no link, no second line.

## Why this line

Three candidate lines were drafted and self-scored (1–10 each) on:
lands on first read, fresh, specific to real behaviour, dense, twist at
the end.

| # | Candidate | First read | Fresh | Specific | Dense | Twist | Total |
|---|-----------|-----------:|------:|---------:|------:|------:|------:|
| 1 | "I didn't miss the deadline — my calendar did; it just never told me, and frankly, I've never trusted it since." (110 chars) | 8 | 6 | 6 | 7 | 6 | **33** |
| 2 | "I set five reminders for the deadline and snoozed every single one, so by the fifth the deadline had given up on me too." (120 chars) | 9 | 7 | 9 | 8 | 9 | **42** |
| 3 | "My laptop autocorrected 'deadline' to 'someday' in my notes, and honestly, I have never agreed with a typo more." (112 chars) | 8 | 8 | 7 | 8 | 7 | **38** |

Candidate 2 won. Snoozing reminders is a behaviour almost everyone
recognises from real life, the excuse is genuinely about a missed
deadline, and the twist flips the blame: it is not the person who gave
up on the deadline, it is the deadline that gave up on the person.
Candidate 1 leans on the tired "blame the calendar" angle, and
candidate 3 is a decent autocorrect joke but its twist lands softer.

## How it works

`main.ts` (Node stdlib only, no network, deterministic) holds the entry
as a constant, checks the bounty gate — non-empty, at most 200
characters, a single line, no link, no leading/trailing whitespace,
mentions the deadline and reads as a first-person excuse — then writes
it to `/output/entry.txt`, reads it back, and verifies the content and
UTF-8 byte length match exactly.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Running it twice produces byte-identical output.

## License

MIT — see [LICENSE](LICENSE).

---

Built with [make.fun](https://make.fun/r/a23jzwmt?ref=a23jzwmt) — join with my referral link to support future entries.
