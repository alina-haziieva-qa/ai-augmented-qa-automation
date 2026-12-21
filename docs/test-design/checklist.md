# Test checklist (first automation scope)

Priority: P1 = smoke / critical path, P2 = important negative, P3 = nice to have.
Status: ✅ automated (js-tests) · ⏳ planned · ✖ expected failure (known bug).

## UI: OrangeHRM (`js-tests/ui/`)
| ID | Check | Req | Priority | Status |
|---|---|---|---|---|
| UI-LOGIN-01 | Login with valid credentials opens Dashboard | REQ-AUTH-01 | P1 | ✅ |
| UI-LOGIN-02 | Wrong password shows "Invalid credentials" and stays on login | REQ-AUTH-02 | P1 | ✅ |
| UI-LOGIN-03 | Empty form shows "Required" for both fields | REQ-AUTH-03 | P2 | ✅ |
| UI-LOGIN-04 | Logout returns to the login page | REQ-AUTH-04 | P1 | ✅ |
| UI-LOGIN-05 | Protected page without a session redirects to login | REQ-AUTH-05 | P2 | ✅ |
| UI-PIM-01 | Add Employee without names shows "Required" | REQ-PIM-01 | P2 | ✅ |
| UI-PIM-02 | Create employee → found by Id in list → delete → "No Records Found" | REQ-PIM-03..06 | P1 | ✅ |

## API: Restful-booker (`js-tests/api/`)
| ID | Check | Req | Priority | Status |
|---|---|---|---|---|
| API-HEALTH-01 | `GET /ping` returns 201 | — | P1 | ✅ |
| API-AUTH-01 | Valid credentials return a non-empty token | — | P1 | ✅ |
| API-AUTH-02 | Wrong password returns 401 | BUG-API-01 | P2 | ✖ |
| API-BOOK-01 | Create booking returns id and echoes the data | — | P1 | ✅ |
| API-BOOK-02 | Get created booking by id returns the same data | — | P1 | ✅ |
| API-BOOK-03 | Search by firstname + lastname finds the booking | — | P2 | ✅ |
| API-BOOK-04 | PUT with token replaces the booking | — | P1 | ✅ |
| API-BOOK-05 | PATCH with token changes only the given fields | — | P1 | ✅ |
| API-BOOK-06 | DELETE with token → 201, then GET → 404 | BUG-API-05 | P1 | ✅ |
| API-NEG-01 | PUT / PATCH / DELETE without a token → 403 | — | P1 | ✅ |
| API-NEG-02 | GET a non-existent id → 404 | — | P2 | ✅ |
| API-NEG-03 | Create with missing required fields → 400 | BUG-API-02 | P2 | ✖ |
| API-NEG-04 | Create with checkout before checkin → 400 | BUG-API-03 | P3 | ✖ |
| API-NEG-05 | Create with negative price → 400 | BUG-API-04 | P3 | ✖ |
| API-NEG-06 | DELETE a non-existent id → 404 | BUG-API-06 | P3 | ✖ |
