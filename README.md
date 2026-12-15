# Soulbound: Echoes of Fate

[Play version 1.19](https://tweiss43.github.io/SoulBound/) · [Latest balance report](ROSTER_BALANCE.md)

Browser-based roguelike deckbuilding game. Six heroes, three acts, Standard plus five character-specific Ascensions.

## Version 1.19

Each of the 138 cards has its own illustration. Check damage and block previews before playing, skip boss introductions and Echo sequences, or adjust combat speed under How to play & audio. The optional guide covers the first three battles. Deck sorting leaves draw order unchanged. Run history keeps up to 30 completed runs in this browser.

## Beta hosting
Enable GitHub Pages in Settings → Pages, deploy from branch `main`, folder `/ (root)`. Expected URL: https://tweiss43.github.io/SoulBound/ (verify deployment before sharing).

## Playtest
Start a run, fight, use Echo ultimates, visit merchants, reload during combat and encounters, test portrait and landscape, enable audio and change volume. Report hero, difficulty, device, browser, steps and expected/actual behavior.

## Automated checks
Run `node tests/launch-smoke.cjs` and `node tests/progression-save-regression.cjs`. Latest simulated regression: 4,146 checks passed. Browser/device/audio verification and human playtesting remain outstanding. See ROSTER_BALANCE.md for the current simulated launch benchmark. Run `node tests/echo-balance.cjs` to check the evolution bonuses, regeneration and Refraction.

## Motion and encounters (v10, game display version 1.13)

Extract the full folder before opening index.html. Keep all CSS, JS and PNG files alongside the main file. For local browser tests run `python -m http.server 8877 --bind 127.0.0.1` in this folder and then `node tests/combat-browser.cjs` in a separate terminal with Playwright and Chromium installed. Set CHROMIUM to use a system browser.

Cassian uses a six-pose sequence. Five heroes and fifteen foes have four attack poses each, with timed movement, particle effects and transitions to and from their idle art. The Gilded Fox, Moonrise Camp, four mysteries, Convergence, rewards, evolution and both endings have illustrated scenes. The operating system’s reduced motion preference skips attack animations. Use the audio controls to enable impact sounds.

## Soundtrack (1.14)

Use **Enable audio** on the title screen or in **How to play & audio**. The menu displays the current theme and has separate music and effects sliders. Serve the folder over HTTP or use GitHub Pages for soundtrack streaming. Browsers normally block fetching MP3s from a file URL.

The 24 original loops cover the title, map, three act battles, elites, Convergence warning and alliance, shop, rest, four mysteries, rewards, evolution, victory, defeat and two arrangements for each boss. Music loads on demand. The three boss scores are Roots of Wrath, Crown of Dawn and Devourer of Stars.

The arrangement and renderer are in `tests/score.py`. Rendered with FluidSynth and the TimGM6mb soundfont (Tim Brechbill and David Bolton). Run `node tests/music-browser.cjs http://127.0.0.1:8877/` with the server and Playwright setup above.
