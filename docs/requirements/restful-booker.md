# Restful-booker API: requirements and known issues

Sources: official docs https://restful-booker.herokuapp.com/apidoc/index.html and an exploratory session on 2026-12-21 (curl).
Base URL: `https://restful-booker.herokuapp.com`

## Endpoints
| Method | Path | Auth | Documented success |
|---|---|---|---|
| GET | `/ping` | — | 201 Created (health check) |
| POST | `/auth` | — | 200 `{ "token": "..." }` |
| GET | `/booking` | — | 200 `[{ "bookingid": n }]`, filters: `firstname`, `lastname`, `checkin`, `checkout` |
| GET | `/booking/{id}` | — | 200 booking |
| POST | `/booking` | — | 200 `{ bookingid, booking }` |
| PUT | `/booking/{id}` | token | 200 updated booking (full replace) |
| PATCH | `/booking/{id}` | token | 200 updated booking (partial) |
| DELETE | `/booking/{id}` | token | 201 Created |

Auth for PUT/PATCH/DELETE: header `Cookie: token=<token>` or `Authorization: Basic <base64 admin:password123>`.

Booking model:
```json
{ "firstname": "Jim", "lastname": "Brown", "totalprice": 111, "depositpaid": true,
  "bookingdates": { "checkin": "2027-01-01", "checkout": "2027-01-05" }, "additionalneeds": "Breakfast" }
```

## Observed behaviour and known issues
| ID | Scenario | Expected (REST good practice) | Actual | Type |
|---|---|---|---|---|
| BUG-API-01 | `POST /auth` with a wrong password | 401 Unauthorized | **200** `{ "reason": "Bad credentials" }` | Bug |
| BUG-API-02 | `POST /booking` with required fields missing | 400 Bad Request with field errors | **500** Internal Server Error | Bug |
| BUG-API-03 | `POST /booking` with checkout before checkin | 400 | **200**, booking created | Bug: no business validation |
| BUG-API-04 | `POST /booking` with negative `totalprice` | 400 | **200**, booking created | Bug: no business validation |
| BUG-API-05 | `DELETE /booking/{id}` success | 200 / 204 | **201 Created** | Documented quirk |
| BUG-API-06 | `DELETE` an already deleted / non-existent id | 404 | **405** Method Not Allowed | Bug |
| BUG-API-07 | `GET /ping` | 200 | **201** | Documented quirk |
| OK | PUT/PATCH/DELETE without or with an invalid token | 403 | 403 | ✅ |
| OK | `GET /booking/{id}` for a non-existent id | 404 | 404 | ✅ |

Rule for automated tests: for documented quirks (05, 07), assert the documented behaviour.
For bugs (01–04, 06), assert the **correct** behaviour and mark the test as an expected failure,
so the suite stays green and shows when a bug gets fixed.

## Environment notes
- Public shared sandbox, data is reset periodically. Create your own booking in each test and delete it afterwards.
- Credentials (`admin` / `password123`) are public in the docs, but are still read from `.env` by the tests.
