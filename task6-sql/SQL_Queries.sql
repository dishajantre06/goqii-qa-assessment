-- Task 6 - SQL (MySQL 8). PostgreSQL differences are in comments.
-- Assumption: each row is one activity entry; daily total = sum of that user's rows for the day.

-- Q1. Latest activity record for every user
SELECT user_id, activity, steps, created_date
FROM (
    SELECT ua.*,
           ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY created_date DESC) AS rn
    FROM UserActivity ua
) ranked
WHERE rn = 1;
-- PARTITION BY user_id: one group per user. ORDER BY created_date DESC: newest first.
-- ROW_NUMBER numbers rows 1,2,3 in each group; rn = 1 keeps the newest.

-- Q2. Users with MORE than 10,000 steps today (exactly 10,000 is NOT included)
SELECT user_id, SUM(steps) AS total_steps_today
FROM UserActivity
WHERE created_date >= CURRENT_DATE
  AND created_date <  CURRENT_DATE + INTERVAL 1 DAY   -- PostgreSQL: INTERVAL '1 day'
GROUP BY user_id
HAVING SUM(steps) > 10000;
-- WHERE filters rows before grouping (today only). HAVING filters the totals after grouping.

-- Q3a. Weekly steps per user: last 7 days including today
SELECT user_id, SUM(steps) AS weekly_steps
FROM UserActivity
WHERE created_date >= CURRENT_DATE - INTERVAL 6 DAY   -- PostgreSQL: INTERVAL '6 days'
  AND created_date <  CURRENT_DATE + INTERVAL 1 DAY
GROUP BY user_id;

-- Q3b. Weekly steps per user for every calendar week (Monday start)
SELECT user_id,
       YEARWEEK(created_date, 1) AS year_week,   -- PostgreSQL: DATE_TRUNC('week', created_date)
       SUM(steps) AS weekly_steps
FROM UserActivity
GROUP BY user_id, YEARWEEK(created_date, 1)
ORDER BY user_id, year_week;

-- Q4a. Duplicate records and how many copies exist
SELECT user_id, activity, steps, created_date, COUNT(*) AS copies
FROM UserActivity
GROUP BY user_id, activity, steps, created_date
HAVING COUNT(*) > 1;

-- Q4b. Only the extra copies (the ones you would delete)
SELECT *
FROM (
    SELECT ua.*,
           ROW_NUMBER() OVER (PARTITION BY user_id, activity, steps, created_date
                              ORDER BY created_date) AS rn
    FROM UserActivity ua
) t
WHERE rn > 1;

-- Practice data (try on onecompiler.com/mysql):
-- CREATE TABLE UserActivity (user_id INT, activity VARCHAR(30), steps INT, created_date DATETIME);
-- INSERT INTO UserActivity VALUES
-- (1,'walk',6000,NOW()),(1,'run',5000,NOW()),(2,'walk',4000,NOW()),(3,'walk',10000,NOW()),
-- (1,'walk',3000,NOW() - INTERVAL 2 DAY),
-- (2,'walk',4000,NOW() - INTERVAL 1 DAY),(2,'walk',4000,NOW() - INTERVAL 1 DAY);
-- Expected: Q2 returns only user 1 (11000). User 3 has exactly 10000 so is excluded. Q4 catches user 2.
