# SoulBound 1.20 campaign balance

Standard has a camp on floor 5 and a guaranteed camp on floor 12. Each main boss restores full HP immediately, including the final boss. Hard Road replaces the floor 5 choices with two regular fights and one elite. All three acts retain 13 floors and three merchants.

## Method and limitations

The main sample covers 151,200 full campaign attempts. Each hero has two deck priorities. Both use the original ultimate, minimum required mastery, route and potion thresholds and their preferred evolution and crown. They decline Convergence. Every attempt has a random boss omen, the new mysteries, existing cards and artifact sets. The new sample uses fresh seeds after calibration. Lucien and Mira have larger replacement samples after further evolution tuning. Samples for unchanged heroes were retained. Results describe simulated strategies after tuning. Human win rates may differ.

The benchmark in [BALANCE_TARGETS.md](BALANCE_TARGETS.md) applies to regular campaigns. To reproduce a hero's sample, run `node tests/balance-archetypes.cjs COUNT OFFSET sample HERO` with the count below, offset one less than the first seed, and a hero number from 0 to 5 in table order. Check the combined results with `node tests/check-balance.cjs tests/validation/campaign120.ndjson`.

The previous benchmark estimated 31.2% on Standard. Version 1.20 estimates 30.7%. This small difference does not establish a meaningful increase in overall difficulty. Hard Road offers a larger increase for players who want it. Mira's Mirror Sentinel reached 37.97% on Standard, near the upper limit. Keep watching this build in playtests.

## Launch builds

Each cell gives cumulative Act I / II / III clear percentages. Each build and difficulty has equal weight. Bold cells miss at least one threshold.

|Hero|Runs per build and difficulty|Seed IDs|
|---|---|---|
|Cassian|1800|10000001–10001800|
|Lucien|2400|11000001–11002400|
|Seraph|1800|10000001–10001800|
|Mira|3000|13000001–13003000|
|Iris|1800|10000001–10001800|
|Orion|1800|10000001–10001800|

|Hero or build|Standard|A1|A2|A3|A4|A5|Mean win %|Acts in range|
|---|---|---|---|---|---|---|---|---|
|All|71.6 / 45.5 / 30.7|64.2 / 38.0 / 23.4|60.6 / 35.0 / 20.2|54.5 / 28.7 / 14.9|49.9 / 25.1 / 11.2|44.7 / 19.8 / 7.6|18.0|18/18|
|Cassian|68.5 / 42.7 / 27.4|62.7 / 38.5 / 22.9|59.0 / 34.4 / 19.5|54.9 / 29.6 / 16.1|50.8 / 27.8 / 12.9|47.8 / 23.5 / 10.2|18.1|18/18|
|Timekeeper|68.4 / 39.7 / 25.9|63.1 / 35.5 / 20.8|58.3 / 31.2 / 18.6|55.1 / 27.8 / 15.2|50.5 / 24.9 / 11.9|48.1 / 22.3 / 9.4|17.0|18/18|
|Endless Cycle|68.6 / 45.7 / 28.8|62.4 / 41.4 / 24.9|59.6 / 37.5 / 20.3|54.7 / 31.3 / 16.9|51.2 / 30.6 / 13.9|47.5 / 24.7 / 10.9|19.3|18/18|
|Lucien|71.7 / 44.6 / 33.4|65.2 / 38.0 / 26.4|61.7 / 34.5 / 23.4|57.9 / 29.8 / 18.3|52.0 / 25.0 / 14.1|48.3 / 21.0 / 10.3|21.0|18/18|
|Crimson Weaver|72.8 / 41.8 / 32.5|67.3 / 36.2 / 26.3|64.9 / 33.5 / 23.8|61.2 / 29.2 / 19.0|54.9 / 24.2 / 14.8|51.4 / 20.9 / 11.4|21.3|18/18|
|Blood Reaper|70.5 / 47.4 / 34.2|63.1 / 39.8 / 26.5|58.5 / 35.5 / 23.0|54.6 / 30.5 / 17.6|49.0 / 25.9 / 13.5|45.3 / 21.1 / 9.3|20.7|18/18|
|Seraph|70.1 / 44.4 / 26.8|65.0 / 40.1 / 21.8|60.5 / 36.3 / 17.4|55.9 / 31.0 / 12.9|50.9 / 27.0 / 9.7|46.6 / 22.0 / 6.7|15.9|18/18|
|Iron Juggernaut|65.7 / 42.2 / 26.0|60.3 / 36.9 / 21.3|54.3 / 32.2 / 16.9|50.4 / 27.8 / 12.8|45.9 / 24.7 / 10.5|42.6 / 20.4 / 6.8|15.7|18/18|
|Armor Breaker|74.5 / 46.7 / 27.5|69.7 / 43.3 / 22.2|66.7 / 40.5 / 17.9|61.4 / 34.2 / 13.0|55.8 / 29.3 / 8.9|50.7 / 23.7 / 6.6|16.0|18/18|
|Mira|75.2 / 44.4 / 35.4|64.4 / 34.9 / 26.1|60.7 / 32.6 / 22.8|52.2 / 25.2 / 16.1|47.9 / 21.4 / 11.7|40.3 / 15.9 / 6.8|19.8|18/18|
|Mirror Sentinel|75.5 / 43.5 / 38.0|64.7 / 34.4 / 28.5|61.4 / 32.4 / 24.9|52.9 / 25.0 / 18.5|48.8 / 20.7 / 14.1|40.4 / 14.3 / 7.7|21.9|18/18|
|Prismblade|75.0 / 45.3 / 32.9|64.1 / 35.3 / 23.6|60.0 / 32.9 / 20.6|51.4 / 25.4 / 13.7|46.9 / 22.1 / 9.3|40.2 / 17.4 / 5.8|17.7|18/18|
|Iris|69.8 / 46.8 / 28.6|64.3 / 38.4 / 21.4|61.8 / 37.2 / 19.3|54.0 / 29.8 / 13.7|50.7 / 26.4 / 9.6|44.3 / 19.1 / 6.0|16.4|18/18|
|Eternal Bloom|70.1 / 45.4 / 28.1|65.8 / 37.1 / 20.8|64.4 / 36.2 / 19.6|55.4 / 28.3 / 12.3|53.1 / 25.9 / 8.4|45.3 / 16.7 / 4.8|15.6|18/18|
|Thornwarden|69.4 / 48.2 / 29.1|62.8 / 39.7 / 22.1|59.2 / 38.2 / 19.1|52.6 / 31.3 / 15.1|48.3 / 26.9 / 10.8|43.4 / 21.6 / 7.2|17.2|18/18|
|Orion|74.5 / 49.9 / 32.8|63.4 / 38.3 / 21.6|59.6 / 34.9 / 18.7|51.9 / 26.8 / 12.4|47.2 / 23.2 / 9.0|41.0 / 17.5 / 5.5|16.6|18/18|
|Gravity Master|75.6 / 49.9 / 36.7|65.4 / 37.4 / 23.3|62.0 / 33.9 / 19.4|54.0 / 25.5 / 12.2|50.1 / 22.2 / 8.1|44.3 / 16.2 / 5.4|17.5|18/18|
|Astral Surge|73.4 / 49.8 / 28.8|61.3 / 39.1 / 19.9|57.3 / 36.0 / 17.9|49.8 / 28.1 / 12.6|44.2 / 24.2 / 9.9|37.6 / 18.8 / 5.6|15.8|18/18|

216/216 act results and 12/12 mean win rates in range. 6/6 heroes have different most acquired cards across builds.

### Top cards acquired through shops and rewards

- Timekeeper — delay (57011), mirror (33730), freeze (15961), riposte (15235)
- Endless Cycle — mirror (40549), rewind (28215), omen (22792), spark (22458)
- Crimson Weaver — sew (132832), thread (37371), knot (9480), omen (4645)
- Blood Reaper — drain (83617), sew (32620), knot (30236), pierce (18377)
- Iron Juggernaut — rage (52890), crush (23588), storm (17425), stance (14361)
- Armor Breaker — crush (65800), stance (43448), quake (14777), pierce (9500)
- Mirror Sentinel — reflect (122298), riposte (37752), spark (32630), omen (31635)
- Prismblade — prism (206115), reflect (22997), pierce (11252), spark (7433)
- Eternal Bloom — seed (93555), riposte (21700), thorn (11196), mend (7832)
- Thornwarden — thorn (74083), pierce (23975), omen (20739), spark (20103)
- Gravity Master — gravity (127906), collapse (19395), riposte (4497), ward (2376)
- Astral Surge — collapse (117112), gravity (15789), pierce (7567), spark (5181)

## Other strategies and optional difficulty

These percentages are final wins. The optional challenge has a smaller sample and intentionally higher difficulty. Its per-hero balance has greater variation. Lucien and Seraph averaged about 6% each across all six difficulties, compared with Cassian at 13.9%.

|Simulation|Attempts|Standard|A1|A2|A3|A4|A5|
|---|---:|---:|---:|---:|---:|---:|---:|
|Hard Road, main builds|21,600|19.2|13.6|10.7|7.6|6.2|3.7|
|Imperfect decisions|7,200|24.6|17.8|16.3|13.3|9.6|5.9|
|Adaptive deck choices|6,480|49.4|41.7|39.2|32.5|29.2|24.1|

The adaptive policy has three general strategies per hero with no fixed card priority list. The imperfect policy varies combat, shopping, routes and potions. Results are in tests/validation/campaign120-*.ndjson.

```sh
node tests/balance-archetypes.cjs 300 18000000 sample 012345 competent hard
node tests/balance-archetypes.cjs 100 17000000 sample 012345 imperfect
node tests/balance-adaptive.cjs 60 16000000
```
