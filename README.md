# StudyOS — CBSE Class 10 (2026–27)

A local-first study-management workspace for six Class 10 subjects: Science, Social Science, Mathematics, Information Technology (402), Hindi Course B and English Language & Literature.

## Start on Windows

1. Extract the ZIP into a folder.
2. Make sure Python 3 is installed.
3. Double-click `start.bat`.
4. Open **http://localhost:8000** in Chrome or Edge if it does not open automatically.
5. Keep the terminal window open while using StudyOS.

## Start on macOS or Linux

1. Extract the ZIP.
2. Open Terminal in the extracted folder.
3. Run `./start.sh` (or `python3 -m http.server 8000`).
4. Open **http://localhost:8000** in your browser.

You can also use VS Code's Live Server extension. Serving the folder over `localhost` is recommended because browser storage and service-worker/PWA support are more reliable in a secure context.

## Standalone version

Open `standalone.html` for a single-file version with its CSS, JavaScript, storage logic and syllabus data bundled inside it. The multi-file project is recommended for normal use because it includes the manifest and service worker. For consistent browser persistence, use the local-server steps above even with the standalone file.

## Main interaction: Add to To-do / Remove

Inside a subject, use **Add to To-do** on a topic to add that topic to the selected date's list. The button animates and changes to **✓ Added · Remove**. Clicking it again removes the pending task, animates the feedback and restores **＋ Add to To-do**. The chapter-level control adds the chapter's pending topics; it stays in sync with the individual topic tasks and the To-do page. Duplicate topic tasks for the same date and revision state are prevented.

Completed topics can be queued again as revision tasks. This does not erase the original completion date or prior revision sessions.

## Data and privacy

Study progress, date-based tasks, reports, study-time entries, revision history and theme preferences are stored in the browser using IndexedDB, with a localStorage fallback. The app does **not** have an account system, server database or automatic cloud/device synchronisation. Browser-local records stay in that browser profile. Use **Settings → Export JSON** to create a backup; import that JSON on another device to transfer your records.

Do not clear browser site data unless you have exported a backup first.

## Install as an app / offline use

Serve the project from `localhost` or HTTPS, open it in Chrome or Edge, then use the browser's **Install app** command where available. The service worker caches the app shell for offline reopening after the first successful load. Data records remain in IndexedDB. PWA installability and offline behaviour depend on browser support and should be checked on the target device.

## Included sections

- Overview dashboard and six subject progress cards.
- Expandable unit/group and chapter/topic syllabus tree.
- Topic and chapter completion controls.
- Date-based to-do list and daily planner.
- Revision queue and revision history.
- Study timer and manual/editable time entries.
- Daily reports and productivity view for 20 December 2026 to 31 January 2027, using saved records only.
- Active, planned, inactive and no-record day states.
- Theme controls, including accent, text, page and card colours plus transparency.
- Custom chapters/topics, search/filter controls, expand/collapse, JSON export/import and reset controls.

## Curriculum notes

The tracker links to the CBSE 2026–27 curriculum documents and keeps chapter/topic entries as concise study checkpoints rather than reproducing textbook prose. Mathematics Real Numbers includes the Fundamental Theorem of Arithmetic and irrationality proofs (including √2, √3 and √5); Euclid's Division Lemma is not included as a prescribed Class X item.

**English verification caveat:** the English PDF is hosted in the CBSE 2026–27 curriculum collection, but the detailed pages containing the chapter, grammar and workbook lists are internally headed 2025–26. The English checklist is marked provisional in Settings until a clearly labelled 2026–27 detailed syllabus or school confirmation is available. Do not treat the provisional English chapter list as final official verification.

Some Science topics in the curriculum are listed for portfolio/formative learning rather than year-end assessment; the tracker separates that section from the main exam-assessed groups. Check school instructions and any later CBSE circulars for amendments.

## Developer checks

Run the lightweight syllabus/schema checks with:

```sh
npm test
```

The test file validates the six subject IDs, the Real Numbers correction and the JSON backup schema. It is not a substitute for testing the app in every supported browser or device.

## Verification status

The source syntax and syllabus/schema sanity tests passed. A Chromium browser smoke test against the bundled standalone file verified the six-subject dashboard, topic Add/Remove behaviour, chapter bulk Add/Remove behaviour, task removal synchronisation from the To-do page, and responsive layout without horizontal overflow at 320×568, 375×812, 393×873, 430×932, 1366×768, 1440×900 and 1920×1080. No JavaScript runtime errors were observed in that smoke test.

A full reload test of IndexedDB persistence and an offline service-worker test were **not completed in this environment** because browser navigation to the local HTTP test server was blocked by the execution environment. The app includes the IndexedDB/localStorage storage code and service worker, but you should verify reload/offline behaviour on your own device after starting it through `start.bat` or `start.sh`. The standalone file was loaded and its main UI interactions were tested; it does not include PWA installation files.
