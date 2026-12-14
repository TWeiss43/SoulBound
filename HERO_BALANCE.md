# SoulBound campaign simulation
Each cell shows cumulative Act I / II / III clear percentages from campaign start. The third value is the win rate. Each version ran 10,800 campaigns with seeds 20101–20250 for every build and difficulty. For reproduction run `node tests/balance-archetypes.cjs 150 20100 launch` against both the first balance pass (v06) index.html and the hero pass. The same seeds can diverge as decisions change.

The scripted player favors build cards for purchases, upgrades and rewards. It scores attacks, defense or synergy by style, seeks healing at low HP, uses potions by threshold, declines convergence and uses default ultimates. These results cannot predict human win rates.

|Difficulty|Goal|First pass|Hero pass|
|---|---|---|---|
| 0 | 70.0 / 45.0 / 30.0 | 71.8 / 52.2 / 32.1 | 73.1 / 55.8 / 36.3 |
| 1 | 65.0 / 40.0 / 25.0 | 66.7 / 44.9 / 23.9 | 66.4 / 47.0 / 25.4 |
| 2 | 60.0 / 35.0 / 20.0 | 63.7 / 39.1 / 20.4 | 61.4 / 38.7 / 17.5 |
| 3 | 55.0 / 30.0 / 15.0 | 58.6 / 34.5 / 14.5 | 56.3 / 30.9 / 10.9 |
| 4 | 50.0 / 25.0 / 10.0 | 51.1 / 26.9 / 7.9 | 49.1 / 25.8 / 7.0 |
| 5 | 45.0 / 20.0 / 5.0 | 47.4 / 23.7 / 6.1 | 44.9 / 21.2 / 5.2 |

## First pass

|Hero or build|Standard|A1|A2|A3|A4|A5|Mean win %|Within tolerance (acts)|
|---|---|---|---|---|---|---|---|---|
| Cassian | 63.7 / 55.0 / 38.7 | 59.0 / 48.0 / 29.7 | 57.7 / 46.7 / 31.0 | 53.3 / 42.0 / 27.0 | 50.0 / 37.0 / 17.3 | 46.7 / 33.7 / 15.0 | 26.4 | 9 /18 |
| Timekeeper | 80.0 / 67.3 / 39.3 | 74.0 / 58.0 / 25.3 | 64.0 / 50.7 / 22.0 | 63.3 / 45.3 / 20.7 | 62.7 / 46.0 / 11.3 | 57.3 / 40.7 / 10.0 | 21.4 | 6 /18 |
| Endless Cycle | 47.3 / 42.7 / 38.0 | 44.0 / 38.0 / 34.0 | 51.3 / 42.7 / 40.0 | 43.3 / 38.7 / 33.3 | 37.3 / 28.0 / 23.3 | 36.0 / 26.7 / 20.0 | 31.4 | 6 /18 |
| Lucien | 68.0 / 39.3 / 24.3 | 62.0 / 32.0 / 17.0 | 58.0 / 21.0 / 10.0 | 50.0 / 17.7 / 5.7 | 44.7 / 14.0 / 5.0 | 41.7 / 9.0 / 1.7 | 10.6 | 12 /18 |
| Crimson Weaver | 67.3 / 33.3 / 23.3 | 62.7 / 28.0 / 21.3 | 57.3 / 18.0 / 9.3 | 49.3 / 20.0 / 8.7 | 41.3 / 12.0 / 7.3 | 38.0 / 6.7 / 2.0 | 12.0 | 10 /18 |
| Blood Reaper | 68.7 / 45.3 / 25.3 | 61.3 / 36.0 / 12.7 | 58.7 / 24.0 / 10.7 | 50.7 / 15.3 / 2.7 | 48.0 / 16.0 / 2.7 | 45.3 / 11.3 / 1.3 | 9.2 | 11 /18 |
| Seraph | 84.0 / 46.7 / 13.0 | 79.0 / 39.3 / 8.3 | 75.7 / 31.7 / 6.7 | 73.0 / 30.7 / 2.0 | 65.7 / 23.0 / 1.3 | 61.7 / 19.0 / 1.0 | 5.4 | 7 /18 |
| Iron Juggernaut | 80.7 / 30.7 / 8.0 | 75.3 / 26.0 / 7.3 | 72.0 / 18.7 / 2.0 | 67.3 / 17.3 / 1.3 | 60.7 / 12.0 / 0.7 | 60.0 / 12.7 / 2.0 | 3.6 | 2 /18 |
| Armor Breaker | 87.3 / 62.7 / 18.0 | 82.7 / 52.7 / 9.3 | 79.3 / 44.7 / 11.3 | 78.7 / 44.0 / 2.7 | 70.7 / 34.0 / 2.0 | 63.3 / 25.3 / 0.0 | 7.2 | 2 /18 |
| Mira | 59.3 / 38.7 / 28.0 | 51.3 / 31.0 / 22.3 | 47.7 / 24.0 / 16.0 | 38.7 / 17.0 / 10.3 | 28.7 / 12.0 / 5.0 | 25.0 / 10.3 / 5.3 | 14.5 | 7 /18 |
| Mirror Sentinel | 50.7 / 38.0 / 35.3 | 44.0 / 30.0 / 28.0 | 41.3 / 27.3 / 22.0 | 32.0 / 18.0 / 14.0 | 21.3 / 11.3 / 7.3 | 22.7 / 10.7 / 8.7 | 19.2 | 8 /18 |
| Prismblade | 68.0 / 39.3 / 20.7 | 58.7 / 32.0 / 16.7 | 54.0 / 20.7 / 10.0 | 45.3 / 16.0 / 6.7 | 36.0 / 12.7 / 2.7 | 27.3 / 10.0 / 2.0 | 9.8 | 7 /18 |
| Iris | 78.0 / 72.7 / 41.0 | 74.3 / 66.0 / 30.3 | 73.3 / 62.7 / 28.0 | 71.3 / 59.3 / 20.7 | 62.7 / 46.0 / 10.0 | 60.7 / 45.3 / 6.3 | 22.7 | 6 /18 |
| Eternal Bloom | 80.7 / 79.3 / 58.0 | 77.3 / 75.3 / 46.7 | 78.0 / 76.0 / 43.3 | 75.3 / 74.0 / 34.7 | 60.0 / 51.3 / 14.7 | 58.7 / 52.0 / 9.3 | 34.4 | 2 /18 |
| Thornwarden | 75.3 / 66.0 / 24.0 | 71.3 / 56.7 / 14.0 | 68.7 / 49.3 / 12.7 | 67.3 / 44.7 / 6.7 | 65.3 / 40.7 / 5.3 | 62.7 / 38.7 / 3.3 | 11.0 | 6 /18 |
| Orion | 77.7 / 60.7 / 47.3 | 74.7 / 53.0 / 36.0 | 70.0 / 48.7 / 31.0 | 65.0 / 40.3 / 21.3 | 54.7 / 29.3 / 9.0 | 49.0 / 25.0 / 7.0 | 25.3 | 8 /18 |
| Gravity Master | 79.3 / 76.0 / 68.7 | 76.7 / 70.7 / 52.7 | 75.3 / 67.3 / 48.7 | 73.3 / 60.7 / 36.7 | 62.0 / 48.7 / 16.0 | 61.3 / 42.0 / 11.3 | 39.0 | 2 /18 |
| Astral Surge | 76.0 / 45.3 / 26.0 | 72.7 / 35.3 / 19.3 | 64.7 / 30.0 / 13.3 | 56.7 / 20.0 / 6.0 | 47.3 / 10.0 / 2.0 | 36.7 / 8.0 / 2.7 | 11.6 | 13 /18 |

Build results within tolerance 75 of 216. Hero rows average both builds equally.

## Hero pass

|Hero or build|Standard|A1|A2|A3|A4|A5|Mean win %|Within tolerance (acts)|
|---|---|---|---|---|---|---|---|---|
| Cassian | 66.7 / 53.0 / 32.0 | 56.0 / 43.7 / 24.0 | 54.3 / 36.3 / 19.7 | 51.3 / 31.0 / 14.7 | 52.3 / 32.7 / 12.0 | 49.7 / 30.7 / 11.7 | 19.0 | 16 /18 |
| Timekeeper | 76.7 / 57.3 / 24.7 | 65.3 / 49.3 / 21.3 | 62.7 / 39.3 / 16.0 | 62.7 / 42.0 / 14.0 | 64.7 / 39.3 / 9.3 | 62.0 / 40.0 / 13.3 | 16.4 | 10 /18 |
| Endless Cycle | 56.7 / 48.7 / 39.3 | 46.7 / 38.0 / 26.7 | 46.0 / 33.3 / 23.3 | 40.0 / 20.0 / 15.3 | 40.0 / 26.0 / 14.7 | 37.3 / 21.3 / 10.0 | 21.6 | 11 /18 |
| Lucien | 75.0 / 50.3 / 36.3 | 72.3 / 45.0 / 30.7 | 65.7 / 39.0 / 20.7 | 61.0 / 30.0 / 13.3 | 54.0 / 25.3 / 9.3 | 51.7 / 16.7 / 6.7 | 19.5 | 18 /18 |
| Crimson Weaver | 77.3 / 44.7 / 36.0 | 73.3 / 41.3 / 34.0 | 64.7 / 30.7 / 21.3 | 60.7 / 28.0 / 16.7 | 49.3 / 23.3 / 10.7 | 44.0 / 14.0 / 8.0 | 21.1 | 16 /18 |
| Blood Reaper | 72.7 / 56.0 / 36.7 | 71.3 / 48.7 / 27.3 | 66.7 / 47.3 / 20.0 | 61.3 / 32.0 / 10.0 | 58.7 / 27.3 / 8.0 | 59.3 / 19.3 / 5.3 | 17.9 | 13 /18 |
| Seraph | 73.7 / 51.0 / 26.0 | 69.3 / 47.3 / 19.0 | 61.7 / 37.7 / 10.0 | 58.0 / 30.0 / 9.3 | 49.3 / 23.7 / 3.0 | 43.0 / 20.7 / 3.7 | 11.8 | 17 /18 |
| Iron Juggernaut | 66.0 / 43.3 / 22.7 | 64.7 / 43.3 / 20.0 | 54.7 / 36.7 / 9.3 | 52.7 / 26.7 / 11.3 | 48.0 / 24.0 / 2.7 | 42.0 / 16.0 / 3.3 | 11.6 | 17 /18 |
| Armor Breaker | 81.3 / 58.7 / 29.3 | 74.0 / 51.3 / 18.0 | 68.7 / 38.7 / 10.7 | 63.3 / 33.3 / 7.3 | 50.7 / 23.3 / 3.3 | 44.0 / 25.3 / 4.0 | 12.1 | 11 /18 |
| Mira | 70.0 / 51.0 / 37.3 | 65.3 / 40.7 / 26.7 | 55.0 / 26.3 / 17.0 | 52.3 / 21.7 / 10.3 | 44.0 / 22.0 / 9.7 | 36.0 / 13.0 / 5.7 | 17.8 | 15 /18 |
| Mirror Sentinel | 62.0 / 48.0 / 42.7 | 58.7 / 36.7 / 32.0 | 47.3 / 23.3 / 19.3 | 44.0 / 20.0 / 12.7 | 34.0 / 17.3 / 13.3 | 32.7 / 10.7 / 8.0 | 21.3 | 10 /18 |
| Prismblade | 78.0 / 54.0 / 32.0 | 72.0 / 44.7 / 21.3 | 62.7 / 29.3 / 14.7 | 60.7 / 23.3 / 8.0 | 54.0 / 26.7 / 6.0 | 39.3 / 15.3 / 3.3 | 14.2 | 17 /18 |
| Iris | 72.0 / 63.3 / 36.7 | 63.7 / 54.0 / 22.0 | 64.7 / 51.0 / 20.3 | 56.3 / 40.3 / 9.0 | 45.0 / 26.7 / 4.7 | 46.7 / 27.3 / 2.0 | 15.8 | 14 /18 |
| Eternal Bloom | 70.7 / 68.7 / 42.0 | 62.7 / 59.3 / 26.0 | 64.7 / 59.3 / 29.3 | 58.7 / 52.0 / 13.3 | 40.7 / 28.7 / 4.0 | 39.3 / 28.7 / 1.3 | 19.3 | 10 /18 |
| Thornwarden | 73.3 / 58.0 / 31.3 | 64.7 / 48.7 / 18.0 | 64.7 / 42.7 / 11.3 | 54.0 / 28.7 / 4.7 | 49.3 / 24.7 / 5.3 | 54.0 / 26.0 / 2.7 | 12.2 | 13 /18 |
| Orion | 81.0 / 66.0 / 49.7 | 71.7 / 51.3 / 30.3 | 67.3 / 41.7 / 17.3 | 59.0 / 32.7 / 8.7 | 50.0 / 24.3 / 3.3 | 42.7 / 19.0 / 1.7 | 18.5 | 14 /18 |
| Gravity Master | 82.0 / 72.0 / 56.7 | 69.3 / 57.3 / 33.3 | 64.7 / 46.7 / 19.3 | 58.7 / 38.7 / 8.7 | 52.7 / 30.0 / 3.3 | 46.7 / 18.7 / 1.3 | 20.4 | 11 /18 |
| Astral Surge | 80.0 / 60.0 / 42.7 | 74.0 / 45.3 / 27.3 | 70.0 / 36.7 / 15.3 | 59.3 / 26.7 / 8.7 | 47.3 / 18.7 / 3.3 | 38.7 / 19.3 / 2.0 | 16.6 | 13 /18 |

Build results within tolerance 152 of 216. Hero rows average both builds equally.

## Most acquired cards per hero pass build

Counts include shops and rewards across 900 runs per build.

- Timekeeper delay (5447), mirror (2701), freeze (2017)
- Endless Cycle mirror (2855), delay (2045), omen (1706)
- Crimson Weaver sew (7595), thread (2110), knot (554)
- Blood Reaper drain (5271), sew (2103), knot (1872)
- Iron Juggernaut rage (4171), crush (1918), storm (1326)
- Armor Breaker crush (5233), stance (3422), quake (1172)
- Mirror Sentinel prism (5487), omen (1489), riposte (1483)
- Prismblade prism (10564), reflect (984), pierce (611)
- Eternal Bloom seed (10056), riposte (2166), mend (801)
- Thornwarden thorn (6471), pierce (2204), spark (1786)
- Gravity Master gravity (11955), collapse (1957), riposte (419)
- Astral Surge collapse (10263), gravity (1496), pierce (752)

## Other decision styles

The baseline and adaptive scripts each ran 30 seeds (9401–9430) per hero, style and difficulty. These diagnostics use three general styles per hero without the launch build restrictions. Each win rate pools 540 runs.

|Script|Standard|A1|A2|A3|A4|A5|
|---|---|---|---|---|---|---|
| balance-baseline | 37.6% | 31.1% | 23.9% | 17.6% | 14.6% | 9.6% |
| balance-adaptive | 56.1% | 45.0% | 40.2% | 30.9% | 21.7% | 19.4% |

## Interpretation

The hero pass changes starting health, Borrowed Second, Silver Mirror, Ancient Bloom's awakening threshold, Gravity Nexus weakening and the two evolution bonuses for each hero. Enemy scaling and maps are unchanged from v06. The original pass is preserved in SoulBound-balanced.zip.

The goal is ±8 points per act, with at least 1% final wins on A5. Orion was retuned after reviewing this sample. A separate A5 check on seeds 41001–42000 found 10/1000 Gravity Master wins and 16/1000 Astral Surge wins. The floor remains uncertain. Standard Act II clears are high. Both Mira policies favor Prism Lance, so deck identity still needs review. Adaptive play is substantially stronger than the launch policy. Human playtests are pending.
