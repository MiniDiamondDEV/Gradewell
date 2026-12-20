# Changelog

## 1.23.21.1
- Undo restores the layout before the most recent seating sort or randomization, including its original dimensions.
- Edit Assignment includes a student checklist and score preparation for a random range or a fixed score or flag. Prepared scores apply when the assignment is saved.
- Account options are grouped by purpose. Classes and Teaching Center share shortcut buttons, and Attendance opens a quick drawer for the chosen class.

## 1.23.20.1
- Empty student Grades and teacher Student View use one empty state without assignment links or expandable boxes. Posted grades remain visible when a course has no viewable assignments.
- Arrange Seats uses a custom Auto-fill dropdown with A–Z, Z–A, and Randomize.

## 1.23.19.1
- Grade Book assignment headers stay visible during vertical scrolling. Student names and current grades stay pinned on the left during horizontal scrolling.
- Scores marked Dropped stay in their original assignment column. Keyboard navigation skips locked former-student rows and stays in the same assignment when moving vertically.

## 1.23.18.1
- Grade Book keeps each student and their current grade in the pinned column. The grid supports touch panning and restores its position after edits, saves, and posting.
- Assignment headers show abbreviations with a 12-character limit and retain the full title. The order dropdown offers Automatic, Manual, A–Z, Z–A, and both directions of assignment creation order.
- Assignment details in teacher Student View use the student assignment layout in a right-side drawer. Attendance can be recorded in a drawer directly from Grade Book.

## 1.23.17.1
- Messages open on the current semester and can target multiple classes. Overlapping rosters receive one copy per student.
- Student Grades and Attendance show relevant semesters. Switching the Final Avg calculation mode updates the displayed average.
- Posted grades stay bold without a Submitted label. Student assignment details hide score history.

## 1.23.16.1
- Weighted Final Avg uses the submitted grade for each included checkpoint, or the cumulative assignment grade through that checkpoint's cutoff. Blank checkpoints and zero weights are skipped.
- Final averages are submitted by semester and show a Submitted status in student Grades. Later score edits affect the live calculation until grades are submitted again.
- Teacher Student View and the student portal use the same class grades panel. Assignments stay in the selected semester.
- Student Grade Book Updates shows assignment scores and flags.

## 1.23.15.1
- **Restricted mode** for each class (switch on every class card). It is automatic by default: it turns on until the class's semester starts (for example S2 classes during S1). While it's on you can view the gradebook, assignments and attendance but can't change grades, assignments or attendance. The seating chart can still be arranged. Restricted classes don't count toward attendance reminders. Turn it on or off by hand, or go back to **Use automatic**.

## 1.23.14.1
- Seating Chart can combine several classes: tick classes under **Classes on this chart**. Students from every ticked class share one chart, with a colored dot per class; each combination keeps its own seat layout. Attendance taps, Set all and **Mark attendance done** save to each student's own class.

## 1.23.13.1
- Daily attendance check on school days (Monday–Friday inside the school year, not during the semester break): each Teaching Center card shows a yellow "Attendance not taken today" with **Take attendance**, or a green "Attendance done at 8:05 AM", or "No school today".
- Attendance page: **Mark attendance done** (and Undo). Opening the page alone no longer counts as taken.
- Bubbles: sidebar Attendance (classes not done today, yellow), Assignments (assignments due by today still missing scores, red), Grade Book (unsaved draft grades, yellow); the same bubbles on each card's buttons. The bell lists classes whose attendance is not done.

## 1.23.12.1
- Each Teaching Center card has a **Close grading** switch (per semester, so a full-year class closing S1 keeps S2 open). Closing asks twice (Continue, then type CLOSE) and locks every grade and assignment in that class; students still see grades. It can be reopened only after 24 hours.
- Grading closes **automatically and permanently** 5–7 days (picked at random per class) after the class's semester end date.
- Inside the class (Grade Book, Assignments, Attendance, Roster) a yellow reminder appears in the last 14 days before the automatic close, with **Close early**. Closed classes show a grey "read-only" notice and locked cells.

## 1.23.11.2
- Fixed: Fill colored score cells showed only a thin colored edge (since 1.23.6.1 the cell text boxes had a white background covering the fill).
- Letter style presets in Class Settings: **A B C D F (default)**, Plus / minus, A B C D E, Pass / Fail, or No letter. Rounding still applies to every style.

## 1.23.11.1
- Grade Book **Colors** setting per class (replaces Preset): **Fill colored** (green/red cells, default), **Line colored** (a green or red bar under each cell) or **No color**. Draft (yellow) and error (red !) markers work in every style.

## 1.23.10.1
- Each category has a **Weight shown to students** switch in Class Settings, off by default. Hidden weights still count toward the grade; students just do not see the number.
- Weights accept any number, including 0, with no upper limit (they are relative). A **Recommended** strip offers Summative 50 · Formative 40 · Final 10 with one click.
- The class-level "show weights" option now only affects the teacher Grade Book.

## 1.23.9.1
- Cloud saves now run one at a time. Before, an automatic upload and a Save could overlap and one would fail with "Changed on another device" (SYNC-409) even with one device.
- Live sync: when your gradebook is saved from another device or tab, this screen loads the newer copy automatically and says so. If this screen has unsaved changes it warns you instead of overwriting them.
- Grade update history keeps the last 4,000 changes (was 600), so student notifications and Grade Book Updates are not cut off in big classes.
- Assignment pages (student) and the teacher's student-view panel show a **Score history**: when each score changed, the new value with flags, and what it was before.

## 1.23.8.1
- Each class has a semester: **Auto** (S1 or S2 from today's date and your semester dates) or set to S1 / S2 when you create or edit the class. Classes and Teaching Center cards show the semester tag.
- Opening a class switches the Grade Book to that class's semester; students see each course in its own semester unless they pick S1/S2 themselves.

## 1.23.7.1
- Letter grades now use plus/minus (A+, A, A−, B+ …) worked out from each class's scale, and use the rounded percent students see: 89.6% shows as 90% and A− instead of B.
- Class Settings → Letter grades: choose plus/minus or plain letters, and whether to round first, with live examples.

## 1.23.6.2
- Fixed the console error "<path> attribute d: Expected moveto path command … undefined" on teacher pages: the hidden teacher Assignment page had no menu icon. Every menu item now falls back to a default icon.

## 1.23.6.1
- Every page uses the same form style: text, number and date boxes, text areas and native drop-downs have rounded borders, hover and a blue focus ring; checkboxes and radio buttons are blue; disabled fields look disabled.
- Buttons have consistent corners and height; the old green outline on Save buttons is gone.
- Older side panels (Edit class, Add category…) and pop-ups (My account…) got the new header with a round close button.

## 1.23.5.1
- Semester 2 for the 4-progress-period setup: S2-4.5, S2-9, S2-13.5 and S2-18 with their own dates (from Class Settings → Semester Dates). Set Class Settings → Current period to S1 or S2; the Grade Book term list has "S1 · Overall" and "S2 · Overall"; new assignments go into the selected semester.
- Students get an S1 / S2 switch (current semester marked) on Grades and Attendance to look back at last semester.
- Message composer: new Subject box with label, larger text, 120-character counter and Enter to jump to the message.

## 1.23.4.1
- **Fixed: sent and deleted messages were not saved to the cloud.** Since 1.22.21.1 the default "Keep drafts until I press Save" mode skipped every cloud upload, so messages, roster, attendance, class and settings changes only reached the cloud after pressing Save, and reloading could lose them.
- Now everything except draft grades uploads automatically about a second after each change. Sending or deleting a message uploads immediately and says "…and saved to the cloud".
- If an upload fails, a bar explains why (error code, reason and fix), keeps the change on the device and asks you to press Save. The Sent messages table shows a Cloud column (Saved / Not saved with Retry).
- Draft grades are still never uploaded until you press Save and confirm; automatic uploads leave them out.

## 1.23.3.3
- Added `firebase/database.rules.json` (each teacher can only read and write their own gradebook) and `docs/SECURITY.md` with steps to lock down the database, API key and sign-in domains.
- Added a Content-Security-Policy tag (no plug-ins, no foreign base URL or form targets).
- Removed stray test screenshots from the project folder.

## 1.23.3.2
- Message composer keyboard shortcuts: Ctrl/⌘+B, I, U, K (link), E (code), Shift+X (strike), Alt+1 / Alt+2 (headings), Shift+8 / Shift+7 (lists), Shift+9 (quote), Ctrl/⌘+Enter to send. Enter continues a list (numbers count up), Tab / Shift+Tab indent. Toolbar tooltips show each shortcut, and a "Keyboard shortcuts" list sits under the box.

## 1.23.3.1
- Messages and announcements support Markdown: **bold**, *italic*, __underline__, ~~strike~~, # headings, - bullet and 1. numbered lists, > quotes, --- dividers, `code`, [links](https://…) and plain web addresses. It is rendered safely everywhere students read messages (inbox, announcements, Home, Classroom tab, notification pop-up); previews show plain text.
- Teacher message composer: formatting toolbar, templates (Announcement, Reminder, Assignment, Welcome), character count and a live "what students will see" preview.

## 1.23.2.3
- Student preview now uses and saves the student's real read / unread / deleted state for messages and notifications, so preview and the actual student view always match.

## 1.23.2.2
- Notifications and messages show "Today · 3:45 PM", "Yesterday · 9:12 AM", then "Sun, 12/6/26" for older ones.
- Fixed: a "was marked Exempt" notification could reveal an assignment hidden with X.

## 1.23.2.1
- Message Center is an email-style Inbox for every class message and announcement (select, mark read/unread, delete). Opening a message slides out a reading panel. A separate Announcements tab is for district announcements (new "District Announcement" message type for teachers).
- Messages no longer appear in the bell; the bell is for notifications only. The Message Center badge counts unread messages and the bell counts unread notifications.
- Attendance excuses: absences and tardies are Unknown (yellow) on the day, become Unexcused (red) automatically once the day has passed, or can be marked Excused (green) / Unexcused by the teacher with a reason. Students see the breakdown and reasons.
- Clicking an assignment in the teacher's student-view panel opens a second panel beside it instead of leaving the page.
- The menu button is now a tile like the sidebar icons.

## 1.23.1.1
- Sidebar: the "Current class" picker is gone (switch classes in the Grade Book, Classes page or class cards). Every menu item has a detailed icon in a tile that animates on hover (gear turns, sync spins, mail wiggles) and pops when selected. Students get icons too.
- Assignments use a clipboard "assignment form" icon everywhere.
- Clicking a student's name in the Grade Book opens a side panel that matches the student's own Grades view (periods, categories, flags, comments), with current grade, absences and tardies, and an "Open full student view" button.
- Student Grades always list every grading period (4 1/2, 9, 13 1/2 and 18 week, and Final Avg). Periods hidden in Class Settings ("Show to student" off) appear with no grade.

## 1.23.0.3
- Grade cells always show and save letters in capitals (`35lt` becomes `35LT`, `ch` becomes `CH`).

## 1.23.0.2
- Typing a draft grade now updates that student's row right away (points, possible, %, grade, category %, trend) in yellow italics as a preview; reverting puts the saved values back.

## 1.23.0.1
- Grade book roadblocks: invalid scores (negative, symbols, two numbers, unknown letters) are refused with "Sorry, can't do that" and a red ! on the cell. Warnings (above total points, no total points, number + letters) save but show an amber !. Draft cells have a yellow edge.
- Dropping students: removing a student now asks for an optional reason and makes them a former student. Their grade book row is greyed and locked, blank cells are hatched, every cell has a small corner triangle, and the name shows DROPPED: date. Former students are listed on the Roster with Re-enroll / Remove completely, and are left out of attendance, messages, Fill Grades and class stats.
- Students see dropped courses only on Grades (with a DROPPED: date pill and a note) and in Documents, with their old grades.
- Unofficial Transcript (Documents) lists courses by school year with every posted term column and the final average, including past years.
- Class Settings → End school year: saves every student's posted term grades and finals to their transcript, then clears last year (keep empty class copies or remove the classes).

## 1.22.22.1
- `X` (Exempt) now hides that assignment from the student: grades, curriculum, assignment lists, calendar, updates and notifications, including its comment. It is still left out of the grade. Teachers see the cell greyed out with the score crossed out.

## 1.22.21.2
- Changing a grade back to its saved value removes the draft (yellow) automatically, even if typed differently (`90lt` = `90LT`, `TL` = `LT`).
- Right-click a draft cell → **Revert to saved**. The Save dialog has **Discard drafts** to undo every draft.

## 1.22.21.1
- Grade changes always stay as yellow drafts (with the projected grade shown) and are no longer saved automatically.
- Every Save button (and Ctrl+S) asks "Save changes?" with the number of draft grades first.
- The browser warns before you close or reload the page with unsaved drafts.

## 1.22.20.3
- Average Score always starts its own row under Score / Total Points / Multiplier.
- On phones, assignment rows show flags first and the teacher comment at the bottom.

## 1.22.20.2
- Assignment page: Multiplier sits beside Total Points; Average Score on the next row; Teacher Comments and flags shown above the grading period.
- Course pages have Classroom / Curriculum / Grades tabs; the assignment page shows "Curriculum › name".
- Grades tab shows each grading period as its own box under "Term S1".
- Every page now has a long encoded address (like `#/campus/nav-wrapper/student/classroom/grades?selectedTermID=…&k=…`). Back/forward buttons and reloading return to the same page. The `k` value is scrambled so it is not readable, but it is not secure encryption and holds only page names and IDs, never grades or passwords.
- Fixed: the teacher assignment page's Student Scores list could disappear.

## 1.22.20.1
- Assignment page in the campus format: Start/End with times, Section Settings (Class, Start Date, End Date), flags above the grading period, Score and Total Points, then Average Score with Multiplier beside it. Percent removed.

## 1.22.10.1
- White-G favicon (favicon.svg) on every page.
- Pop-ups redesigned with small square-ish corners; new disclaimer pop-up.
- First-time tours for teachers and students, highlighting each menu item; reopen from the account menu.
- Text selection and icon dragging turned off on most of the app (inputs, descriptions and tables still selectable).
- Login page: animated classroom, "simulation engine for everyone" text, links to Help, What's New, Terms, Privacy and minidiamonddev.github.io, and © 2026 MiniDiamond.
- New Terms of Service and Privacy Policy pages with update logs.
- Classes page shows each class as a box, row by row, with stats and icon buttons; Teaching Center buttons in a 3 × 2 grid.
- SIS Sync: download the Chrome extension as extension.zip, with step-by-step setup and customizing instructions.

## 1.22.4.1
- Footer bar removed (Help and What's New stay in the sidebar and account menu).
- Flat, square blue scrollbars.
- New login page: brand panel with features and links beside the sign-in card; stacks on phones.

## 1.22.3.1
- Assignment pages: Total Points 0 shows "Not Set"; an empty score shows "Not scored yet"; Multiplier shows under Grading only when it is not 1.
- Teachers get the same assignment page (from Assignments) with Edit, Score, View as student, class stats and every student's score.
- Grade notifications like a campus portal: "has an updated grade of N in Course: 18 Week Progress / Final Avg" when a score change moves the grade; notices when an assignment's name, due date or points change; clearer missing and attendance notices.
- Grade Calculator is teacher-only and redesigned; emojis replaced with the app's icons; teacher tables restyled.

## 1.22.2.1
- Message Center no longer has a Notifications tab; notifications live in the bell.
- Opening the bell marks every notification as read (the blue dots show for that look, then clear).

## 1.22.1.1
- Grade numbers are centered above "In-progress" in a fixed-width column, for bold (posted) and normal grades alike.

## 1.22.0.1
- Split the app into files: `css/` (styles), `js/` (code), `index.html` (page shell).
- `legacy.html` + `js/legacy.js`: an ES2015 build for older browsers; `index.html` sends them there automatically. Rebuild with `sh build-legacy.sh`.
- New pages: `help.html`, `whats-new.html`, `404.html` (GitHub Pages shows it for unknown addresses).
- Error screens (`GW-JS-500`, `GW-ASYNC-501`) with copyable details; warning bar for offline, blocked storage and unreachable sign-in.
- Automatic log out after inactivity (default 30 min, 60-second warning, set in the account menu). Unsaved grade book changes are saved first.
- Custom "Choose file" buttons; restyled sign-in card and Google button.
- Help / What's New links in the sidebar, account menu and footer; What's New pop-up once per version.

## 1.21.0
- White / black / blue theme and new G logo; sliding sidebar, drawer and menus; notification badges cap at 9+.
- Multiple flags per score, ordered Late → Turned In / Incomplete / Missing → Cheated / Exempt / Dropped, shown as all-caps pills.
- Student portal: Home, Assignments by date, Grades (numbers only, posted in bold), course detail with comment column, assignment pages, Grade Book Updates, Attendance, Schedule, Documents, Message Center tabs, profile menu.
- Teaching Center class cards, required synced abbreviation, live student preview in the assignment editor.
- SIS Sync: Google Classroom CSV import, Chrome extension import, CSV export.

## 1.20.0.1
- New header, dark sidebar, notifications dropdown, Roboto type with lighter weights.
- Scores shown as `#/points`; flags parsed out of letter scores (`ABIM` → 0, `Ch10` → 0).
- Attendance by seating chart, full-width assignment editor, custom dropdowns, responsive layouts.
