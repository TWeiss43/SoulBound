# SoulBound 1.24 balance

Each Trial draws one of three bosses. A saved roll selects one of 27 equally likely lineups. All nine have two phases, and all use the existing Trial scaling, omen effects and full heal. Compared to 1.23, Cassian, Seraph and Mira lost one starting HP and Orion lost two. Cassian and Orion start their defensive evolutions with one less block. Mira and Orion start their offensive evolutions with one and three less block respectively. The Echo threshold stays at nine.

## Main benchmark

136,800 simulated attempts cover two named builds per hero, six difficulties and the randomized bosses. Act I, II and III in the checker correspond to the three Trials. The [targets](BALANCE_TARGETS.md) weight builds and difficulties equally. These estimates use fresh seeds for each retuned hero. Hero rows from earlier batches are retained only for unchanged heroes.

The policy chooses cards and plays according to build priorities, current threat, available energy and recovery needs. It uses the original ultimates, minimum eligible mastery, a fixed evolution and crown per style, and no optional duels, elite powers or Convergence. Individual boss matchups and alternate ultimates are outside these acceptance criteria. Human playtesting is still needed.

Reproduce each hero with `node tests/balance-archetypes.cjs COUNT OFFSET sample HERO`. Use the row's count, the first seed ID minus one and the zero-based hero index in table order. Run `node tests/check-balance.cjs tests/validation/sovereigns124.ndjson` for the combined report.

## Launch builds

Each cell gives cumulative Act I / II / III clear percentages. Each build and difficulty has equal weight. Bold cells miss at least one threshold.

|Hero|Runs per build and difficulty|Seed IDs|
|---|---|---|
|Cassian|2200|55000001–55002200|
|Lucien|1500|54000001–54001500|
|Seraph|1900|55000001–55001900|
|Mira|2400|56000001–56002400|
|Iris|1500|54000001–54001500|
|Orion|1900|56000001–56001900|

|Hero or build|Standard|A1|A2|A3|A4|A5|Mean win %|Acts in range|
|---|---|---|---|---|---|---|---|---|
|All|70.2 / 45.9 / 29.2|67.0 / 40.8 / 24.0|60.8 / 35.7 / 18.7|55.7 / 30.8 / 15.0|51.7 / 26.7 / 11.3|45.6 / 21.7 / 7.7|17.6|18/18|
|Cassian|65.2 / 42.3 / 27.6|63.0 / 39.6 / 24.3|58.6 / 35.1 / 20.4|54.7 / 33.5 / 19.0|51.8 / 30.4 / 15.0|47.0 / 26.2 / 11.7|19.7|18/18|
|Timekeeper|64.8 / 43.3 / 25.6|63.5 / 40.7 / 22.0|58.6 / 36.2 / 18.9|54.9 / 35.0 / 16.9|51.9 / 33.0 / 13.5|46.7 / 27.7 / 10.8|17.9|18/18|
|Endless Cycle|65.6 / 41.2 / 29.5|62.5 / 38.5 / 26.6|58.6 / 33.9 / 21.9|54.4 / 32.0 / 21.2|51.7 / 27.8 / 16.5|47.4 / 24.6 / 12.5|21.4|18/18|
|Lucien|69.7 / 46.3 / 33.4|67.5 / 42.0 / 28.4|61.4 / 35.0 / 22.5|58.1 / 31.4 / 18.2|53.0 / 26.2 / 13.7|47.9 / 22.4 / 10.6|21.1|18/18|
|Crimson Weaver|71.7 / 43.9 / 34.7|70.1 / 39.6 / 29.1|64.7 / 33.7 / 23.1|61.1 / 30.4 / 18.5|56.1 / 24.9 / 13.9|50.7 / 21.3 / 10.9|21.7|18/18|
|Blood Reaper|67.7 / 48.7 / 32.2|64.9 / 44.3 / 27.8|58.1 / 36.2 / 21.8|55.0 / 32.4 / 18.0|49.9 / 27.5 / 13.4|45.0 / 23.5 / 10.3|20.6|18/18|
|Seraph|69.7 / 45.7 / 25.7|67.4 / 41.9 / 21.9|61.3 / 36.8 / 16.6|57.1 / 32.2 / 14.0|53.8 / 28.5 / 10.8|48.2 / 24.4 / 7.2|16.0|18/18|
|Iron Juggernaut|65.1 / 42.4 / 24.9|62.5 / 38.7 / 20.1|56.9 / 34.2 / 15.7|53.3 / 29.8 / 13.7|50.1 / 26.6 / 11.3|44.8 / 22.0 / 6.7|15.4|18/18|
|Armor Breaker|74.4 / 48.9 / 26.4|72.3 / 45.1 / 23.7|65.7 / 39.4 / 17.4|61.0 / 34.5 / 14.3|57.4 / 30.3 / 10.4|51.6 / 26.8 / 7.8|16.7|18/18|
|Mira|72.9 / 44.5 / 32.0|69.0 / 38.8 / 26.3|61.9 / 32.4 / 19.7|54.6 / 27.0 / 15.3|50.7 / 23.8 / 12.1|43.6 / 18.1 / 7.2|18.8|18/18|
|Mirror Sentinel|73.4 / 45.6 / 37.9|69.9 / 40.1 / 31.4|62.5 / 34.2 / 24.6|55.0 / 27.6 / 18.9|51.5 / 24.2 / 15.2|45.4 / 18.4 / 9.3|22.9|18/18|
|Prismblade|72.5 / 43.5 / 26.0|68.1 / 37.5 / 21.3|61.2 / 30.5 / 14.8|54.3 / 26.5 / 11.8|49.8 / 23.4 / 9.0|41.8 / 17.8 / 5.2|14.7|18/18|
|Iris|70.8 / 47.5 / 27.9|67.7 / 40.6 / 20.7|62.8 / 39.8 / 17.7|56.2 / 31.8 / 12.0|53.2 / 28.3 / 8.4|46.5 / 22.8 / 5.4|15.4|18/18|
|Eternal Bloom|70.5 / 48.5 / 31.7|68.1 / 40.9 / 22.5|62.7 / 39.3 / 20.9|57.4 / 32.5 / 12.8|54.6 / 29.5 / 10.0|46.3 / 22.9 / 6.1|17.3|18/18|
|Thornwarden|71.2 / 46.5 / 24.2|67.3 / 40.3 / 18.9|62.9 / 40.3 / 14.5|55.1 / 31.1 / 11.3|51.9 / 27.1 / 6.9|46.8 / 22.7 / 4.7|13.4|18/18|
|Orion|72.7 / 49.3 / 28.6|67.6 / 42.1 / 22.4|59.1 / 35.1 / 15.6|53.2 / 28.6 / 11.5|47.8 / 23.0 / 7.6|40.6 / 16.6 / 3.8|14.9|18/18|
|Gravity Master|74.0 / 49.4 / 29.9|68.8 / 41.4 / 22.7|59.8 / 33.4 / 15.1|53.9 / 26.7 / 11.1|47.9 / 20.7 / 7.2|41.4 / 15.3 / 2.9|14.8|18/18|
|Astral Surge|71.3 / 49.2 / 27.2|66.4 / 42.8 / 22.2|58.3 / 36.7 / 16.2|52.6 / 30.4 / 11.9|47.7 / 25.3 / 8.0|39.9 / 17.9 / 4.7|15.0|18/18|

216/216 act results and 12/12 mean win rates in range. 6/6 heroes have different most acquired cards across builds.

### Top cards acquired through shops and rewards

- Timekeeper — delay (69352), mirror (40810), freeze (20211), riposte (18919)
- Endless Cycle — mirror (47172), rewind (32776), spark (27202), omen (26562)
- Crimson Weaver — sew (82805), thread (23134), knot (5755), spark (2837)
- Blood Reaper — drain (51263), sew (20402), knot (18384), pierce (11406)
- Iron Juggernaut — rage (55734), crush (25003), storm (19185), stance (15286)
- Armor Breaker — crush (70069), stance (45742), quake (15815), pierce (9981)
- Mirror Sentinel — reflect (100581), riposte (31530), spark (26093), omen (25930)
- Prismblade — prism (164450), reflect (17765), pierce (8779), omen (5981)
- Eternal Bloom — seed (80953), riposte (18167), thorn (9570), mend (6910)
- Thornwarden — thorn (62264), pierce (19639), omen (17005), spark (16415)
- Gravity Master — gravity (132291), collapse (20726), riposte (4861), ward (2487)
- Astral Surge — collapse (125551), gravity (17256), pierce (8021), omen (5453)

## Additional checks

These smaller diagnostic samples use seed offset 58000000. The percentages show final victories. Adaptive play yielded different results by hero, with 61.9% wins across difficulties on Cassian and 15.0% on Iris. These strategies fall outside the two named builds per hero.

|Strategy|Attempts|Standard|A1|A2|A3|A4|A5|
|---|---:|---:|---:|---:|---:|---:|---:|
|Imperfect|4,320|24.6|17.2|13.8|10.7|6.0|4.3|
|Adaptive|3,240|47.2|44.6|36.3|34.4|28.3|23.7|

Run `node tests/bosses.cjs` to exercise all 27 boss lineups. Run `node tests/achievements.cjs` for an independent Standard playthrough check with a new profile. The latter prioritizes unseen cards until discovering 100 cards, then follows normal build priorities. All 30 goals unlocked across 48 campaigns. This is an attainability test. The number of runs will vary for players.
