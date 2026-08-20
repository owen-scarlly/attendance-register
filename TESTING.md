# Testing Evidence — Attendance Register

Testing follows the examination brief: normal expected input plus unusual/edge-case input, with at least one bug documented and fixed.

## Normal-input tests

| Test | Action | Expected result | Result |
|---|---|---|---|
| T01 | Add `Ada Okafor` | Student appears with Absent status | PASS |
| T02 | Add `Chinedu Obi` | Second student appears | PASS |
| T03 | Click Ada's status | Absent changes to Present | PASS |
| T04 | Click Chinedu's status | Absent changes to Present | PASS |
| T05 | Search `Ada` | Only Ada appears | PASS |
| T06 | Edit Ada to `Ada N. Okafor`, Present | Updated record appears | PASS |
| T07 | Delete Chinedu | Chinedu is removed | PASS |
| T08 | Refresh browser | Saved records remain | PASS |

## Edge-case tests

| Test | Input/action | Expected result | Result |
|---|---|---|---|
| E01 | Submit an empty name | Error shown; no record created | PASS |
| E02 | Submit spaces only | Error shown; no record created | PASS |
| E03 | Add the same name twice | Duplicate-name error shown | PASS |
| E04 | Edit a name to an existing student's name | Duplicate-name error shown | PASS |
| E05 | Search for a name that does not exist | Empty-state message appears | PASS |
| E06 | Export with no records | User is told to add a student first | PASS |
| E07 | Clear all with records | Confirmation appears before deletion | PASS |

## Bug found and fixed

**Bug:** During development, allowing the same student name more than once made the attendance list ambiguous and could cause the wrong student to be edited during a name-based workflow.

**Fix:** Records now use unique IDs for edits/status changes, and `addStudent()` plus `updateRecord()` reject duplicate names case-insensitively.

## Additional technical checks

- The application uses a class with methods.
- It uses loops (`forEach`, `for...of`) to process records.
- It uses conditional statements for validation, status changes, search and counts.
- Local Storage access is wrapped in error handling when loading saved data.
- The UI was checked at desktop and mobile widths using responsive CSS.
