# Launch readiness

## Implemented and tested (logic or static checks)
- [x] Artwork file presence: 68/68 references found.
- [x] Hero/difficulty initialization and map invariants: 3708 assertions, tests/launch-smoke.cjs.
- [x] Save validation: 42 assertions on commit 968e84f.
- [x] Additional encounter state serialization: 30 synthetic state round trips (shop, rest, event, evolve, reward across six heroes; render stubbed).
- [x] Code-based graphics enhancements, no replacement assets.
- [x] Audio controls and synthesized audio implementation, gameplay guide; commit f884dbb, script compilation only.

## Remaining verification
- [ ] Browser visual regression, all ultimate and rare card effects.
- [ ] iPhone portrait/landscape controls and performance.
- [ ] Actual browser save/reload and legacy saves, real encounter transitions.
- [ ] Audio playback, mute, volume, guide usability.
- [ ] Full regression after remaining fixes.
- [ ] Numerical balance calibration per BALANCE_TARGETS.md, deferred until other launch work verified.
- [ ] Human playtest and launch approval.

Do not count implementation-only checks as device verification.
