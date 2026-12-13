# Soulbound campaign balance targets

Cumulative clear rates, measured from the start of a new campaign, in percentage points:

| Difficulty | Act I | Act II | Act III |
|---|---:|---:|---:|
| Standard | 70% | 45% | 30% |
| Ascension 1 | 65% | 40% | 25% |
| Ascension 2 | 60% | 35% | 20% |
| Ascension 3 | 55% | 30% | 15% |
| Ascension 4 | 50% | 25% | 10% |
| Ascension 5 | 45% | 20% | 5% |

These are approximate design targets, not guaranteed player outcomes. Measure each hero separately and aggregate with equal weighting. Calibrate with reproducible automated campaign simulations, then validate with human playtesting. Preserve randomized 13-floor acts and exactly three merchant nodes per act. Tune encounter strength and resource economy rather than forcing losses or wins. Current targets are not yet achieved or verified.


## Multi-style acceptance criteria
- At least three distinct viable deck archetypes per hero (18 total), tested independently at all six difficulties.
- Test aggressive, defensive, synergy-focused, adaptive and imperfect decision policies; vary card rewards, upgrades, routes and potion use. Do not tune exclusively to a greedy or optimal policy.
- Report per-hero and per-archetype cumulative act clears, sample sizes and policy assumptions. Aim for existing targets within five percentage points for each viable archetype under competent play; novice results are diagnostic, not forced to match skilled play.
- Use matched random seeds and independent validation samples where possible. Avoid hidden hero-specific enemy scaling or forced outcomes. Prefer minimal card/stat changes only after identifying a reproducible imbalance.
- Keep two build names visible in selection; additional builds remain discoverable.
