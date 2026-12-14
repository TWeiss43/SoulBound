# Soulbound: Echoes of Fate

Browser-based roguelike deckbuilding game. Six heroes, three acts, Standard plus five character-specific Ascensions.

## Beta hosting
Enable GitHub Pages in Settings → Pages, deploy from branch `main`, folder `/ (root)`. Expected URL: https://tweiss43.github.io/SoulBound/ (verify deployment before sharing).

## Playtest
Start a run, fight, use Echo ultimates, visit merchants, reload during combat and encounters, test portrait and landscape, enable audio and change volume. Report hero, difficulty, device, browser, steps and expected/actual behavior.

## Automated checks
Run `node tests/launch-smoke.cjs` and `node tests/progression-save-regression.cjs`. Latest simulated regression: 4,146 checks passed. Browser/device/audio verification and human playtesting remain outstanding. See BALANCE_VALIDATION.md for the current simulated launch benchmark. Run `node tests/echo-balance.cjs` to check the evolution bonuses, regeneration and Refraction.

## Motion and encounters (v10, game display version 1.13)

Extract the full folder before opening index.html. Keep all CSS, JS and PNG files alongside the main file. For local browser tests run `python -m http.server 8877 --bind 127.0.0.1` in this folder and then `node tests/combat-browser.cjs` in a separate terminal with Playwright and Chromium installed. Set CHROMIUM to use a system browser.

Cassian uses a six-pose sequence. Five heroes and fifteen foes have four attack poses each, with timed movement, particle effects and transitions to and from their idle art. The Gilded Fox, Moonrise Camp, four mysteries, Convergence, rewards, evolution and both endings have illustrated scenes. The operating system’s reduced motion preference skips attack animations. Use the audio controls to enable impact sounds.
