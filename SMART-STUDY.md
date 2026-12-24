# Ninja Grammar · Smart Study

Run the existing Flask app with python server.py, as described in README.md. Keep the existing origin, NINJA_DB path and database volume. No schema change or server.py change is needed. Use a recent browser with ES modules and IndexedDB. Open #study or #studio from the existing sidebar.

## Storage and permissions

The studio is a personal editor available to each learner. It is not an authorization boundary. It cannot view other accounts, manage their permissions or publish to them. The student roster stores private aliases and group labels only. Avoid entering personal student information. Scheduled exams are personal reminders linked to chapter test setup. They are not centrally enforced assignments.

The existing TM_STORE and Sync save a smart property in the user's existing state through the existing save operation. A disconnected local installation uses browser storage. There are no seeded student scores. The 28 Bangla and 12 English chapter views reference the existing question data and tense examples. Science, Commerce and other new subjects start empty. Removing a node only removes the personal Smart Study entry and its dependent custom materials, not the legacy lesson. Confirmed custom questions use a C prefix in chapters that already contain built-in questions. Question numbers belong to the custom bank. Draft MCQs remain separate until Confirm bank replaces the personal custom bank. Confirming an empty list clears the custom bank.

Source pages are separate. Save upload draft explicitly before leaving or changing chapters/modes. PDF.js renders PDFs into page images in the browser. Local transforms edit the working image, not the original file. Source images live in IndexedDB on this browser, separated by account ID, chapter and mode. Clear both source drafts before removing a chapter or signing out on a shared device. Account separation by key is not secure storage on a shared device. Storage quotas, memory, browser data clearing and private browsing can affect drafts. No uploads are silently sent to a server. PDF.js 4.10.38 is vendored as js/pdf.js and js/pdf-worker.js with PDFJS-LICENSE.txt. Large PDFs may need to be split. A source file can be up to 32 MiB.

## Student flow

Subjects → chapter → mark, undo, bookmark, add notes or select questions. Read and test correctness are independent. The selected set lasts for the current app session. The last question is based on interaction or scrolling. Take Test shows pool sizes and validates the count. A snapshot determines the test. Blank answers score zero. An incorrect answer costs the chosen deduction. Accuracy is correct divided by attempted. The timer uses elapsed wall time including time away. If a timed test expires while the page is closed, opening Resume test finalizes it. One Smart Study test can be pending at a time. Smart tests have free navigation and appear in Test History. Existing courses retain their own submission and feedback rules. Smart Study scores do not count toward legacy course certificates. These are self-study results, not secure proctored exams.

Insights uses the existing activity detector. It counts focused use with a 2-minute inactivity cutoff, not proven attention. Idle durations are not supplied by the existing backend. Historical totals are retained. Chapter estimates begin with this version. Flashcards include vocabulary, formulas, saved reading questions, custom questions and errors. Know marks complete, Need practice schedules tomorrow and Review again schedules today. Notebook lists errors from stored attempts with review data. Legacy summary-only results may lack questions for reattempts.

## Integration points still required

No API keys, external requests, fake OCR, fabricated tutor responses or role bypasses are included. SmartBridge is declared in js/smart.js. A future same-origin adapter can be loaded after smart.js and before app.js. Leave both hooks null until real authenticated services are available.

* SmartBridge.ocr receives an object with mode (questions or answers) and pages (an ordered array of name and blob objects). Return a promise resolving to an array of objects with no, confidence (0–1), answer (integer 0–3, or -1 when absent). For question mode also return stem, options (four strings) and optional why. Answer mode maps numbers to the draft in the same chapter. Entries below 0.85 are marked low confidence. Missing or duplicate numbers and unconfirmed answers block confirmation. Reject on failure. The server must authorize the request, validate file types and resource limits, run OCR, define retention and return structured data. Raw files never belong in the existing JSON account save.
* SmartBridge.chat receives kind, text and ts. Resolve to plain response text or reject. The server must authenticate the learner, hold provider credentials, enforce usage limits and provide age-appropriate safeguards. With no adapter, entries are explicitly marked Draft and saved in personal history. Drafts are not sent automatically.
* A real institutional admin panel needs server-verified roles on every action, student/group membership and access checks, shared content persistence with publishing/version control, secure source storage and deletion, assignments, authorized student reports and audit logging. Server-side scoring and time validation are needed for high-stakes tests. None are implied by the local studio.

## Checks

Run python tests/smart.py with Chromium and Playwright and the local server on port 8080. Existing tests use the same test harness. For PDF testing use nonprivate sample pages. Verify page order, crop preview, saved draft restore, incomplete key rejection and final personal-bank confirmation before rollout.
