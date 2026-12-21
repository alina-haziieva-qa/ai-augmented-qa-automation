# CLAUDE.md

AI-augmented QA learning project: requirements analysis, test design and test automation
against two public demo systems, in two stacks.

## Systems under test
| System | Type | URL | Credentials |
|---|---|---|---|
| OrangeHRM demo | UI (web) | https://opensource-demo.orangehrmlive.com | `ORANGE_USER` / `ORANGE_PASSWORD` in `.env` |
| Restful-booker | REST API | https://restful-booker.herokuapp.com (docs: `/apidoc/index.html`) | `BOOKER_USER` / `BOOKER_PASSWORD` in `.env` |

Both are **shared public sandboxes**: data is reset periodically and changed by other people.
Restful-booker contains **intentional bugs** — a failing test may be a real finding, not a test defect.

## Repository layout
- `docs/requirements/` — requirements reconstructed from exploring the systems
- `docs/test-design/` — checklists, test cases, risks
- `docs/automation-backlog.md` — log of repetitive manual work and how to automate it
- `js-tests/` — Variant A: Playwright Test (UI, `ui/`) + Jest/axios (API, `api/`)
- `java-tests/` — Variant B (planned): Gradle + JUnit 5 + Playwright for Java, Selenium, REST Assured

## Commands (run from `js-tests/`)
- `npm run test:ui` — Playwright UI tests (OrangeHRM)
- `npm run test:api` — Jest API tests (Restful-booker)
- `npm test` — both
- `npm run report` — open the last Playwright HTML report

## Test-writing rules
- Every test creates its own data (unique names with a timestamp) and cleans up after itself; never rely on pre-existing records.
- No hard-coded credentials or secrets — read from `.env` (local) / GitHub Secrets (CI). `.env.example` documents the keys.
- UI locators: prefer `getByRole` / `getByLabel` / `getByPlaceholder`; CSS only when nothing better exists. No fixed `waitForTimeout` sleeps.
- UI: Page Object pattern in `js-tests/ui/pages/`. Tests read like test cases: Arrange → Act → Assert.
- Test titles state the expected behaviour, and reference the checklist ID from `docs/test-design/` (e.g. `[UI-LOGIN-01]`).
- Known bugs of the system under test: keep the test asserting the *correct* behaviour and mark it `test.fail()` (Playwright) / `test.failing()` (Jest) with a link to the bug note in `docs/`.

## Working with the user
- The user is a senior manual QA / BA and a beginner in programming, Git and Claude Code.
- Reply in Russian, short and structured. Explain each technical term on first use with a QA analogy.
- Give copy-ready commands and say where to run them. Recommend one option when comparing.
- Use Plan mode for new test suites; explain new code line by line when asked.

## Git
- `main` is protected by convention: work on a branch (`feature/...`, `test/...`, `docs/...`) and open a PR with `gh pr create`.
- Commit messages: imperative, short (`Add login UI tests`).
