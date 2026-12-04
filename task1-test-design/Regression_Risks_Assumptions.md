# Task 1 - Test Design: Regression, Risks, Assumptions

Test cases: TestCases.csv (46 cases). Risk and automation order: Risk_Automation.csv.
Interactive Google Sheet: https://docs.google.com/spreadsheets/d/1UgHlgqa33XnW1gfwNDWraeXDBoLdXH1IATrrj0Jm8Lo/edit?usp=sharing

## Regression areas
- Existing step tracking and step history
- Existing karma / rewards store
- Login and session handling
- Wearable pairing and background sync
- Push notifications
- Profile privacy settings
- Other active challenges and the home screen

## Highest risk areas
1. Points calculation (duplicate or missing points)
2. Rewards redemption (points behave like money; race conditions)
3. Step sync (multiple sources; late sync; timezone; midnight)
4. Anti-cheat (fake steps)
5. Privacy of health data on leaderboard and shared cards

## What to automate first
1. API tests for points rules (9999 / 10000 / 10001 steps; once per day)
2. Join API (done in Task 2)
3. Redemption API: exact balance; insufficient; concurrent requests; rollback
4. Step sync dedup API tests
5. One end-to-end smoke flow
Manual / exploratory: share sheet; accessibility; device-specific band behaviour.

## Assumptions
- Daily goal is 10000 steps; points are awarded once per day
- Day boundary is user local midnight
- Late syncs are credited to the original date
- Leaderboard is by total points; earliest achiever wins ties
- Redemption is atomic (points deducted only if the order succeeds)
