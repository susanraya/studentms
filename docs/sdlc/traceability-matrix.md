# Traceability Matrix

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start legend -->
Built from recorded links, not written by a model: requirement key → plan item (`source_stable_key`) → development ticket (`stable_key`) → the ticket's test steps → the last live deployment that started after the work finished. **AC tests** counts the story's acceptance criteria that have a test case, and those whose test cases all passed in the latest finished E2E run. **Tests** counts the tests written for the story, and **Result** how many last passed, how many failed and when, as of this page's generation; the Documentation tab shows them live.
<!-- sdlc:auto:end legend -->

<!-- sdlc:auto:start matrix -->
| Requirement | Epic | Title | Plan items | Sprint | Design | Code | Commits | Ticket | Test step | Tests | Result | AC tests | Deployed |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| US-001 | EPIC-001 | Student and instructor sign up with email and password | US-001 | 1 | POST /auth/signup, api, db, users | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-002 | EPIC-001 | Sign in with email and password | US-002 | 1 | POST /auth/login, api, db, sessions, users | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-003 | EPIC-001 | Sessions expire and signing out ends access | US-003 | 1 | POST /auth/logout, api, db, sessions | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-004 | EPIC-001 | Reset a forgotten password | US-004 | 2 | POST /auth/password-reset/confirm, POST /auth/password-reset/request, api, db, email, password_resets, users | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-005 | EPIC-002 | Show privacy notice and capture consent at sign-up | US-005 | 1 | POST /auth/signup, api, consent_records, db, spa | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-006 | EPIC-002 | Withdraw consent and request account deletion | US-006 | 2 | POST /account/deletion-request, POST /consent/withdraw, api, consent_records, db, deletion_requests | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-007 | EPIC-002 | Data stored in India | US-007 | 1 | db, grades, object_store, submissions, users | — | — | not started | not run | 0 | No tests | 0/1 tested · 0/1 passing | — |
| US-008 | EPIC-003 | Instructor creates a course and generates a join code | US-008 | 2 | POST /courses, POST /courses/{id}/join-code, api, courses, db | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-009 | EPIC-003 | Student joins a course with a join code | US-009 | 2 | POST /courses/join, api, courses, db, enrollments | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-010 | EPIC-003 | Instructor manages the roster manually | US-010 | 3 | DELETE /courses/{id}/roster/{student_id}, GET /courses/{id}/roster, POST /courses/{id}/roster, api, db, enrollments | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-011 | EPIC-004 | Instructor creates an assignment | US-011, US-011-T1, US-011-T2, US-011-T3, US-011-T4 | 3 | POST /courses/{id}/assignments, api, assignments, db, object_store, spa | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-012 | EPIC-004 | Instructor edits or closes an assignment | US-012 | 3 | PATCH /assignments/{id}, api, assignments, db | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-013 | EPIC-005 | Student uploads a file submission | US-013, US-013-T1, US-013-T2, US-013-T3, US-013-T4 | 4 | POST /assignments/{id}/submissions, api, db, object_store, spa, submissions | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-014 | EPIC-005 | Student submits a typed answer in-app | US-014 | 3 | POST /assignments/{id}/submissions, api, db, submissions | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-015 | EPIC-005 | Late submissions are flagged | US-015 | 4 | POST /assignments/{id}/submissions, api, db, submissions | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-016 | EPIC-005 | Student resubmits before the deadline | US-016 | 4 | POST /assignments/{id}/submissions, api, db, submissions | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-017 | EPIC-006 | Instructor grades a submission | US-017 | 4 | POST /submissions/{id}/grade, api, db, grade_audit, grades | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-018 | EPIC-006 | Instructor releases grades to students | US-018 | 5 | POST /assignments/{id}/release, api, db, grades | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-019 | EPIC-006 | Student views released marks and feedback | US-019 | 5 | GET /assignments/{id}/grade, api, db, grades, spa | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-020 | EPIC-007 | Instructor dashboard of assignments and submissions | US-020 | 5 | GET /dashboard/instructor, api, assignments, db, grades, spa, submissions | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-021 | EPIC-007 | Student dashboard of assigned and completed work | US-021 | 5 | GET /dashboard/student, api, assignments, db, grades, spa, submissions | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-022 | EPIC-008 | Email notification for new assignments and released grades | US-022 | 6 | assignments, email, grades, queue, users, worker | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-023 | EPIC-008 | Optional deadline reminder emails | US-023 | 6 | assignments, email, queue, submissions, worker | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-024 | EPIC-009 | Responsive, low-bandwidth web interface | US-024 | 6 | spa | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-025 | EPIC-009 | WCAG 2.1 AA accessibility | US-025 | 6 | spa | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
<!-- sdlc:auto:end matrix -->
