# GOQii - QA Automation Engineer (AI-First) Assessment

Playwright (JavaScript) project. One install at the top level; tests live in the task folders.

| Folder | Content |
|---|---|
| task1-test-design | 46 test cases, risk matrix, regression and assumptions (Google Sheet link inside) |
| task2-api-testing | Mock API, 23 Playwright API tests, API test plan |
| task3-automation | Page Object Model UI flow on https://practicesoftwaretesting.com |
| task4-bug-report | GOQii app bug report |
| task5-ai-usage | AI usage summary |
| task6-sql | SQL queries |

## Setup

    npm install
    npx playwright install chromium

## Run

| Command | What it does |
|---|---|
| npm run test:api | API tests (mock server starts automatically) |
| npm run test:ui | UI test (headless) |
| npm run test:ui:headed | UI test with visible browser |
| npm test | Everything |
| npm run report | Open the HTML report |

## Design decisions
- Mock API: the join endpoint is hypothetical, so task2-api-testing/mock-server/server.js implements the given contract. For a real environment, change baseURL in playwright.config.js.
- Page Object Model: locators and actions are in task3-automation/pages; tests hold flow and assertions.
- Stable locators (data-test attributes); test isolation (reset before each API test; fresh browser per UI test).
- Evidence: every API call attaches request and response (token masked) to the HTML report; failures keep screenshot, video and trace.

## Assumptions
1. Auth is a Bearer token and its owner must match userId in the body.
2. 400, 403 and 405 are not in the spec; they are added as expected good practice.
3. challengeId 9999 simulates a backend failure in the mock.
4. Toolshop demo credentials are public; override with TOOLSHOP_EMAIL / TOOLSHOP_PASSWORD.

## AI usage
See task5-ai-usage/AI_Usage_Summary.md
