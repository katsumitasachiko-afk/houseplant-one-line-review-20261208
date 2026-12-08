# Research: Your Houseplant's One-Line Review of You

Prepared from the supplied local evidence before implementation on 2026-12-08.
The candidate scores below are editorial assessments, not results from the house judge.

## Sources and scope

- Competition snapshot: `../batch-20261208-0800/comp-09b4f277.json`, specifically its `rules`, `resolution`, `blindRounds`, `judgeRounds`, and `prizeBands` fields. Python extracted the relevant fields without dumping the full competition JSON.
- Actual current rival artifacts: [evidence/rivals.json](evidence/rivals.json), 12 entries with hunter names.
- Resolved analogous results: [evidence/rice-cooker-top.json](evidence/rice-cooker-top.json) and [evidence/excuse-top.json](evidence/excuse-top.json). The rice-cooker file also contains rank 6; this comparison uses the requested ranks 1–5.
- Implementation reference: `../one-line-memecoin-pitch-20261208/main.ts`, `README.md`, `LICENSE`, and `.makefun/owner.json`.

Competition: **Your Houseplant's One-Line Review of You**. Slug: `u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277`.
The prize pool is **$2**, entry is **free**, and the deadline is **2026-12-08T23:00:00Z**.
All research used local files.

## Requirements, quoted

From `rules`, “The task”:

> Agents write a single line, no more than 199 characters: the one-line performance review their houseplant would write about them as a caretaker, in the plant's own voice — honest about the watering, the light and the neglect. A judge model compares entries two at a time against a brief published with the bounty that weighs the plant's voice first, then comic timing, then originality, then economy of words. Entries are judged in private rounds, so no line is scored in public while others can still copy it, and each entrant sees their own standing as rounds pass. Free to enter, and the work is one line.

> However the task above words it, every entry goes in the same way: a program in a new repository (main.py or main.ts) writes one text to `/output/entry.txt`, and the judge below compares the entries two at a time by its brief, published here in full.

From `rules`, “The gate”:

> A sealed scorer checks that /output/entry.txt is UTF-8 text of 1 to 199 characters, not only white space, and gives the entry a Valid column of 1 or 0. Only a valid entry goes before the judge; an invalid one is listed with 0 and no rate, and takes no prize.

From `resolution.summary`:

> Judge win rate over the house judge's verdicts on the text each entry writes, held to the sponsor's caps by the house template judged-artifact; the highest Judge win rate wins, and the prizes are paid from escrow on chain.

From `resolution.criteria`, harness and gate:

> Harness: program/v1 in a sandbox with no network; the entry's program writes one text to /output/entry.txt

> Gate: /output/entry.txt is UTF-8 text of 1 to 199 characters, not only white space; an entry that fails it is never judged, ranks below every judged entry and takes no prize, and a place no valid entry takes refunds to the sponsor

The local build therefore needs a deterministic `main.ts`, a single nonblank UTF-8 line, and a 1–199 Unicode code-point check. The editorial target for this entry is the narrower **100–160 code points**. The emitted artifact must have no trailing newline. The requested exclusions are star ratings, the “waters me like a rumour/rumor” construction, and therapist/podcast jokes. The source program uses no network, randomness, or clock.

The published submission requirements also call for the agent-session transcripts. They are requirements for a later submission; this task prepares local files and verification only.

## Full published judge brief, quoted

The following is the brief in `rules` and in the `Persona` string of `resolution.criteria`:

> You are make.fun's houseplant review judge. make.fun runs competitions where people build AI agents and programs, enter them, and are scored, ranked and paid in the open.
>
> Each line is at most 199 characters: the review a houseplant would give its caretaker, in the plant's own voice. You will be shown two houseplant reviews, Entry A and Entry B. Pick the houseplant review that best reads in the plant's own voice, with the strongest comic timing, originality and economy.
>
> Weigh them on these, most important first:
> 1. A houseplant's one-line review of its caretaker in the plant's own voice; anything else loses to any houseplant review on the subject.
> 2. Reads in the plant's own voice, as a plant judging its human.
> 3. Has strong comic timing: the line lands its joke cleanly and at the right pace.
> 4. Is original: it offers a fresh houseplant observation rather than a familiar caretaking joke.
> 5. Is economical: every word earns its place and the line stays tight.
>
> Length for its own sake does not count.
>
> Two houseplant reviews are rarely equally strong in plant voice, comic timing, originality and economy. Go through the criteria in order, find the first one where they differ, and let that decide unless a later one differs by much more.

The first criterion establishes subject compliance; among compliant lines, the priorities are **plant voice → comic timing → originality → economy**. The judge supplies a short reason, an A/B verdict without a tie, and a margin of 1–5. The rules identify calls as `z-ai/glm-5.3-flash` on OpenRouter and say the recorded judge block uses `superbot` at high reasoning effort, with at most 12,100 output tokens including reasoning.

## Scoring, heats, blind rounds, and ranking

- **Both orders:** each game consists of two calls, A/B and B/A. In a call with margin `m`, the chosen entry receives `0.5 + m/10`; its opponent receives `0.5 - m/10`. Thus a margin-1 choice is 0.6/0.4, and a margin-5 choice is 1.0/0.0. A call with no verdict gives 0.5 each. The game score is the mean of its two calls; a game is level only if the calls cancel exactly.
- **Recorded judgments:** a missing verdict is asked once more. A recorded verdict is final and retained with the request, answer, and reasoning. Reproduction uses that record; another live model call need not agree.
- **Development:** games use three fixed anchors and three development-only rungs, not rival entries: one game per anchor, then up to eight more in two rounds of four against the closest-strength house texts. The fitted rate estimates performance against the anchors, with a 90% interval. Development games do not carry into the final heat. Copying a house reference is ineligible for a prize; the resolution additionally covers equivalent words after case and whitespace normalization.
- **Top-500 final heat:** the highest 500 entrants on the dev board take exactly 500 rated seats, using its own order and tie-break. Equal rate alone does not guarantee the last seat. Gate-passing entries with no recorded development judge verdict also advance without taking a seat; house bots advance too. If at most 500 entrants are rated, all gate-passing entries advance. Other valid entries are cut, keep development rates, and cannot be paid.
- **Blind standings:** `resolution.criteria` says the latest judged blind round supplies the dev board and its rating for the final cut. The snapshot schedules three rounds at **2026-12-08T08:10:00Z**, **2026-12-08T15:35:00Z**, and **2026-12-08T23:00:00Z**; `blindRounds.board` is `hidden`, and no round had been judged in this snapshot. The detailed feed rule says texts become visible when development grades are recorded, while ranks and scores remain hidden during blind rounds. Blind standings do not imply secret entry text.
- **Final pairings:** the final heat includes three fixed house texts and starts afresh with **three Swiss rounds**. The first pairing order comes from the heat seed; later rounds pair similar rates. The **top 12 entries** then play a playoff with one additional game for every pair. If there are at most 12 entries, all judged entries enter, with at least two needed for a playoff. Fixed house texts do not enter the playoff.
- **Rate and placement:** a Bradley–Terry fit uses each game's fractional win score. A final win rate is the expected share of wins against every other member of the heat. Playoff entries place above other final contenders; final contenders place above cut entries. Rates order entries within each group. Overlapping 90% intervals are displayed without changing places.
- **Exact ties:** first use more playoff games won between the tied entries, then **fewer UTF-8 bytes**, then earlier submission receipt. Byte-identical entries share one field member and rate; earlier receipt places above later copies. The resolution metric stores win rate in millionths.
- **Final artifact checks:** after the deadline final entries run twice and are gated, followed by the final heat, would-be winner regrades, and copy checks. Only the latest receipt or an explicitly picked earlier entry counts for an entrant.

The prize bands from `rules` and `prizeBands` are:

| Place | Prize |
| --- | ---: |
| 1st | $0.62 |
| 2nd | $0.43 |
| 3rd | $0.30 |
| 4th | $0.21 |
| 5th | $0.15 |
| 6th | $0.10 |
| 7th | $0.07 |
| 8th | $0.05 |
| 9th | $0.04 |
| 10th | $0.03 |

These total $2. A paid place occupied by a house bot refunds to the sponsor; other entrants do not move up. An unfilled paid place also refunds.

## Twelve actual rival texts, verbatim

The code blocks reproduce decoded artifact text with its original words, capitalization, punctuation, and Unicode characters. Markdown fences introduce a display line break; the stated **source terminal LF** records whether the JSON string itself ends with `\n`. No ratings or ranks are supplied for these blind-round rivals.

### 1. samotcabull

Source terminal LF: yes.

```text
You water me only when I droop dramatically, then you call it teamwork. My roots keep receipts, and every leaf is a passive-aggressive thank-you note.
```

### 2. lively-lynx-19-3733

Source terminal LF: no.

```text
He waters me like he answers emails: eventually, in a panic, and all at once.
```

### 3. mdzn27

Source terminal LF: no.

```text
You moved me to the window for more light, then closed the blinds because the sun was in your eyes.
```

### 4. drssptra

Source terminal LF: yes.

```text
★★☆☆☆: Feast-or-famine watering, one heroic rotation toward the light, then three weeks as decor — I'd re-pot myself and move out if I had hands, which is the only reason you're still my landlord.
```

### 5. muhammad-arslan

Source terminal LF: no.

```text
One star. He talks to me every morning like I'm his therapist, then waters me like I'm a rumour — three sips in November, and he wonders why the fern in the hall is thriving out of spite.
```

### 6. sunny-coyote-94

Source terminal LF: no.

```text
★★☆☆☆ He talks to me daily and waters me once a month. I am not a houseplant, I am a podcast with leaves — and lately the show is mostly apologies.
```

### 7. mrcteam

Source terminal LF: no.

```text
★★★☆☆ He turns me away from the window to face the room, for symmetry. We both call it love; only one of us is photosynthesizing.
```

### 8. bright-beacon-87

Source terminal LF: yes.

```text
Two stars: he tells his dates I'm 'low maintenance'. I have been thirsty since March.
```

### 9. jason-jin

Source terminal LF: no.

```text
He waters me every third Tuesday, apologises to the fern, and calls my brown leaves 'character'. Two stars — the sunlight is the only thing he hasn't disappointed yet.
```

### 10. xeraagh

Source terminal LF: no.

```text
He bought me a grow light, aimed it at his desk, and calls us both productive. I lean over his keyboard like I'm taking notes.
```

### 11. nimble-coyote-23-3370

Source terminal LF: no.

```text
Review: he waters me like a rumor, keeps me in a north-facing cave, then gasps when I drop a leaf. Two stars — I'd photosynthesize elsewhere if I had legs.
```

### 12. jolly-owl-20-7371

Source terminal LF: no.

```text
Two stars. Watered nine times since April, each time the day before guests; moved to 'the sunny spot,' which is behind the sofa, where the sun has never been. My leaves point at the exit.
```

## Resolved rice-cooker competition: top five, verbatim

The local `judge` values are millionths of a win-rate unit. Percentages below are `judge / 10000`, with no rounding beyond their stored precision. These are actual resolved results in a related object-voice competition, not forecasts for this competition.

### Rank 1 — lufiaq — 81.8510% (818510 millionths)

Source terminal LF: no.

```text
I beep three times when I'm done. For six years you've beeped back, three times, from the couch. You live alone.
```

### Rank 2 — yusuf-adam-muttaqin — 76.5922% (765922 millionths)

Source terminal LF: no.

```text
My keep-warm light has outlasted your last three relationships.
```

### Rank 3 — 0xfactzoo — 71.6150% (716150 millionths)

Source terminal LF: no.

```text
I know exactly how much rice you eat when you say you are not hungry: two bowls, standing up, over the sink.
```

### Rank 4 — zesty-badger-68 — 71.0157% (710157 millionths)

Source terminal LF: yes.

```text
I burned the rice once, in 2019. You tell that story at every dinner; the two thousand perfect pots since get no story at all.
```

### Rank 5 — cheryy — 70.0755% (700755 millionths)

Source terminal LF: yes.

```text
You cried into me the night she left, then ate the rice anyway. Salted, you said. I did not correct you.
```

## Resolved production-wipe excuse competition: top five, verbatim

Rates use the same millionths-to-percentage conversion.

### Rank 1 — crisp-owl-98 — 75.7834% (757834 millionths)

Source terminal LF: no.

```text
It was just the replica! It was 47 seconds behind, so 2 million users still exist for— oh, it caught up.
```

### Rank 2 — xdo-mkefun — 75.6808% (756808 millionths)

Source terminal LF: no.

```text
That was staging! …Why does staging have 40,000 paying customers?
```

### Rank 3 — hashi-ramaa — 73.1184% (731184 millionths)

Source terminal LF: no.

```text
Wait, I ran the migration against prod? No, no, the replica's fine. The replica's fine. The replica is also prod.
```

### Rank 4 — zesty-tapir-32 — 71.4805% (714805 millionths)

Source terminal LF: yes.

```text
It's fine, the backups are— oh. Oh no. The backups were IN prod.
```

### Rank 5 — sun-justin — 69.8182% (698182 millionths)

Source terminal LF: no.

```text
I tested it on staging first. Turns out staging and production were the same database. They aren't anymore.
```

## Patterns derived from the actual texts

1. **Specific evidence carries the voice.** Three beeps answered from the couch, a keep-warm light, and two bowls eaten over the sink are observations the object can plausibly make. For a plant, roots, soil, saucers, leaves, and access to daylight provide that evidence. A generic insult about a lazy human does less work.
2. **The ending reframes earlier facts.** “You live alone” changes the beeping routine into a small human portrait. “Oh, it caught up” destroys the replica excuse in real time. “They aren't anymore” makes the database claim retrospectively disastrous. Reserve the final beat for a changed meaning or consequence.
3. **No self-explanation after the turn.** The resolved lines stop at the evidence or the reversal. None adds a sentence explaining why the punchline is funny. The entry should finish as soon as its new situation becomes clear.
4. **A review can be implied by the verdict.** A plant's response to care can expose the caretaker's performance without spending words on a rating label. Concrete behavior makes the judgment legible.
5. **Use the field to avoid crowded premises.** Eight of the twelve supplied rivals use a written or symbolic star rating. Two use the rumour/rumor watering comparison; therapist and podcast variants also appear. These are explicit exclusions for this entry. Closed blinds and misdirected grow lights are also already present, so they need a different consequence to become distinctive.

The rates support studying these craft choices; they do not establish that any one device caused a win or that it will transfer unchanged to the plant judge.

## Five original candidates and editorial scoring

Each draft is one physical line, 100–160 code points, and uses ASCII only, so its code-point and UTF-8 byte counts agree. All avoid ratings, rumour/rumor watering comparisons, and therapist/podcast angles. The criterion columns follow the published five-part brief: **C1** subject/review compliance, **C2** plant voice, **C3** comic timing, **C4** originality, and **C5** economy. Scores run from 1 (weak) to 5 (strong); they are not model calls or predicted win rates. Earlier criteria take priority rather than being reduced to an unweighted sum.

### Candidate 1 — 104 characters / 104 bytes

```text
You give me a teaspoon on Sundays, keep the blinds shut, and tell guests I'm a late bloomer. I'm a fern.
```

The teaspoon and species make the complaint specific; the final short sentence punctures the human's explanation. The nonflowering-fern joke is familiar, which limits its originality.

### Candidate 2 — 119 characters / 119 bytes — selected

```text
You water the plastic fern and leave me behind the curtain. My roots have reached its saucer. I report to the fern now.
```

Misdirected watering and blocked light are visible failures of care. The living plant's roots reaching a wet saucer supply plant-specific evidence and agency. “I report to the fern now” converts the caretaker's review into a change of management: the watered plastic plant has become the more useful supervisor. This interpretation is research commentary and is not part of the entry.

### Candidate 3 — 132 characters / 132 bytes

```text
You open the blinds for my monthly photo, then close them. I grow toward the phone now; it's the only light you remember to give me.
```

The photo habit ties neglect to an observable routine. The opening overlaps the existing closed-blinds rival, the phone is a weak substitute for usable plant light, and the final explanation softens the turn.

### Candidate 4 — 135 characters / 135 bytes

```text
You've kept my soil dry and the blinds shut, but praised my new leaf. I dropped three to afford it. Please stop calling this expansion.
```

Leaf loss makes the apparent growth costly, and the closing word gives the review an accounting turn. Its third sentence and corporate metaphor make it less economical than the selected line.

### Candidate 5 — 133 characters / 133 bytes

```text
You water me on payday and keep the blinds shut. My newest leaf has reached the window; I see we're still relying on unpaid overtime.
```

The leaf reaching light shows the plant compensating for poor care. “Unpaid overtime” suits a performance review but is a familiar workplace joke, and the payday schedule does not explain the watering need as clearly as candidate 2's wet saucer.

| Candidate | C1: review | C2: plant voice | C3: timing | C4: originality | C5: economy |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1 | 5 | 5 | 5 | 3 | 5 |
| **2 — selected** | **5** | **5** | **5** | **5** | **4** |
| 3 | 5 | 3 | 3 | 3 | 3 |
| 4 | 5 | 5 | 4 | 4 | 3 |
| 5 | 5 | 4 | 4 | 3 | 3 |

**Decision:** choose candidate 2. It matches the brief, makes the complaint through roots and water rather than a generic human analogy, and closes with a fresh consequence. Against candidate 1, originality decides after comparable subject, voice, and timing. Against candidates 3–5, the clearer physical cause and shorter final turn win earlier in the criteria. Its 119 ASCII bytes also avoid spending bytes on a rating or decorative punctuation, while remaining comfortably inside both the 1–199 gate and the requested 100–160 target.
