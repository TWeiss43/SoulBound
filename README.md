# Soulbound: Echoes of Fate

[Play version 1.27](https://tweiss43.github.io/SoulBound/?v=1.27) · [Latest balance report](SOVEREIGNS_BALANCE.md)

Browser-based roguelike deckbuilding game. Six heroes, three Trials, Standard plus five character-specific Ascensions.

## Version 1.27

Shops offer seven distinct cards, including one hero technique. Story Duels and secret bosses preview five choices. The three exclusive story cards stay available alongside two rotating hero cards. Pick one after winning. Both sources avoid repeating rotating cards from their previous offer where possible.

|Chance per visit or duel|Legendary|Mythical|
|---|---:|---:|
|Shop|20%|5%|
|Story Duel or secret boss|30%|10%|

Each offer includes at most one of these special cards. Mythicals unlock separately for each hero after clearing Ascensions 1, 2 and 4. Until the first unlock, or in daily runs, the mythical chance goes to legendary cards. Existing saves retain their shop stock and duel choices.

## Version 1.26

Upgraded cards display their new totals. Single hits gain 5 damage, multi-hit cards gain 2 damage per hit, and printed base block increases by 5. Utility upgrades include 3 regeneration on Living Seed, 4 cards drawn by Read the Omen and 3 energy from Overclock. Existing upgraded cards automatically use the new values.

Iris heals from regeneration after a surviving enemy acts, provided she survives the attack and bleed. The healing caps are 12, 9 and 40 HP per turn in Trials I, II and III. Regeneration-based attacks use the full stack. Her Nature’s Wrath card deals base damage plus five times regeneration. The alternate ultimate of the same name deals nine times regeneration and heals up to 8 HP.

Next-attack reduction lasts through non-attacking turns. Frozen Moment prevents even attacks over 99. Cards finish drawing before entering the discard pile, and enemy armor reactions follow awakened bonuses. The linked balance report predates these changes. No difficulty tuning was applied.

Run `node tests/card-contracts.cjs` to compare visible text with combat outcomes, `node tests/card-timing.cjs` for interactions across turns and `node tests/forecast.cjs` to check previews.

## Version 1.25

The darker title screen puts saved runs above the hero portraits. Select Enable audio for story cues. The effects slider controls their volume. The game respects the device’s reduced motion preference.

Each hero has three opening variants with a shared objective and ending. Trial bosses have their own victory scenes, and optional duels resolve without changing the main story. Revisit the prologue and boss preview from the map or replay discovered boss stories in the Codex. This release keeps the 1.24 combat rules and save format.

## Version 1.24

Each new run rolls one final boss per Trial. Read Boss story on the map to preview the encounter. Saved runs keep their lineup, including campaigns started before this release. Each new boss has its own portrait, two-phase battle, story and original music for both phases.

|Trial|Original boss|New bosses|
|---|---|---|
|I|Grove Guardian|Ivory Hart, Vesper Queen|
|II|Radiant Champion|Sapphire Scarab, Cinderwing|
|III|Celestial Dragon|Tide Leviathan, Hollow Regent|

Choose Achievements on the title screen or open the Codex through the in-game help menu. Easy, Medium and Hard each have ten goals. All are available on Standard from a fresh profile. Best results persist across attempts. Progress is local to this browser and device. Existing Codex discoveries, mastery and retained run history count where recorded. Prior unrecorded actions such as peak block cannot be reconstructed.

The Codex includes all 36 artifacts, nine sets, regular enemies and a boss gallery with stories unlocked on encounter. Echo still costs nine charges.

## Version 1.23

Echo now takes nine charges. Both original and alternate ultimates use the same threshold. A stored ten-charge meter resumes at nine and is immediately ready.

There are six regular enemies per Trial. The Grove adds Briar Boar, Jade Mantis and Hollow Stump. Trial II adds Sunmane Lion, Gale Seer and Brass Warden. Trial III adds Dusk Prowler, Abyss Lantern and Ember Salamander.

The 36 artifacts include nine three-piece sets. Each piece keeps its individual effect. The third piece activates both set bonuses at the start of every fight.

|New set|Pieces|Two pieces|Three pieces also grant|
|---|---|---|---|
|Phoenix Pyre|Cinder Ring, Ashen Mantle, Phoenix Feather|2 enemy bleed|1 regeneration|
|Moonlit Tide|Tide Pearl, Mist Compass, Foamglass|4 block|1 energy and 1 card|
|Dawn Chorus|Chime of Dawn, Bronze Bell, Silent Reed|2 Echo charges|1 strength and 3 block|

Three independent artifacts round out the collection. Wayfarer’s Cup heals 5 HP below half health. Giant’s Key adds one opening energy against elites and bosses. Fox Brooch gives one strength when you start combat with at least 50 gold.

## Version 1.22

Each hero has three possible opening paragraphs and a personal ending. Reopen My story or Boss story on the map. The three Trials end at the Grove Guardian, Radiant Champion and Celestial Dragon.

- All six heroes have 31 exclusive cards. The 18 shared cards bring the collection to 204. A separate offer in shops and post-battle rewards features one of each hero’s eight new techniques.
- Open the Story Duel at a Mystery to challenge the Cinder Caller or Amethyst Bastion for an artifact and a choice of three personal cards. The third card transforms after five plays. A win unlocks secret bosses at Mysteries in later Trials.
- Standard elites can take a random extra power for 25 more gold. Decide before playing a card, potion or ultimate.
- Original and alternate ultimates require ten charges. Tap Echo to preview the current effect. Enable audio to hear the card effects and two new secret boss themes. Battle speed and sound volumes are adjustable.
- Daily challenges have a UTC date, fixed hero and seed, and their own single local save. Starting another daily replaces that slot. Daily runs do not increase mastery. Continue Endless after a regular campaign victory to repeat Trial III with your deck and 9% more enemy scaling per loop.
- Current saves retain their original HP, map and existing offers. Start a new run for the full changes.

Run `node tests/stories.cjs`, `node tests/hero-cards.cjs` and `node tests/forecast.cjs` to check the expanded game. The Playwright test `node tests/resonance-browser.cjs http://127.0.0.1:8922/` checks all card signatures, audio output and impact timing against a local HTTP server.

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
