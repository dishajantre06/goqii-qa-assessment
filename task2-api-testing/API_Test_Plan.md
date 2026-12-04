# API Test Plan - POST /api/v1/challenge/join

Automated in `challenge-join.spec.js` (Playwright, 23 tests, all passing against the mock server).
Report: run `npm run report`; screenshots in this folder.

## Test cases
| ID | Scenario | Input | Expected |
|---|---|---|---|
| API-01 | Valid join | userId 1234; challengeId 1001; valid token | 200; success true; status JOINED; ISO joinedAt; under 1s |
| API-02 | Another user joins same challenge | user 5678 with own token | 200 |
| API-03 | No token | no Authorization header | 401 |
| API-04 | Invalid token | Bearer not-a-real-token | 401 |
| API-05 | Wrong scheme | Basic auth | 401 |
| API-06 | Unknown challenge | challengeId 99999 | 404 CHALLENGE_NOT_FOUND |
| API-07 | Join twice | same payload twice | 409 ALREADY_JOINED |
| API-08 | Server failure | challengeId 9999 (mock fault) | 500; no stack trace or SQL in body |
| API-09 to 19 | Invalid payloads | missing fields; strings; 0; negative; decimal; null; array; malformed JSON | 400 |
| API-20 | IDOR | token of 1234; body userId 5678 | 403 |
| API-21 | SQL injection | challengeId "1001 OR 1=1" | 400; never 500 |
| API-22 | Wrong method | GET | 405 |
| API-23 | Concurrency | 5 parallel identical joins | exactly one 200; four 409 |

## Validation checklist
- [ ] Status code matches the scenario
- [ ] Content-Type is application/json
- [ ] Response schema: success; message; data.userId; data.challengeId; data.status; data.joinedAt
- [ ] Data types are correct (numbers stay numbers)
- [ ] Error body has a stable error code and a readable message
- [ ] Response time under 1s
- [ ] DB check: exactly one enrolment row per user per challenge
- [ ] Side effects: participant count +1; challenge appears in My Challenges
- [ ] No tokens, stack traces or internal IDs in responses or logs

## Negative scenarios
Missing, expired or invalid token; unknown challenge; ended or full challenge; duplicate join;
invalid types and values; malformed JSON; empty body; wrong method; oversized payload; extra unknown fields.

## Security considerations
- Authentication on every call; expired tokens rejected
- Authorization: userId must match the token owner (IDOR protection)
- Input validation against SQL / NoSQL injection
- Rate limiting against join spam (expect 429)
- Generic 500 messages with no internal details
- HTTPS only; tokens never logged
- Locking or idempotency so parallel requests cannot double-enrol

## Automation strategy
- Playwright APIRequestContext (same framework as UI; one HTML report)
- Data-driven tests for validation rules
- Clean state before each test (reset hook)
- Environment switch through baseURL (mock, QA, staging)
- Smoke on every PR; full suite on merge; load test (k6 or JMeter) before launch
- Reports: Playwright HTML plus JUnit XML for CI

## Assumptions
The spec lists only 200/401/404/409/500. 400, 403 and 405 are added as expected good practice
and should be confirmed with the API owner. The endpoint is hypothetical, so a small mock server
(`mock-server/server.js`) implements the contract.
