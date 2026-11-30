# Lesson 20: Wrap-up

No new code in this lesson. The final project is [lesson-19-ci](../lesson-19-ci).

## Ship checklist (honest status)

| Item | Lesson | Status |
|---|---|---|
| Secure (sandbox, CSP, IPC checks) | 11 | done, tested |
| Logs and crash reports | 12 | done, tested |
| Settings, dark mode, launch at login | 13 | done, tested |
| End-to-end tests (Playwright) | 14 | done, 11 tests pass |
| Performance budgets | 15 | done, measured |
| Packaging (electron-builder) | 16 | win-unpacked, portable, zip built. The NSIS installer did not build on the author's PC (Windows Smart App Control) |
| Code signing | 17 | config shown, self-signed test only, no real certificate |
| Auto update (electron-updater) | 18 | tested with a fake release. The real install step was not tested |
| CI (GitHub Actions) | 19 | written and structure-checked, never run |

## Not done yet
- macOS and Linux builds (the author has no Mac)
- A real signing certificate
- A real installer, a real GitHub release, a real CI run

## Next
Build your own small app with the same road: window, IPC, tests, package.
