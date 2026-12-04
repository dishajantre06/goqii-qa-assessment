# Task 5 - AI Usage Summary

Tool used: Claude (Anthropic)

| Area | Prompt (summary) | What AI produced | Accepted | Modified / Rejected (my judgment) |
|---|---|---|---|---|
| Test design | Test cases for a 30-day fitness challenge | 46 cases + risk matrix | Structure; boundary values | <what I changed or added> |
| API tests | Playwright API tests for /challenge/join | Mock server + 23 tests | Data-driven validation tests | AI added 400/403/405 not in the spec; I documented them as assumptions to confirm |
| UI automation | POM Playwright flow on Toolshop | Page objects + spec | POM structure | <selector fixes after running> |
| SQL | Queries for UserActivity | 4 queries + explanations | Window-function approach | <what I verified on sample data> |
| Bug reports | Format my raw notes | Structured reports | Format only | Bugs are my own observations |

## Key judgment calls (my own words)
- <what I checked and found wrong>
- <what I rejected and why>
- <what I verified by running it>
