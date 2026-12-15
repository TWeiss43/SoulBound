# SoulBound 1.17 balance report

All runs used the expanded card pool and both artifact set tiers. There are 12 regular, five legendary and three mythical cards per hero, plus 18 shared cards. The fourth reward and sixth shop card feature the new regular techniques. Twin Hammers is a starter for Seraph. Existing saves retain their cards. Astral Dominion and Ancient Grove respect the Echo and HP caps. Set bonuses use the current run’s inventory and do not trigger again on resume.

## Method

The prior launch policy now counts the actual number of hits on every attack and uses Twin Hammers in Seraph’s Iron Juggernaut priority list. Each simulation starts a new run with fresh storage. Every pair of builds for the same hero uses matched seeds, minimum eligible mastery and default ultimates. The policy skips Convergence, uses thresholds for potions and prioritizes each build’s preferred cards. It does not model all possible synergies or human play.

Mixing every technique into the original reward slots made core cards harder to find. Dedicated choices restored access to the originals. A 600-run calibration per build and difficulty passed 209 of 216 act checks. Extra copies of Twin Hammers stacked too effectively with strength. It is now starter-only in regular shop and battle offers. Cassian gained two starting HP. The first larger run passed 214 of 216. Timekeeper needed more Act II defense and Eternal Bloom was too strong in Act II. Cassian’s defensive evolution now starts with five block and Iris’s offensive evolution adds one damage to the ultimate.

The final 156,000 campaigns combine per-hero batches. Unchanged heroes retain their original results. Only the modified heroes were simulated again with fresh seeds, including a second adjustment for Cassian. Results are estimates after tuning, not independent player statistics. The acceptance limits are in BALANCE_TARGETS.md.

Run `node tests/check-balance.cjs tests/validation/roster20.ndjson` to check the final results. Reproduce each batch with `node tests/balance-archetypes.cjs COUNT OFFSET sample HERO_IDS` using the table below. OFFSET is the first seed ID minus one.

## Launch builds

Each cell gives cumulative Act I / II / III clear percentages. Each build and difficulty has equal weight. Bold cells miss at least one threshold.

|Hero|Runs per build and difficulty|Seed IDs|
|---|---|---|
|Cassian|3000|8300001–8303000|
|Lucien|2000|8100001–8102000|
|Seraph|2000|8100001–8102000|
|Mira|2000|8100001–8102000|
|Iris|2000|8200001–8202000|
|Orion|2000|8100001–8102000|

|Hero or build|Standard|A1|A2|A3|A4|A5|Mean win %|Acts in range|
|---|---|---|---|---|---|---|---|---|
|All|68.6 / 45.2 / 31.2|64.2 / 40.3 / 25.4|58.8 / 34.1 / 19.8|54.6 / 30.9 / 15.8|47.9 / 24.4 / 11.4|44.8 / 22.0 / 8.5|18.7|18/18|
|Cassian|65.5 / 42.0 / 27.3|62.3 / 39.1 / 23.7|59.0 / 34.5 / 19.2|55.4 / 32.9 / 17.3|52.0 / 29.7 / 14.5|48.0 / 25.5 / 11.1|18.8|18/18|
|Timekeeper|66.9 / 38.6 / 25.1|62.6 / 35.1 / 21.6|59.9 / 31.1 / 17.9|55.4 / 28.7 / 15.6|53.9 / 28.3 / 13.4|49.9 / 23.7 / 10.6|17.4|18/18|
|Endless Cycle|64.0 / 45.4 / 29.4|62.0 / 43.1 / 25.8|58.1 / 37.9 / 20.5|55.4 / 37.1 / 18.9|50.1 / 31.2 / 15.6|46.1 / 27.2 / 11.6|20.3|18/18|
|Lucien|68.4 / 41.9 / 30.4|63.6 / 36.9 / 24.6|58.9 / 32.4 / 20.4|55.4 / 28.8 / 16.3|48.6 / 23.1 / 11.9|45.3 / 20.8 / 9.3|18.8|18/18|
|Crimson Weaver|69.0 / 41.1 / 34.1|64.2 / 35.9 / 28.5|58.5 / 31.6 / 23.2|54.4 / 27.8 / 18.6|48.0 / 22.3 / 13.7|44.0 / 19.8 / 11.0|21.5|18/18|
|Blood Reaper|67.8 / 42.5 / 26.9|63.0 / 37.9 / 20.7|59.3 / 33.1 / 17.5|56.4 / 29.9 / 14.1|49.3 / 24.0 / 10.0|46.6 / 21.8 / 7.6|16.1|18/18|
|Seraph|67.2 / 46.2 / 27.1|63.1 / 40.8 / 22.2|59.5 / 36.4 / 18.0|56.9 / 34.6 / 14.5|50.1 / 27.3 / 10.2|46.8 / 25.4 / 8.1|16.7|18/18|
|Iron Juggernaut|65.2 / 44.4 / 25.8|61.8 / 39.4 / 21.7|58.1 / 34.5 / 17.8|55.6 / 33.5 / 14.1|48.6 / 26.3 / 10.3|46.0 / 24.8 / 8.8|16.4|18/18|
|Armor Breaker|69.2 / 48.1 / 28.5|64.5 / 42.2 / 22.7|60.9 / 38.3 / 18.1|58.1 / 35.8 / 14.8|51.5 / 28.4 / 10.1|47.6 / 26.1 / 7.4|16.9|18/18|
|Mira|72.3 / 43.8 / 36.7|67.1 / 38.8 / 30.4|58.9 / 30.2 / 21.8|53.6 / 26.4 / 17.8|45.0 / 19.9 / 12.2|41.8 / 17.4 / 8.1|21.2|18/18|
|Mirror Sentinel|70.2 / 42.2 / 37.0|65.2 / 36.4 / 31.7|56.5 / 27.6 / 21.3|51.5 / 25.4 / 18.8|43.1 / 17.8 / 11.8|40.6 / 16.2 / 8.9|21.6|18/18|
|Prismblade|74.5 / 45.5 / 36.4|69.0 / 41.3 / 29.1|61.3 / 32.8 / 22.2|55.8 / 27.4 / 16.9|46.9 / 22.1 / 12.6|43.0 / 18.8 / 7.3|20.7|18/18|
|Iris|64.9 / 47.8 / 33.8|61.5 / 43.8 / 27.7|56.4 / 37.9 / 22.9|53.0 / 33.9 / 17.3|45.9 / 26.8 / 12.4|44.2 / 24.1 / 9.0|20.5|18/18|
|Eternal Bloom|65.6 / 50.0 / 36.9|62.5 / 45.5 / 30.0|57.3 / 38.9 / 24.9|52.9 / 34.4 / 18.1|44.4 / 25.3 / 12.3|42.6 / 23.0 / 9.0|21.9|18/18|
|Thornwarden|64.1 / 45.5 / 30.8|60.4 / 42.1 / 25.4|55.5 / 36.9 / 20.8|53.2 / 33.4 / 16.6|47.3 / 28.2 / 12.5|45.8 / 25.1 / 9.1|19.2|18/18|
|Orion|73.1 / 49.7 / 31.6|67.7 / 42.4 / 23.5|60.2 / 33.5 / 16.4|53.5 / 28.8 / 11.6|45.6 / 19.8 / 7.1|43.0 / 18.8 / 5.3|15.9|18/18|
|Gravity Master|73.7 / 49.5 / 31.6|69.3 / 41.3 / 22.6|62.9 / 31.8 / 14.1|56.1 / 27.4 / 9.8|47.9 / 17.8 / 5.6|44.8 / 16.6 / 3.1|14.5|18/18|
|Astral Surge|72.5 / 49.9 / 31.5|66.0 / 43.5 / 24.6|57.5 / 35.1 / 18.8|50.8 / 30.2 / 13.4|43.3 / 21.8 / 8.6|41.1 / 20.9 / 7.4|17.4|18/18|

216/216 act results and 12/12 mean win rates in range. 6/6 heroes have different most acquired cards across builds.

### Top cards acquired through shops and rewards

- Timekeeper — delay (95810), mirror (56503), freeze (28849), riposte (26373)
- Endless Cycle — mirror (67173), rewind (47897), omen (38068), spark (38059)
- Crimson Weaver — sew (99412), thread (28257), knot (6770), spark (3452)
- Blood Reaper — drain (62548), sew (25313), knot (22552), pierce (14103)
- Iron Juggernaut — rage (56362), crush (25599), storm (18688), stance (15334)
- Armor Breaker — crush (65666), stance (43468), quake (15156), pierce (9810)
- Mirror Sentinel — reflect (79225), riposte (23508), omen (19963), spark (19778)
- Prismblade — prism (135111), reflect (15851), pierce (7536), omen (5089)
- Eternal Bloom — seed (109639), riposte (25880), thorn (14292), mend (9879)
- Thornwarden — thorn (84667), pierce (26356), spark (22126), omen (21882)
- Gravity Master — gravity (137726), collapse (21752), riposte (5170), ward (2533)
- Astral Surge — collapse (128601), gravity (18857), pierce (8580), spark (5991)

## Additional diagnostics

The imperfect policy covers 150 runs per build and difficulty, with more variable rewards, routes, potion use and combat decisions. The adaptive sample covers 60 runs per hero, style and difficulty in tests/validation/roster20-adaptive.ndjson. Neither diagnostic determines acceptance.

## Imperfect play

Each cell gives cumulative Act I / II / III clear percentages. Each build and difficulty has equal weight. Bold cells miss at least one threshold.

|Hero|Runs per build and difficulty|Seed IDs|
|---|---|---|
|Cassian|150|8400001–8400150|
|Lucien|150|8400001–8400150|
|Seraph|150|8400001–8400150|
|Mira|150|8400001–8400150|
|Iris|150|8400001–8400150|
|Orion|150|8400001–8400150|

|Hero or build|Standard|A1|A2|A3|A4|A5|Mean win %|Acts in range|
|---|---|---|---|---|---|---|---|---|
|All|68.2 / 43.8 / 30.9|63.1 / 38.4 / 23.2|57.9 / 35.8 / 20.1|54.2 / 29.4 / 13.6|50.3 / 23.9 / 10.4|46.1 / 21.3 / 8.4|17.8|18/18|
|Cassian|72.7 / 44.0 / 30.0|64.7 / 43.0 / 28.0|61.7 / 41.3 / 27.7|58.0 / 34.3 / 17.7|**59.7 / 30.3 / 15.7**|48.3 / 25.7 / 13.0|22.0|17/18|
|Timekeeper|74.0 / 40.0 / 27.3|63.3 / 38.0 / 28.0|66.0 / 42.0 / 28.0|55.3 / 29.3 / 18.0|**62.7 / 33.3 / 16.0**|**53.3 / 30.7 / 17.3**|22.4|13/18|
|Endless Cycle|71.3 / 48.0 / 32.7|66.0 / 48.0 / 28.0|57.3 / 40.7 / 27.3|**60.7 / 39.3 / 17.3**|56.7 / 27.3 / 15.3|43.3 / 20.7 / 8.7|21.6|17/18|
|Lucien|64.7 / 44.3 / 33.3|62.0 / 39.7 / 24.7|56.3 / 29.3 / 18.0|51.3 / 28.7 / 16.7|45.3 / 24.0 / 14.0|40.0 / 20.7 / 10.7|19.6|18/18|
|Crimson Weaver|**59.3 / 38.7 / 28.0**|58.7 / 32.0 / 24.7|**54.7 / 24.7 / 16.7**|50.0 / 24.0 / 14.0|42.0 / 20.0 / 10.0|**34.0 / 12.7 / 6.0**|16.6|15/18|
|Blood Reaper|**70.0 / 50.0 / 38.7**|65.3 / 47.3 / 24.7|58.0 / 34.0 / 19.3|52.7 / 33.3 / 19.3|48.7 / 28.0 / 18.0|**46.0 / 28.7 / 15.3**|22.6|15/18|
|Seraph|66.7 / 44.0 / 28.0|58.3 / 36.3 / 18.0|55.7 / 34.3 / 13.3|52.0 / 27.7 / 13.0|45.3 / 18.3 / 4.7|46.0 / 21.3 / 6.7|13.9|18/18|
|Iron Juggernaut|68.7 / 46.7 / 32.0|63.3 / 36.7 / 18.7|58.7 / 38.0 / 14.7|54.7 / 30.0 / 17.3|48.7 / 20.0 / 6.0|**50.0 / 28.7 / 10.7**|16.6|17/18|
|Armor Breaker|64.7 / 41.3 / 24.0|**53.3 / 36.0 / 17.3**|52.7 / 30.7 / 12.0|49.3 / 25.3 / 8.7|**42.0 / 16.7 / 3.3**|42.0 / 14.0 / 2.7|11.3|16/18|
|Mira|69.3 / 39.7 / 31.7|**64.0 / 30.3 / 20.3**|58.0 / 31.3 / 18.0|56.3 / 23.0 / 7.3|**48.0 / 16.3 / 10.3**|47.0 / 15.3 / 8.7|16.1|16/18|
|Mirror Sentinel|70.0 / 37.3 / 30.7|**62.7 / 30.0 / 23.3**|60.7 / 33.3 / 20.0|60.7 / 22.7 / 10.0|**49.3 / 14.7 / 10.7**|48.7 / 16.0 / 10.0|17.4|16/18|
|Prismblade|68.7 / 42.0 / 32.7|**65.3 / 30.7 / 17.3**|55.3 / 29.3 / 16.0|**52.0 / 23.3 / 4.7**|46.7 / 18.0 / 10.0|45.3 / 14.7 / 7.3|14.7|16/18|
|Iris|67.7 / 50.0 / 35.0|64.0 / 47.3 / 29.7|**61.3 / 47.7 / 29.0**|55.0 / 34.3 / 17.0|58.0 / 33.0 / 12.0|51.3 / 27.3 / 8.3|21.8|16/18|
|Eternal Bloom|64.7 / 48.7 / 36.7|**59.3 / 47.3 / 35.3**|**54.7 / 43.3 / 28.7**|**41.3 / 28.0 / 16.0**|50.0 / 27.3 / 14.0|40.7 / 20.7 / 8.0|23.1|14/18|
|Thornwarden|70.7 / 51.3 / 33.3|68.7 / 47.3 / 24.0|**68.0 / 52.0 / 29.3**|**68.7 / 40.7 / 18.0**|**66.0 / 38.7 / 10.0**|**62.0 / 34.0 / 8.7**|20.6|10/18|
|Orion|68.3 / 41.0 / 27.3|65.3 / 33.7 / 18.7|54.3 / 31.0 / 14.7|52.7 / 28.3 / 10.0|45.7 / 21.7 / 5.7|43.7 / 17.7 / 3.0|13.2|18/18|
|Gravity Master|72.7 / 46.0 / 32.7|70.0 / 38.0 / 22.0|61.3 / 36.0 / 17.3|60.0 / 35.3 / 12.7|50.7 / 28.7 / 8.0|49.3 / 19.3 / 3.3|16.0|18/18|
|Astral Surge|**64.0 / 36.0 / 22.0**|**60.7 / 29.3 / 15.3**|**47.3 / 26.0 / 12.0**|**45.3 / 21.3 / 7.3**|**40.7 / 14.7 / 3.3**|38.0 / 16.0 / 2.7|10.4|9/18|

176/216 act results and 12/12 mean win rates in range. 6/6 heroes have different most acquired cards across builds.

### Top cards acquired through shops and rewards

- Timekeeper — delay (4653), mirror (2869), freeze (2026), riposte (1178)
- Endless Cycle — mirror (3609), spark (1978), rewind (1925), omen (1902)
- Crimson Weaver — sew (5814), thread (2774), knot (373), drain (265)
- Blood Reaper — drain (3213), sew (3187), knot (2096), pierce (915)
- Iron Juggernaut — rage (3699), crush (2355), stance (1180), omen (1021)
- Armor Breaker — crush (3942), stance (2236), quake (1789), pierce (771)
- Mirror Sentinel — reflect (4855), prism (3806), riposte (1498), omen (923)
- Prismblade — prism (9745), reflect (939), pierce (633), omen (389)
- Eternal Bloom — seed (6958), riposte (1587), mend (1279), spark (1010)
- Thornwarden — thorn (9310), pierce (1538), omen (1282), spark (1268)
- Gravity Master — gravity (8009), collapse (3904), riposte (823), spark (340)
- Astral Surge — collapse (8517), gravity (1466), pierce (601), omen (360)
