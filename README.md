# Ninja Grammar

## Run locally

Use Python 3.10 or later. Open a terminal in the extracted folder.

```sh
python -m venv .venv
. .venv/bin/activate
python -m pip install -r requirements.txt
python server.py
```

On Windows, activate the environment with `.venv\Scripts\activate`. Visit http://127.0.0.1:8080 in the browser.

## Accounts and hosting

Guest sessions also save to SQLite. Create an account from the dashboard to attach the current guest progress. Signing in to a pre-existing account switches to that account's saved history. Sign in before starting guest work on another device. Wait for “Saved” before switching devices. Reload an already open tab when returning to it after activity on a different device. A stale write is rejected to protect submitted answers.

The server defaults to loopback on port 8080. Configure HOST and PORT for a hosting provider. Set NINJA_DB to an absolute path on a persistent writable volume. Run one application instance behind HTTPS, set HTTPS_ONLY=1, limit sign-in attempts at the reverse proxy and back up the SQLite database. Keep the database outside public file hosting. Static hosting or opening index.html alone supports browser-local use only. Ordinary ephemeral serverless filesystems cannot retain this database.

The server stores a versioned JSON record per learner, including submitted responses, scores, unfinished activities and history. It checks revisions and enforces the submitted exam prefix. Assessment runs in the browser. This is intended for self-study. It does not protect answer keys from someone inspecting source code. A reset clears learning data. There is no password recovery service.

## Learning material

- Normal Vocabulary groups the 40 original topics in pairs. Each of the 20 groups has two sets of 40 cards. The initial split uses word length as an approximate difficulty indicator. The unmodified 82-page book is available from Vocabulary.
- IELTS Reading, Writing, Listening and Speaking each have two sets of 40. They combine original collections with additional skill-specific entries. Edit the skills array in js/library.js to add sets. Legacy collections retain their IDs, existing words, favourites and tests. Related book cards fill short collections.
- Open Contexts from the dashboard, Learn or the navigation menu. Search in Bangla or English. Select an exercise and press Practice. Submitted answers are marked only after Prove It. Finishing an exercise set also completes its context. Reading topics use Mark complete so that Next alone never discards unfinished reading. Source page links open the original PDF. External PDF readers manage their own page position. In-app lessons save the reading position and are completed using the completion button.
- Vocabulary scores count first attempts. After an error, choose the right option before advancing. Learn mode requires submission and Prove It. Exams lock each submission and reveal feedback after the final answer.
- Translation checks use supplied answers, grammar rules, selected spelling variants, contractions and common alternate word orders. Some valid paraphrases may need additional reference answers. Paste tracking records paste events in answer fields. It cannot identify a source app or detect retyping. Clipboard contents are not separately collected.

## Browser checks

Use an isolated local test database. The scripts create test users and progress. Install Playwright with `python -m pip install playwright`. The tests use Chromium at /usr/bin/chromium on Linux. With the server on port 8080, run the scripts separately.

```sh
python tests/context_audit.py
python tests/context_resume.py
python tests/check.py
python tests/flow.py
python tests/fast.py
python tests/all.py
python tests/vtest.py
```

The lock check deliberately submits stale and modified data for its own test account. Both responses should be HTTP 409. The vocabulary check runs 144 ten-question rounds and exercises PNG generation.

See CONTENT-AUDIT.md for extraction notes and the page index. Keep the source directory with the app when deploying. The SQLite schema is unchanged. Use the existing database path to retain accounts.

## Reading and results update
Open Contexts and choose a category. Swipe either row or use the arrows to find a category or topic. Continue restores saved reading progress.
Practice and exam reports count distinct questions with detected paste events. Repeated pastes on one question count once. Older records with only a paste flag cannot identify the questions. Paste events alone do not establish misconduct.
Translation grading is rule-based and may miss other valid paraphrases. Run node tests/translation.js from the project root to check the two reported examples and their negation controls.

## Test history and topic exams
Use #history for completed attempts and #postests for Parts of Speech. #learn opens the 12 tenses and #course retains all 26 chapters. Each new attempt gets its own saved session. Attempt numbers group results by category and test title. A new attempt from history reuses the stored set. Older records without saved questions support review only where answers exist.
The 256 original exercises are supplemented by 15 original questions on pronouns, conjunctions and interjections. These additional exercises are separate from the PDF lessons.
Guest data is browser-local and subject to storage limits. For account sync use server.py with a persistent database. Keep the same origin and database on upgrades. Run python tests/test_history.py with the app on port 8080 and Playwright with Chromium installed.

## বাংলা ব্যাকরণ
Open #bangla to start the 28 lessons. #bnhistory filters completed tests. Each lesson includes four study steps, a comparison chart, worked examples and six questions with immediate explanations. All answers appear in the final review. The 5 stage tests and the 25-question mixed test draw from 168 MCQs. The separate 12 short written questions use specific answer keys. All are original practice materials, not official board or admission questions. This starter course is not a complete syllabus. Existing account and guest storage rules apply.

## Smart Study and admission preparation
Open #study and #studio. See SMART-STUDY.md for usage, permissions, local upload storage, the limits of personal content editing, server integration hooks and verification. No new server or database migration is required.

## Category exams and practice
Open Exams or Practice and choose Tense, Parts of Speech or বাংলা ব্যাকরণ. Choose a chapter, topic, format and size. The generator filters full question stems in available saved history and pending attempts. Names and sentence structures may recur. When the pool runs short choose a smaller set, broaden the selection or allow reuse. History retries intentionally replay the original questions. Legacy tests use their own question pools.
Run python tests/categories.py with the app on port 8080 and Playwright and Chromium installed.

## Release 15
Use this directory (the one containing index.html) as the project root.
For Vercel static hosting the included vercel.json builds dist with node build.mjs.
Each build assigns a new identifier and cache-busts script and stylesheet URLs.
Static hosting uses browser storage. For the account API and persistent sync run
server.py with persistent SQLite storage, or use the Dockerfile. Restart the
Flask process after deployment. Do not publish the database.
On HTTPS, home-screen installations use the same online site. Tabs check the
version every 90 seconds while visible and on returning to the app. Changes
are applied on Home after pending sync finishes. The application needs network
access. An older build must load this version once to enable these checks.
