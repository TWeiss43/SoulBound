# SoulBound 1.23 balance

Echo requires nine charges for both ultimate choices. The main sample uses the original ultimates and their full 1.22 effects. The checker labels the three Trials as Acts. All rates here are simulated. Human playtesting is still needed.

## What changed

The campaign now draws from 18 regular enemies and 36 artifacts. New sets grant cumulative two- and three-piece bonuses. Faster Echo charging increased the frequency of ultimate casts, so enemy scaling increased slightly across all three Trials. Every hero faces the same scaling at a given difficulty.

Cassian starts with slightly less health, Second Chance grants seven block, and Absolute Stillness grants less block. Lucien gained health and more opening bleed on Blood Covenant. Mira gained health and more opening defense on Mirror Citadel, while Prismatic Edge starts with energy and four block instead of an extra charge. Orion gained health, opening block and damage on Singularity. Seraph and Iris kept their previous hero stats.

## Main sample

The benchmark covers 145,800 attempts and follows the two named builds for each hero across Standard and all five Ascensions. It uses the live combat, card, artifact and encounter logic with a seeded strategy for routing, card play, upgrades, potions and reward selection. Each build follows its preferred evolution and crown. The main policy skips optional duels, elite powers and Convergence. It does not measure alternate ultimates or Endless mode.

The [targets](BALANCE_TARGETS.md) use equal weighting per build and difficulty. Each hero uses a fresh validation batch after changes to that hero. Sample sizes differ by hero. Earlier tuning batches are excluded. To reproduce a row, run `node tests/balance-archetypes.cjs COUNT OFFSET sample HERO` with the first seed ID minus one as OFFSET and the zero-based hero index in table order as HERO. Check the combined data with `node tests/check-balance.cjs tests/validation/echo123.ndjson`.

## Launch builds

Each cell gives cumulative Act I / II / III clear percentages. Each build and difficulty has equal weight. Bold cells miss at least one threshold.

|Hero|Runs per build and difficulty|Seed IDs|
|---|---|---|
|Cassian|4000|52000001–52004000|
|Lucien|1400|49000001–49001400|
|Seraph|1250|47000001–47001250|
|Mira|3000|51000001–51003000|
|Iris|1250|47000001–47001250|
|Orion|1250|47000001–47001250|

|Hero or build|Standard|A1|A2|A3|A4|A5|Mean win %|Acts in range|
|---|---|---|---|---|---|---|---|---|
|All|69.3 / 45.3 / 29.5|67.0 / 41.6 / 24.8|60.3 / 35.2 / 18.8|55.5 / 31.0 / 14.9|51.0 / 26.4 / 11.1|44.6 / 21.6 / 8.2|17.9|18/18|
|Cassian|63.3 / 40.7 / 26.2|62.1 / 38.9 / 23.5|56.1 / 33.9 / 18.5|53.5 / 32.5 / 17.5|51.1 / 30.2 / 14.8|45.9 / 26.1 / 11.6|18.7|18/18|
|Timekeeper|62.9 / 40.4 / 23.1|61.2 / 39.1 / 20.8|56.1 / 34.2 / 16.4|53.3 / 33.5 / 15.7|50.5 / 30.8 / 12.7|45.1 / 26.9 / 10.5|16.5|18/18|
|Endless Cycle|63.6 / 40.9 / 29.3|63.0 / 38.8 / 26.2|56.2 / 33.6 / 20.6|53.8 / 31.6 / 19.3|51.6 / 29.6 / 16.8|46.7 / 25.3 / 12.8|20.8|18/18|
|Lucien|66.9 / 43.6 / 31.5|64.8 / 40.0 / 27.4|60.3 / 34.1 / 21.6|55.1 / 30.3 / 16.6|50.0 / 25.6 / 13.8|45.9 / 22.1 / 11.0|20.3|18/18|
|Crimson Weaver|70.0 / 40.9 / 31.4|67.8 / 38.1 / 27.4|63.7 / 31.7 / 21.9|59.6 / 29.9 / 17.9|54.8 / 25.6 / 15.3|49.6 / 21.2 / 11.9|21.0|18/18|
|Blood Reaper|63.9 / 46.4 / 31.6|61.8 / 41.8 / 27.5|56.8 / 36.4 / 21.3|50.6 / 30.7 / 15.4|45.2 / 25.6 / 12.3|42.1 / 23.1 / 10.1|19.7|18/18|
|Seraph|69.2 / 47.6 / 27.9|66.3 / 43.4 / 22.6|60.3 / 35.9 / 17.7|56.9 / 31.4 / 13.5|52.0 / 26.5 / 10.0|46.2 / 23.0 / 8.0|16.6|18/18|
|Iron Juggernaut|64.3 / 43.0 / 25.0|61.5 / 39.3 / 21.2|56.3 / 33.8 / 16.8|53.0 / 28.8 / 12.1|47.9 / 24.0 / 9.0|43.3 / 21.2 / 7.3|15.2|18/18|
|Armor Breaker|74.0 / 52.2 / 30.8|71.1 / 47.5 / 23.9|64.3 / 38.1 / 18.6|60.9 / 33.9 / 14.9|56.0 / 29.0 / 11.0|49.1 / 24.9 / 8.7|18.0|18/18|
|Mira|72.1 / 42.3 / 30.5|69.0 / 37.9 / 25.9|60.8 / 31.1 / 19.5|54.2 / 26.8 / 15.7|48.6 / 21.2 / 10.3|41.2 / 16.3 / 6.6|18.1|18/18|
|Mirror Sentinel|72.4 / 42.4 / 35.9|69.2 / 38.0 / 30.5|61.3 / 31.3 / 23.1|54.1 / 27.1 / 19.2|48.7 / 21.4 / 12.8|40.7 / 15.4 / 8.1|21.6|18/18|
|Prismblade|71.9 / 42.1 / 25.2|68.7 / 37.7 / 21.4|60.3 / 30.9 / 15.8|54.2 / 26.4 / 12.1|48.5 / 21.0 / 7.8|41.6 / 17.1 / 5.1|14.6|18/18|
|Iris|71.1 / 46.4 / 26.9|69.2 / 41.6 / 20.7|62.3 / 38.0 / 16.7|57.3 / 32.0 / 12.1|54.2 / 27.9 / 8.1|45.3 / 21.3 / 5.4|15.0|18/18|
|Eternal Bloom|72.6 / 46.1 / 29.7|70.4 / 41.1 / 23.2|62.5 / 38.0 / 19.4|58.8 / 33.8 / 13.8|54.0 / 28.2 / 8.5|43.8 / 20.5 / 5.6|16.7|18/18|
|Thornwarden|69.6 / 46.8 / 24.1|68.0 / 42.2 / 18.2|62.2 / 38.1 / 14.1|55.8 / 30.3 / 10.3|54.3 / 27.5 / 7.7|46.8 / 22.1 / 5.1|13.3|18/18|
|Orion|73.4 / 51.0 / 33.8|70.6 / 47.5 / 28.4|62.0 / 38.2 / 18.9|55.9 / 32.7 / 14.0|50.3 / 27.3 / 9.5|42.9 / 20.6 / 6.4|18.5|18/18|
|Gravity Master|73.1 / 50.4 / 36.1|70.1 / 47.0 / 29.1|60.8 / 35.1 / 19.4|54.9 / 31.4 / 13.6|49.0 / 25.6 / 9.0|42.7 / 17.9 / 4.6|18.6|18/18|
|Astral Surge|73.6 / 51.6 / 31.4|71.1 / 47.9 / 27.8|63.3 / 41.4 / 18.4|57.0 / 34.1 / 14.5|51.5 / 29.0 / 10.1|43.1 / 23.3 / 8.2|18.4|18/18|

216/216 act results and 12/12 mean win rates in range. 6/6 heroes have different most acquired cards across builds.

### Top cards acquired through shops and rewards

- Timekeeper — delay (124651), mirror (72350), freeze (35410), riposte (33645)
- Endless Cycle — mirror (86794), rewind (59833), spark (48763), omen (48041)
- Crimson Weaver — sew (75423), thread (22363), knot (5389), spark (2612)
- Blood Reaper — drain (46797), sew (18264), knot (17136), pierce (10353)
- Iron Juggernaut — rage (37124), crush (16073), storm (12104), stance (9785)
- Armor Breaker — crush (46484), stance (29958), quake (10346), pierce (6507)
- Mirror Sentinel — reflect (122997), riposte (37294), omen (32477), spark (31980)
- Prismblade — prism (204208), reflect (22575), pierce (11011), omen (7543)
- Eternal Bloom — seed (67419), riposte (15717), thorn (8065), mend (5637)
- Thornwarden — thorn (52562), pierce (16562), omen (14323), spark (13995)
- Gravity Master — gravity (90297), collapse (14163), riposte (3079), ward (1738)
- Astral Surge — collapse (87563), gravity (11700), pierce (5431), omen (3890)

## Separate strategy checks

Final win percentages from smaller samples using seed offset 50000000. These diagnostics are outside the main acceptance criteria.

|Strategy|Attempts|Standard|A1|A2|A3|A4|A5|
|---|---:|---:|---:|---:|---:|---:|---:|
|Optional trials when offered|5,040|31.1|26.5|21.5|18.5|12.3|6.9|
|Hard Road|5,040|16.9|12.3|9.0|7.5|4.6|3.8|
|Imperfect decisions|3,600|24.3|20.5|13.5|10.8|5.7|7.0|
|Adaptive decisions|2,160|46.1|38.9|35.6|33.9|26.4|19.7|

Adaptive results varied widely between heroes. Across difficulties this strategy won 51.7% with Cassian and 8.1% with Iris. Those two heroes are priorities for player feedback. The sample includes just 20 runs per hero, difficulty and style for this policy.
