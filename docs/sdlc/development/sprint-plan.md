# Sprint Plan

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start sprints -->
## Sprint 1: Sprint 1

Account creation, sign-in, session security, consent capture and confirmed India data residency

Capacity: 20 points · Committed: 19

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-001 | Story | Student and instructor sign up with email and password | 5 | backend-agent | — |
| US-002 | Story | Sign in with email and password | 3 | backend-agent | US-001 |
| US-003 | Story | Sessions expire and signing out ends access | 5 | backend-agent | US-002 |
| US-005 | Story | Show privacy notice and capture consent at sign-up | 3 | backend-agent | US-001 |
| US-007 | Story | Data stored in India | 3 | devops-agent | — |

## Sprint 2: Sprint 2

Password reset, consent withdrawal/deletion, course creation and join-code enrolment

Capacity: 20 points · Committed: 18

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-004 | Story | Reset a forgotten password | 5 | backend-agent | US-001 |
| US-006 | Story | Withdraw consent and request account deletion | 5 | backend-agent | US-005 |
| US-008 | Story | Instructor creates a course and generates a join code | 5 | backend-agent | US-002 |
| US-009 | Story | Student joins a course with a join code | 3 | backend-agent | US-008 |

## Sprint 3: Sprint 3

Roster management and assignment creation/editing

Capacity: 20 points · Committed: 17

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-010 | Story | Instructor manages the roster manually | 3 | backend-agent | US-008 |
| US-011 | Story | Instructor creates an assignment | 8 | backend-agent | US-008 |
| ↳ US-011-T1 | Task | Add assignments schema and migration | — | backend-agent | — |
| ↳ US-011-T2 | Task | Implement assignment creation endpoint with validation and S3 attachment upload | — | backend-agent | — |
| ↳ US-011-T3 | Task | Build assignment creation form | — | frontend-agent | — |
| ↳ US-011-T4 | Task | Add validation test suite for assignment creation | — | qa-agent | — |
| US-012 | Story | Instructor edits or closes an assignment | 3 | backend-agent | US-011 |
| US-014 | Story | Student submits a typed answer in-app | 3 | backend-agent | US-011 |

## Sprint 4: Sprint 4

Student submission flows (file + typed), late flagging, resubmission and grading

Capacity: 20 points · Committed: 19

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-013 | Story | Student uploads a file submission | 8 | backend-agent | US-011 |
| ↳ US-013-T1 | Task | Implement S3 upload integration with type/size validation | — | backend-agent | — |
| ↳ US-013-T2 | Task | Implement file submission endpoint and timestamped recording | — | backend-agent | — |
| ↳ US-013-T3 | Task | Build student file upload screen | — | frontend-agent | — |
| ↳ US-013-T4 | Task | Add upload rejection test suite | — | qa-agent | — |
| US-015 | Story | Late submissions are flagged | 3 | backend-agent | US-013, US-014 |
| US-016 | Story | Student resubmits before the deadline | 3 | backend-agent | US-013, US-014, US-015 |
| US-017 | Story | Instructor grades a submission | 5 | backend-agent | US-013, US-014 |

## Sprint 5: Sprint 5

Grade release, student grade view, instructor and student dashboards

Capacity: 20 points · Committed: 16

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-018 | Story | Instructor releases grades to students | 3 | backend-agent | US-017 |
| US-019 | Story | Student views released marks and feedback | 3 | backend-agent | US-018 |
| US-020 | Story | Instructor dashboard of assignments and submissions | 5 | backend-agent | US-011, US-013, US-015, US-017 |
| US-021 | Story | Student dashboard of assigned and completed work | 5 | backend-agent | US-011, US-013, US-017, US-018 |

## Sprint 6: Sprint 6

Email notifications and responsive/accessible UI polish

Capacity: 20 points · Committed: 20

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-022 | Story | Email notification for new assignments and released grades | 5 | integration-agent | US-011, US-018 |
| US-023 | Story | Optional deadline reminder emails | 5 | integration-agent | US-022 |
| US-024 | Story | Responsive, low-bandwidth web interface | 5 | frontend-agent | US-011, US-013, US-019 |
| US-025 | Story | WCAG 2.1 AA accessibility | 5 | frontend-agent | US-011, US-013, US-019 |

## Unscheduled

_Nothing unscheduled._
<!-- sdlc:auto:end sprints -->
