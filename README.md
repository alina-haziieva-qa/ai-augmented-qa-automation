# AI-Augmented QA Automation

Test automation portfolio project built with an AI-augmented workflow (Claude Code):
requirements reconstruction → test design → automated UI and API tests → CI.

| System under test | Type | Stack A (JavaScript) | Stack B (Java) — planned |
|---|---|---|---|
| [OrangeHRM demo](https://opensource-demo.orangehrmlive.com) | Web UI | Playwright Test | Playwright for Java, Selenium, JUnit 5 |
| [Restful-booker](https://restful-booker.herokuapp.com/apidoc/index.html) | REST API | Jest + axios | REST Assured, JUnit 5 |

## Structure
```
docs/            requirements, test design, automation backlog
js-tests/        Stack A — Playwright (ui/) + Jest (api/)
java-tests/      Stack B — Gradle project (planned)
```

## Run Stack A locally
Requirements: Node.js 20+.
```bash
cd js-tests
npm ci
npx playwright install chromium
cp .env.example .env      # fill in the demo credentials
npm test                  # UI + API
npm run report            # open Playwright HTML report
```

## Notes
- Both systems are public shared sandboxes; tests create and clean up their own data.
- Restful-booker contains intentional bugs; known ones are documented in `docs/requirements/` and marked as expected failures.
