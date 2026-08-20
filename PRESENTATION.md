# 6-Minute Presentation Pitch — Attendance Register

## Slide 1 — Project and purpose (about 45 seconds)

**Attendance Register**

Our application is a simple attendance management system for lecturers or class representatives. It allows users to add students, mark them Present or Absent, search records, edit records, and keep attendance saved in the browser.

## Slide 2 — Core features (about 60 seconds)

- Add student names
- Mark Present / Absent
- Display attendance list
- Count Present and Absent students
- Search student names
- Edit attendance records
- Save records using Local Storage

Extra features include attendance percentage, deletion, duplicate validation and CSV export.

## Slide 3 — Design decision (about 60 seconds)

We used a table because attendance is naturally a list of students and their statuses. Each row has a direct Present/Absent control, so a lecturer can take attendance quickly without opening another screen. Summary cards provide instant feedback on the attendance totals.

## Slide 4 — Technical implementation (about 60 seconds)

The project uses HTML, CSS and JavaScript. The main JavaScript logic is organized inside an `AttendanceRegister` class. The class handles adding, editing, deleting, searching, counting and saving records. The application also uses loops, conditionals and input validation as required by the marking guide.

## Slide 5 — Testing and bug fix (about 60 seconds)

We tested normal input and edge cases including empty names, spaces, duplicate names, searches with no results and clearing records. One development bug was duplicate student names creating ambiguous records. We fixed it by validating names and assigning each record a unique ID for edit/status operations.

## Slide 6 — Conclusion (about 45 seconds)

The final application covers all eight Project 8 core requirements and includes the technical requirements for code quality, testing and documentation. Before submission, the repository should be pushed to GitHub with the full incremental commit history visible.
