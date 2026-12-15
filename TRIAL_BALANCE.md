# SoulBound 1.22 balance

The three campaign stages are now Trials. The checker retains its original column headings, so Act I through III below correspond to Trial I through III. Results are simulation estimates after tuning. They are not human win rates.

## Main sample

The 129,600 attempts use all 204 card definitions, the new ten-charge threshold, original ultimates, minimum eligible mastery, and the two named deck priorities per hero. Each build consistently takes its preferred evolution and crown. This policy skips optional duels, elite powers and Convergence. The new techniques are offered alongside prior rewards. Three additional story cards per hero are exclusive to optional duels.

The main benchmark uses equal weighting by hero, build and difficulty as specified in [the targets](BALANCE_TARGETS.md). Earlier tests found that charging to ten without compensating for fewer casts hurt Cassian most. Chrono Lock now grants block and refunds energy against attacks, and the defensive evolution also grants strength. Orion needed separate tuning for Gravity Well, Collapse and the evolution bonuses. New seeds were used after tuning each hero. Each unchanged hero retains its previous batch. These results do not certify alternate ultimates, every possible strategy or Endless difficulty.

Reproduce a row with `node tests/balance-archetypes.cjs COUNT OFFSET sample HERO` where OFFSET is the first seed ID minus one and HERO is the zero-based hero index in the table. Verify with `node tests/check-balance.cjs tests/validation/trial122.ndjson`.

## Launch builds

Each cell gives cumulative Act I / II / III clear percentages. Each build and difficulty has equal weight. Bold cells miss at least one threshold.

|Hero|Runs per build and difficulty|Seed IDs|
|---|---|---|
|Cassian|1800|27000001–27001800|
|Lucien|1500|25000001–25001500|
|Seraph|1800|27000001–27001800|
|Mira|1800|27000001–27001800|
|Iris|1500|25000001–25001500|
|Orion|2400|36000001–36002400|

|Hero or build|Standard|A1|A2|A3|A4|A5|Mean win %|Acts in range|
|---|---|---|---|---|---|---|---|---|
|All|71.0 / 44.3 / 28.9|63.6 / 38.2 / 22.5|60.4 / 34.1 / 18.6|54.7 / 29.8 / 14.4|50.1 / 24.9 / 10.5|44.6 / 21.2 / 7.9|17.1|18/18|
|Cassian|66.3 / 42.4 / 27.2|61.1 / 38.9 / 23.4|58.9 / 34.3 / 19.1|53.2 / 31.8 / 18.2|50.4 / 28.5 / 14.8|47.7 / 26.5 / 12.3|19.1|18/18|
|Timekeeper|65.4 / 41.3 / 23.4|60.9 / 39.0 / 20.8|58.2 / 32.9 / 16.5|52.2 / 30.4 / 15.8|50.3 / 28.5 / 13.6|47.1 / 26.4 / 11.8|17.0|18/18|
|Endless Cycle|67.2 / 43.4 / 30.9|61.3 / 38.7 / 25.9|59.6 / 35.6 / 21.7|54.2 / 33.2 / 20.6|50.6 / 28.6 / 15.9|48.3 / 26.5 / 12.8|21.3|18/18|
|Lucien|66.4 / 41.5 / 30.8|61.9 / 36.8 / 25.4|57.5 / 33.2 / 21.6|54.2 / 29.9 / 17.6|48.7 / 25.0 / 13.7|44.5 / 21.6 / 10.6|20.0|18/18|
|Crimson Weaver|67.7 / 39.1 / 31.5|63.3 / 35.5 / 26.7|59.2 / 31.9 / 22.1|55.5 / 29.3 / 19.7|49.3 / 23.4 / 15.3|44.7 / 20.9 / 12.3|21.3|18/18|
|Blood Reaper|65.1 / 43.9 / 30.1|60.6 / 38.1 / 24.2|55.7 / 34.5 / 21.0|52.9 / 30.6 / 15.5|48.1 / 26.6 / 12.1|44.3 / 22.3 / 8.9|18.6|18/18|
|Seraph|70.3 / 45.3 / 26.9|63.4 / 40.0 / 21.0|59.2 / 34.7 / 17.0|55.4 / 30.8 / 13.1|50.4 / 26.5 / 9.8|45.8 / 23.2 / 7.9|16.0|18/18|
|Iron Juggernaut|66.3 / 43.1 / 27.1|60.8 / 38.2 / 21.2|55.7 / 33.0 / 16.7|50.9 / 28.9 / 12.9|45.8 / 25.0 / 11.4|42.2 / 21.3 / 8.4|16.3|18/18|
|Armor Breaker|74.2 / 47.6 / 26.8|66.0 / 41.9 / 20.8|62.6 / 36.3 / 17.3|59.8 / 32.6 / 13.3|55.1 / 28.1 / 8.2|49.4 / 25.0 / 7.4|15.6|18/18|
|Mira|74.7 / 42.4 / 31.2|64.8 / 34.7 / 23.4|61.3 / 30.6 / 19.4|53.8 / 26.6 / 14.4|47.6 / 20.3 / 9.2|40.6 / 16.4 / 6.3|17.3|18/18|
|Mirror Sentinel|74.3 / 43.8 / 37.1|65.7 / 36.8 / 28.8|63.6 / 31.5 / 24.1|55.2 / 27.7 / 18.6|48.5 / 20.4 / 11.6|41.1 / 16.4 / 8.6|21.5|18/18|
|Prismblade|75.1 / 41.1 / 25.3|63.9 / 32.6 / 18.0|59.0 / 29.8 / 14.8|52.4 / 25.5 / 10.3|46.6 / 20.3 / 6.7|40.2 / 16.4 / 3.9|13.2|18/18|
|Iris|72.2 / 44.5 / 26.9|64.9 / 38.5 / 20.9|64.0 / 37.7 / 18.7|57.4 / 31.0 / 11.9|53.5 / 26.5 / 8.4|45.8 / 20.8 / 5.3|15.4|18/18|
|Eternal Bloom|72.7 / 45.7 / 30.5|64.4 / 40.1 / 22.9|64.7 / 38.1 / 20.5|57.5 / 32.4 / 12.8|53.6 / 27.5 / 7.9|45.7 / 20.3 / 4.6|16.5|18/18|
|Thornwarden|71.7 / 43.2 / 23.3|65.3 / 36.9 / 18.9|63.3 / 37.4 / 16.9|57.3 / 29.5 / 11.1|53.3 / 25.5 / 8.9|45.8 / 21.3 / 5.9|14.2|18/18|
|Orion|76.4 / 49.5 / 30.6|65.7 / 40.2 / 21.1|61.7 / 34.1 / 15.6|54.2 / 28.7 / 10.9|50.0 / 22.7 / 6.9|43.3 / 18.7 / 5.0|15.0|18/18|
|Gravity Master|76.9 / 47.5 / 30.7|66.0 / 38.5 / 20.4|61.4 / 31.8 / 14.7|53.7 / 25.4 / 9.5|48.9 / 19.2 / 4.9|42.5 / 16.1 / 3.6|14.0|18/18|
|Astral Surge|75.8 / 51.6 / 30.5|65.3 / 41.9 / 21.9|62.1 / 36.4 / 16.5|54.8 / 32.1 / 12.3|51.1 / 26.3 / 9.0|44.1 / 21.3 / 6.3|16.1|18/18|

216/216 act results and 12/12 mean win rates in range. 6/6 heroes have different most acquired cards across builds.

### Top cards acquired through shops and rewards

- Timekeeper — delay (55593), mirror (32649), freeze (15941), riposte (15415)
- Endless Cycle — mirror (39116), rewind (27301), omen (22198), spark (22084)
- Crimson Weaver — sew (77936), thread (22802), knot (5701), spark (2693)
- Blood Reaper — drain (50449), sew (19488), knot (17746), pierce (11055)
- Iron Juggernaut — rage (53608), crush (23324), storm (17749), stance (14116)
- Armor Breaker — crush (64482), stance (42766), quake (14352), pierce (9302)
- Mirror Sentinel — reflect (74912), riposte (22230), spark (19337), omen (19235)
- Prismblade — prism (119813), reflect (12791), pierce (6474), omen (4315)
- Eternal Bloom — seed (80346), riposte (18423), thorn (9664), mend (6678)
- Thornwarden — thorn (61776), pierce (20222), spark (17019), omen (16324)
- Gravity Master — gravity (168327), collapse (25848), riposte (5949), ward (3135)
- Astral Surge — collapse (164228), gravity (22082), pierce (10371), omen (7434)

## Optional routes and other strategies

Each cell below reports final victory percentage. The smaller samples illustrate strategy differences and are outside the main acceptance test. In particular the adaptive policy did much better with Cassian than Iris. Hard Road was especially difficult for Seraph. These are priorities for human playtesting.

|Policy|Attempts|Standard|A1|A2|A3|A4|A5|
|---|---:|---:|---:|---:|---:|---:|---:|
|Take available Story Duels|9,360|32.4|24.5|21.5|16.5|12.2|9.4|
|Hard Road|9,360|17.4|14.0|8.7|7.1|5.2|3.3|
|Imperfect play|4,680|21.5|15.3|13.2|10.5|7.4|3.7|
|Adaptive play|3,240|43.5|37.6|31.1|28.9|21.9|21.7|

The imperfect policy varies decisions including routing and potion use. The adaptive policy uses three general strategies without the named deck priorities. Raw data is in tests/validation/trial122-*.ndjson.

```sh
node tests/balance-archetypes.cjs 130 34000000 sample 012345 competent trials
node tests/balance-archetypes.cjs 130 34000000 sample 012345 competent hard
node tests/balance-archetypes.cjs 65 35000000 sample 012345 imperfect
node tests/balance-adaptive.cjs 30 35000000
```
