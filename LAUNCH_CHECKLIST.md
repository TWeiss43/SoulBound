# Launch readiness

## Implemented and tested (logic or static checks)
- [x] Artwork file presence: 68/68 references found.
- [x] Hero/difficulty initialization and map invariants: 3708 assertions, tests/launch-smoke.cjs.
- [x] Save validation: 42 assertions on commit 968e84f.
- [x] Additional encounter state serialization: 30 synthetic state round trips (shop, rest, event, evolve, reward across six heroes; render stubbed).
- [x] Code-based graphics enhancements, no replacement assets.
- [x] Audio controls and synthesized audio implementation, gameplay guide; commit f884dbb, script compilation only.

- [x] Mystery progression and duplicate-action guards, all four events and six heroes; 48 cases plus six startup save preservation cases persisted in tests/launch-smoke.cjs (54 passed in simulated DOM, commit 0ccf792).
- [x] Mobile audio unlock/recovery and encounter compositions implemented in V1.10; browser playback and visuals remain unverified.

## Remaining verification
- [ ] Browser visual regression, all ultimate and rare card effects.
- [ ] iPhone portrait/landscape controls and performance.
- [ ] Actual browser save/reload and legacy saves, real encounter transitions.
- [ ] Audio playback, mute, volume, guide usability.
- [ ] Full regression after remaining fixes.
- [x] Numerical launch-build calibration per BALANCE_TARGETS.md. See BALANCE_VALIDATION.md for simulated results and limitations.
- [ ] Human playtest and launch approval.

Do not count implementation-only checks as device verification.
