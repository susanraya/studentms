# Planning

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
### EPIC-001 · approved · source: planning:EPIC-001

Email-and-password authentication for the single instructor and their students, with session security stated as checkable outcomes.

Covers sign-up, sign-in, session expiry/sign-out, and password reset. Assumption: students are assumed to be adults (18+), so no verifiable parental consent flow is built; email is the only channel (no SMS).

**Related:** US-001, US-002, US-003, US-004

### EPIC-002 · approved · source: planning:EPIC-002

DPDP Act 2023 compliance: notice and consent at sign-up, withdrawal of consent, deletion requests, and data residency in India.

Assumption: all data (accounts, submissions, grades) is stored in India; students are assumed adults so no parental consent flow is included.

**Related:** US-005, US-006, US-007

### EPIC-003 · approved · source: planning:EPIC-003

The instructor sets up courses and enrols students via a join code/invite or manual roster entry.

Assumption: standalone app with no LMS/SIS integration (no LTI, OneRoster, SCORM/xAPI).

**Related:** US-008, US-009, US-010

### EPIC-004 · approved · source: planning:EPIC-004

The instructor creates and manages assignments with title, instructions, optional attachment, due date and max marks.

Assumption (open): late submissions are flagged; resubmission is allowed until the deadline.

**Related:** US-011, US-012

### EPIC-005 · approved · source: planning:EPIC-005

Students submit by uploading files (stored in Amazon S3) or typing an answer in-app, with deadline enforcement and resubmission until deadline.

Covers file uploads, typed answers, late flagging and resubmission.

**Related:** US-013, US-014, US-015, US-016

### EPIC-006 · approved · source: planning:EPIC-006

The instructor grades submissions with marks and written feedback, then releases them; each student views only their own released marks and feedback.

Covers grading, controlled release, and student viewing of results.

**Related:** US-017, US-018, US-019

### EPIC-007 · approved · source: planning:EPIC-007

Role-appropriate dashboards: the instructor sees assignments and incoming submissions; the student sees assigned and completed work.

Covers instructor and student dashboard views.

**Related:** US-020, US-021

### EPIC-008 · approved · source: planning:EPIC-008

Email is the single notification channel: new assignment posted and grade/feedback released, with optional deadline reminders.

Assumption: no SMS or other channel.

**Related:** US-022, US-023

### EPIC-009 · approved · source: planning:EPIC-009

Non-functional: the responsive web app targets WCAG 2.1 AA and works on low-bandwidth mobile connections, since many students use phones.

Assumption: responsive web only; native mobile app, exams/proctoring and plagiarism checking are out of scope.

**Related:** US-024, US-025
<!-- sdlc:auto:end narrative -->
