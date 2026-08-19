# Attendance Register

A responsive web application for recording student attendance during a lecture. It was designed to satisfy the **Project 8 — Attendance Register** requirements in the Mini Project Examination brief.

## Core requirements

1. Add student names.
2. Mark each student Present or Absent.
3. Display the attendance list.
4. Count total Present students.
5. Count total Absent students.
6. Search student names.
7. Save attendance using browser Local Storage.
8. Edit an attendance record.

## Extra quality features

- Attendance percentage summary.
- Delete individual records and clear all records.
- Duplicate-name validation.
- Empty-name validation.
- CSV export.
- Responsive interface for desktop, tablet and mobile.
- Accessible labels, buttons and status messages.

## Classes and functions

The project uses an `AttendanceRegister` class in `script.js`.

Main class methods:

- `load()` — retrieves saved attendance from Local Storage.
- `save()` — stores the current records.
- `addStudent(name)` — validates and adds a student.
- `updateRecord(id, name, status)` — edits a record.
- `toggleStatus(id)` — switches Present/Absent.
- `deleteRecord(id)` — removes one record.
- `clearAll()` — removes all records.
- `search(term)` — searches student names.
- `getCounts()` — calculates total, Present and Absent counts.

## Expected input and output

| Feature | Input | Expected output |
|---|---|---|
| Add student | Student name | New student appears in attendance table as Absent |
| Mark attendance | Present/Absent button | Status changes and summary counts update |
| Search | Part/all of a name | Matching student records are displayed |
| Edit | Existing student name + status | Updated record appears in the table |
| Delete | Delete button | Selected record is removed |
| Save | Any valid change | Data is stored in browser Local Storage |
| Count | Attendance records | Total, Present, Absent and percentage update automatically |

## How to run

1. Install a current version of Node.js and VS Code if they are not already installed.
2. Open this project folder in VS Code.
3. Open `index.html` in a browser. For the best development workflow, use VS Code's Live Server extension if available.
4. Add students and test the attendance controls.
5. Open browser DevTools → Application/Storage → Local Storage to verify that attendance is being saved.

## Testing evidence

See `TESTING.md` for the normal-input tests, edge-case tests and documented bug/fix.

## Version-control workflow

The project was structured for feature-by-feature Git commits rather than one large final commit. Recommended commit sequence:

1. `docs: add project plan and README`
2. `feat: build attendance register interface`
3. `feat: add attendance management and local storage`
4. `test: validate edge cases and fix duplicate records bug`
5. `docs: add testing and presentation evidence`

The final repository should be pushed to GitHub before submission.
