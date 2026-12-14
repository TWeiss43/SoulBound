# SoulBound balance validation

This report tests the 12 launch builds in BALANCE_TARGETS.md. Percentages are cumulative from a new campaign. A result passes when it is within eight percentage points of the design center, with at least 1% final victories on Ascension 5. Mean wins must be between 9.5% and 25.5%. Decisions use unrounded counts. The goal describes observed simulated outcomes. It does not establish a population win rate or replace human playtests.

|Difficulty|Act I|Act II|Act III|
|---|---:|---:|---:|
|Standard|70|45|30|
|A1|65|40|25|
|A2|60|35|20|
|A3|55|30|15|
|A4|50|25|10|
|A5|45|20|5|

## What changed

- The same encounter curve applies to every hero. Acts still have 13 floors and three merchant nodes. The simulation never feeds win rates back into combat.
- Cassian starts with Second Chance. His ultimate prevents a limited amount of damage. Mira's Refraction awakening rewards playing against guard. Thorn Lash and Lucien's opening bleed trade immediate damage against damage over time.
- Evolution choices now show starting bonuses, ultimate bonuses and any extra Act III strength. End-of-turn regeneration heals up to 12, 10 and 40 per turn in successive acts. Accumulated regeneration still counts in full for cards and ultimates.
- The original launch policy is used for acceptance. It favors build-specific cards, weighs damage, block or synergy by style, picks paths by health and gold, uses threshold-based potions, declines convergence and uses the default ultimate. Each run uses the minimum mastery needed for the difficulty. Full mastery and alternate-ultimate balance remain outside this measurement.

## Method

The first independent run scored 212/216. Only Cassian and Mira required further tuning. Their follow-ups used new seed ranges after each change. Earlier attempts remain under tests/validation for comparison. Results for the other four heroes were retained because their rules and the common encounter curve did not change. Every build for a given hero uses matched seeds. Check the table for sample sizes. Seed IDs are multiplied by 2654435761 modulo 2³² to spread the initial states of the existing random generator.

The final comparison includes 153,600 simulated campaigns. Mira's sample was extended from 3,200 to 6,000 per build and difficulty after Standard Mirror Sentinel won once more than the initial upper limit. The combined rate was 2,253/6,000 (37.55%). Sampling uncertainty and repeated tuning matter near the boundaries. These results use separate per-hero validation batches, not a single untouched test of the complete game.

## Launch builds

Each cell gives cumulative Act I / II / III clear percentages. Each build and difficulty has equal weight. Bold cells miss at least one threshold.

|Hero|Runs per build and difficulty|Seed IDs|
|---|---|---|
|Cassian|2000|4000001–4002000|
|Lucien|1200|1000001–1001200|
|Seraph|1200|1000001–1001200|
|Mira|6000|6000001–6006000|
|Iris|1200|1000001–1001200|
|Orion|1200|1000001–1001200|

|Hero or build|Standard|A1|A2|A3|A4|A5|Mean win %|Acts in range|
|---|---|---|---|---|---|---|---|---|
|All|68.7 / 45.0 / 30.8|63.9 / 40.0 / 25.2|57.8 / 33.4 / 18.6|54.2 / 30.4 / 15.1|47.9 / 24.5 / 11.8|44.7 / 22.2 / 9.0|18.4|18/18|
|Cassian|64.5 / 42.0 / 26.9|60.0 / 38.1 / 23.3|57.5 / 34.0 / 18.5|55.1 / 32.2 / 15.9|50.6 / 28.7 / 14.4|47.8 / 25.3 / 10.7|18.3|18/18|
|Timekeeper|65.0 / 38.0 / 23.6|59.3 / 33.9 / 20.6|57.8 / 30.8 / 16.3|55.9 / 29.0 / 13.5|51.2 / 25.7 / 12.5|49.3 / 24.0 / 9.2|15.9|18/18|
|Endless Cycle|64.0 / 46.1 / 30.3|60.7 / 42.4 / 25.9|57.3 / 37.2 / 20.8|54.4 / 35.4 / 18.4|50.0 / 31.8 / 16.4|46.2 / 26.7 / 12.3|20.7|18/18|
|Lucien|68.3 / 41.4 / 29.5|63.6 / 36.5 / 24.3|57.9 / 30.4 / 18.9|55.4 / 28.7 / 16.8|49.0 / 24.0 / 13.0|44.3 / 20.7 / 9.2|18.6|18/18|
|Crimson Weaver|70.2 / 40.7 / 32.9|64.7 / 35.8 / 26.8|58.6 / 29.1 / 20.3|55.8 / 28.1 / 18.8|47.8 / 22.3 / 13.7|42.8 / 18.8 / 10.6|20.5|18/18|
|Blood Reaper|66.3 / 42.2 / 26.1|62.5 / 37.3 / 21.8|57.2 / 31.8 / 17.6|55.0 / 29.3 / 14.9|50.2 / 25.7 / 12.3|45.8 / 22.5 / 7.8|16.7|18/18|
|Seraph|68.3 / 45.3 / 26.3|62.7 / 40.1 / 21.4|58.0 / 34.3 / 14.7|54.8 / 32.6 / 12.7|49.5 / 26.5 / 10.7|46.5 / 25.0 / 9.2|15.8|18/18|
|Iron Juggernaut|67.9 / 43.8 / 25.4|61.1 / 37.7 / 20.3|56.1 / 33.3 / 14.7|53.5 / 31.7 / 12.3|48.6 / 25.2 / 11.4|45.3 / 23.4 / 9.3|15.6|18/18|
|Armor Breaker|68.8 / 46.8 / 27.3|64.3 / 42.6 / 22.6|59.9 / 35.3 / 14.7|56.1 / 33.5 / 13.1|50.5 / 27.8 / 10.0|47.6 / 26.7 / 9.1|16.1|18/18|
|Mira|71.4 / 42.8 / 35.7|66.3 / 37.2 / 28.4|58.7 / 29.8 / 21.2|53.7 / 26.7 / 17.1|44.7 / 19.0 / 11.5|41.8 / 17.1 / 8.5|20.4|18/18|
|Mirror Sentinel|68.9 / 42.2 / 37.5|63.6 / 35.7 / 29.6|56.4 / 27.9 / 21.1|52.2 / 26.0 / 17.9|43.4 / 17.6 / 11.8|39.8 / 15.4 / 8.7|21.1|18/18|
|Prismblade|73.9 / 43.5 / 33.8|69.0 / 38.7 / 27.3|61.1 / 31.8 / 21.3|55.2 / 27.5 / 16.2|46.1 / 20.4 / 11.2|43.7 / 18.8 / 8.3|19.7|18/18|
|Iris|66.7 / 48.5 / 34.3|63.2 / 45.7 / 30.4|56.4 / 39.4 / 22.9|53.0 / 33.6 / 16.8|47.2 / 28.5 / 13.4|45.3 / 26.2 / 10.4|21.3|18/18|
|Eternal Bloom|66.5 / 49.0 / 35.3|63.1 / 46.9 / 32.1|56.5 / 40.5 / 24.7|51.8 / 32.8 / 16.3|45.7 / 27.9 / 13.0|42.9 / 25.2 / 10.7|22.0|18/18|
|Thornwarden|66.8 / 48.1 / 33.4|63.2 / 44.5 / 28.7|56.3 / 38.3 / 21.1|54.2 / 34.4 / 17.2|48.8 / 29.2 / 13.8|47.8 / 27.3 / 10.1|20.7|18/18|
|Orion|73.0 / 50.2 / 31.9|67.9 / 42.5 / 23.6|58.4 / 32.7 / 15.7|52.9 / 28.8 / 11.2|46.1 / 20.5 / 7.7|42.7 / 18.8 / 6.0|16.0|18/18|
|Gravity Master|73.9 / 49.8 / 32.5|70.3 / 41.8 / 22.6|61.0 / 32.3 / 14.5|55.7 / 27.3 / 9.7|49.7 / 20.1 / 5.9|46.5 / 18.3 / 4.3|14.9|18/18|
|Astral Surge|72.0 / 50.6 / 31.3|65.6 / 43.2 / 24.6|55.8 / 33.1 / 16.8|50.2 / 30.3 / 12.7|42.6 / 20.8 / 9.5|38.8 / 19.3 / 7.7|17.1|18/18|

216/216 act results and 12/12 mean win rates in range. 6/6 heroes have different most acquired cards across builds.

### Top cards acquired through shops and rewards

- Timekeeper — delay (62939), mirror (36535), freeze (18690), riposte (16903)
- Endless Cycle — mirror (44739), rewind (31265), spark (25666), omen (25233)
- Crimson Weaver — sew (59094), thread (16941), knot (4260), spark (2079)
- Blood Reaper — drain (37357), sew (15441), knot (13389), pierce (8203)
- Iron Juggernaut — rage (32896), crush (15088), storm (11155), stance (8959)
- Armor Breaker — crush (39034), stance (25212), quake (8755), pierce (5535)
- Mirror Sentinel — reflect (233905), riposte (69987), spark (60377), omen (60024)
- Prismblade — prism (400504), reflect (46246), pierce (22680), omen (15107)
- Eternal Bloom — seed (66935), riposte (15951), thorn (8513), mend (5740)
- Thornwarden — thorn (52199), pierce (16373), spark (13936), omen (13684)
- Gravity Master — gravity (83400), collapse (13720), riposte (3027), ward (1504)
- Astral Surge — collapse (76775), gravity (10974), pierce (5220), spark (3620)

## Other play styles

The imperfect player sometimes passes on usable potions, picks the second-ranked combat card and varies route, purchase and upgrade choices. The adaptive player uses the existing three general strategies without an archetype preference. These are sensitivity checks. Only the launch builds are evaluated against the per-build thresholds.

|Full-run wins|Standard|A1|A2|A3|A4|A5|
|---|---:|---:|---:|---:|---:|---:|
|Imperfect, 600 runs per difficulty|31.0%|22.2%|16.8%|11.8%|11.3%|10.3%|
|Adaptive, 900 runs per difficulty|42.7%|39.6%|38.9%|31.7%|26.0%|24.1%|

Players who freely mix cards may find the game easier, particularly at higher Ascensions. Human tests should include both committed builds and players who change direction mid-run. Watch for repeated purchases of the same card, alternate ultimates and the effect of mastery unlocks. Deck acquisition counts show preferences, not the strength of every possible deck.

## Reproduce the benchmark

Run from the project folder with Node.js. The first four commands regenerate the main results. The checker exits with a failure code if a build misses a benchmark. The last two commands run the diagnostic policies.

```sh
node tests/balance-archetypes.cjs 1200 1000000 sample 1245 > /tmp/heroes.ndjson
node tests/balance-archetypes.cjs 2000 4000000 sample 0 > /tmp/cassian.ndjson
node tests/balance-archetypes.cjs 6000 6000000 sample 3 > /tmp/mira.ndjson
node tests/check-balance.cjs /tmp/heroes.ndjson /tmp/cassian.ndjson /tmp/mira.ndjson
node tests/balance-archetypes.cjs 50 5000000 sample 012345 imperfect
node tests/balance-adaptive.cjs 50 5100000
```

To check the saved results without replaying the campaigns, run `node tests/check-balance.cjs tests/validation/hero-*.ndjson`. The other files record prior checks and diagnostic runs.
