# OrangeHRM demo: reconstructed requirements

Source: exploratory session on 2026-12-21 (OrangeHRM OS 5.9.1), Claude Code + Playwright MCP.
Scope: authentication and PIM (employee management). Status: **reconstructed**, not an official spec.

## Environment notes
- Public shared sandbox. Other users change data (e.g. the admin's display name was "firstNameTest lastNameTest", Buzz had third-party automated posts).
  Tests must not depend on display names, existing employees or counts.
- The SPA renders after page load: wait for UI elements, not for the `load` event.

## REQ-AUTH: Authentication
| ID | Requirement | Observed |
|---|---|---|
| REQ-AUTH-01 | Valid username + password → redirect to `/dashboard/index`, "Dashboard" header visible | ✅ |
| REQ-AUTH-02 | Wrong password → alert "Invalid credentials", user stays on `/auth/login` | ✅ (page reloads, fields are cleared) |
| REQ-AUTH-03 | Empty Username / Password → "Required" under each empty field, no request sent | ✅ |
| REQ-AUTH-04 | User menu (top right) → Logout → redirect to `/auth/login` | ✅ menu: About, Support, Change Password, Logout |
| REQ-AUTH-05 | Protected pages opened without a session redirect to `/auth/login` | ✅ checked `/pim/viewEmployeeList` |

## REQ-PIM: Employee management
| ID | Requirement | Observed |
|---|---|---|
| REQ-PIM-01 | Add Employee (`/pim/addEmployee`): First Name and Last Name are required ("Required" shown on Save) | ✅ |
| REQ-PIM-02 | Middle Name is optional; Employee Id is prefilled with the next free number and editable | ✅ |
| REQ-PIM-03 | Save → redirect to `/pim/viewPersonalDetails/empNumber/{n}`, "Personal Details" shown | ✅ |
| REQ-PIM-04 | Employee List (`/pim/viewEmployeeList`): search by Employee Id returns the matching row | ✅ |
| REQ-PIM-05 | Delete (trash icon in row) → confirmation dialog "Are you Sure?" with "No, Cancel" / "Yes, Delete" | ✅ |
| REQ-PIM-06 | After delete: toast "Successfully Deleted"; search for the same Id → "No Records Found" | ✅ |

## Testability notes (for automation)
- Text inputs are labelled by placeholder: `getByRole('textbox', { name: 'First Name' })` works.
- Some inputs have **no accessible name** (Employee Id): locate via the field group, `.oxd-input-group` with text "Employee Id".
- Row action buttons are icon-only, **no accessible name**: edit = `i.bi-pencil-fill`, delete = `i.bi-trash`.
  An accessibility gap worth reporting: screen readers can't announce them.
- A click on a table row opens the employee's details.
