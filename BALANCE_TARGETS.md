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

These are approximate design targets, not guaranteed player outcomes. Measure each hero separately and aggregate with equal weighting. Calibrate with reproducible automated campaign simulations, then validate with human playtesting. Preserve randomized 13-floor acts and exactly three merchant nodes per act. Tune encounter strength and resource economy rather than forcing losses or wins. See BALANCE_VALIDATION.md for current simulation evidence. Human validation is pending.


## Multi-style acceptance criteria
- At least two distinct viable deck archetypes per hero (12 total), tested independently at all six difficulties.
- Test aggressive, defensive, synergy-focused, adaptive and imperfect decision policies; vary card rewards, upgrades, routes and potion use. Do not tune exclusively to a greedy or optimal policy.
- Report per-hero and per-archetype cumulative act clears, sample sizes and policy assumptions. Aim for existing targets within eight percentage points for each viable archetype under competent play; novice results are diagnostic, not forced to match skilled play.
- Use matched random seeds and independent validation samples where possible. Avoid hidden hero-specific enemy scaling or forced outcomes. Prefer minimal card/stat changes only after identifying a reproducible imbalance.
- Keep two build names visible in selection; additional builds remain discoverable. A third viable archetype per hero is a post-launch stretch goal.

## Revised acceptance tolerance
Original target centers remain unchanged. Accept cumulative clear rates within ±8 percentage points per archetype under competent play, bounded by 0–100%, with a minimum observed Act III clear rate of 1% at Ascension 5. Equally weighted average final victory rate across six difficulties should be 9.5–25.5%. Average alone does not establish acceptance; independent validation and distinct deck evidence remain required.
