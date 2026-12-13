# Soulbound: Echoes of Fate

Browser-based roguelike deckbuilding game. Six heroes, three acts, Standard plus five character-specific Ascensions.

## Beta hosting
Enable GitHub Pages in Settings → Pages, deploy from branch `main`, folder `/ (root)`. Expected URL: https://tweiss43.github.io/SoulBound/ (verify deployment before sharing).

## Playtest
Start a run, fight, use Echo ultimates, visit merchants, reload during combat and encounters, test portrait and landscape, enable audio and change volume. Report hero, difficulty, device, browser, steps and expected/actual behavior.

## Automated checks
Run `node tests/launch-smoke.cjs` and `node tests/progression-save-regression.cjs`. Latest simulated regression: 4,146 checks passed. Browser/device/audio verification and human playtesting remain outstanding. Numerical balance tuning deferred by owner; not certified.
