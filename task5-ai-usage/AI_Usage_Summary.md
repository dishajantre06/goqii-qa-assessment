# Task 5 - AI Usage Summary

Tool used: Claude (Anthropic)

| Area | Prompt (summary) | What AI produced | Accepted | Modified / Rejected (my judgment) |
|---|---|---|---|---|
| Test design | Test cases for a 30-day fitness challenge | 46 cases + risk matrix | Structure and boundary values (9999/10000/10001) | I imported them into Google Sheets myself and added the status dropdown and Pass/Fail colours |
| API tests | Playwright API tests for /challenge/join | Mock server + 23 tests | Data-driven validation tests | AI added 400/403/405 which are not in the spec; I documented them as assumptions to confirm. I ran all 23 and they passed |
| UI automation | POM Playwright flow on a public demo shop | Page objects + spec | POM structure | I ran it in headed mode and 2 of 2 passed; selectors worked without changes |
| SQL | Queries for UserActivity | 4 queries + explanations | Window-function approach | Not executed on a database yet; I reviewed the logic and checked that "more than 10,000" excludes exactly 10,000 |
| Bug reports | Format my raw notes | Structured reports | Format only | Bugs are my own observations |

## Key judgment calls
- AI-generated tests were run, not trusted: API 23/23 and UI 2/2 passed.
- Spec only listed 200/401/404/409/500, so I flagged extra status codes as assumptions rather than treating them as requirements.
- The API endpoint does not exist, so I used a mock server and documented it in the README.
- I did not use AI to invent bugs for Task 4; those come from my own testing of the app.
