# Project Plan — Attendance Register

## Project scope

Build a simple web-based attendance system for lecturers or class representatives to record students present during a lecture.

## Requirements

1. Add student names.
2. Mark students Present or Absent.
3. Display all attendance records.
4. Show total Present and Absent counts.
5. Search for students by name.
6. Save attendance data in Local Storage.
7. Edit existing attendance records.

## Planned technical structure

- `index.html` — application structure and forms.
- `style.css` — responsive user interface.
- `script.js` — application logic and `AttendanceRegister` class.
- `README.md` — project documentation and run instructions.
- `TESTING.md` — normal/edge-case testing and bug-fix evidence.

## Design decision

The attendance status is represented by a single Present/Absent control in each table row. This keeps attendance taking fast during a lecture while the summary cards immediately show the current totals.

## Input/output sketches

**Add student**
- Input: `Student Name`
- Output: New row with name and default `Absent` status.

**Mark attendance**
- Input: Click status control.
- Output: Status toggles and Present/Absent totals update.

**Search**
- Input: Text in search field.
- Output: Matching student names remain visible.

**Edit**
- Input: Name and Present/Absent status.
- Output: Existing record is updated.

**Save**
- Input: Any valid attendance change.
- Output: Data is saved to browser Local Storage.
