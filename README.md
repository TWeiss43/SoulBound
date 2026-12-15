# Soulbound: Echoes of Fate

[Play version 1.20](https://tweiss43.github.io/SoulBound/) · [Latest balance report](CAMPAIGN_BALANCE.md)

Browser-based roguelike deckbuilding game. Six heroes, three acts, Standard plus five character-specific Ascensions.

## Version 1.20

New runs have two camp opportunities per act. Floor 5 is optional and every route meets at the camp on floor 12. Select Hard Road in the hero profile to replace the first camp with a battle. Each main boss fully restores HP before you choose a reward. Each run draws one of three omens that changes the opening turn of every boss fight. The Hollow Bell and Smuggler’s Crossing join the four existing mysteries. After Act II, keep your first evolution and add a crown for Act III.

Earlier saves keep their existing map and hero HP limits. The next generated map uses the new camps. Start a fresh run for an omen and the revised starting HP.

Run `node tests/campaign.cjs` for camp access, evolution, recovery, save and mystery checks. For the browser version, use `node tests/campaign-browser.cjs http://127.0.0.1:8920/` with the game served at that URL and Playwright installed.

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
