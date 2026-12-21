# Automation backlog

Log every manual task that repeats 2+ times. Review weekly; automate the cheapest high-value item first.
Order of solutions, cheapest first: prompt → Claude skill → script → automated test → agent / tool.

| # | What I do manually | How often | Minutes each | Proposed solution | Status |
|---|---|---|---|---|---|
| 1 | Write a bug report for a failed test | per failure | 15 | Skill `/qa-jira-bug-report` (exists) | done |
| 2 | Check that both demo sites are alive before a test session | daily | 3 | Scheduled CI run (stage 4) | idea |
| 3 | Create a test booking with random data for manual checks | — | 5 | Script `js-tests/scripts/create-booking` | idea |
