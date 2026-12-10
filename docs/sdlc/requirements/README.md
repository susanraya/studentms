# Product Requirements

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Summary

### REQ-TECH-STACK · approved · source: requirements:technology-stack

Product owner approved an exact technology stack for a lightweight CRUD assignment-submission app.

Backend: FastAPI 0.115 -- chosen for a small, readable service covering create/submit/grade/notify for one instructor and a few hundred students, with built-in request validation to enforce DPDP consent capture and deadline rules server-side. Cloud: AWS -- Mumbai (ap-south-1) region keeps all student data, submissions and grades in India to satisfy DPDP residency, and supplies storage/DB in the same region. Database: PostgreSQL 16 -- relational fit for courses/rosters/assignments/submissions, enforces data integrity for grade records, runs in Mumbai for residency. Frontend: React 19 -- mature accessibility tooling to help meet WCAG 2.1 AA, code-split lean bundles for students on patchy mobile connections. Design must follow these exactly; no substitutions.

### REQ-SERVICES · approved · source: requirements:services

Three runtime services approved: S3 for file storage, SendGrid for email, and a Redis-backed queue for background sending.

File storage -- Amazon S3 (saas; env AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY, AWS_REGION, S3_BUCKET): stores uploaded documents/PDFs/images/slides in Mumbai, keeping uploads off the app server and in India. Email -- SendGrid (saas; env SENDGRID_API_KEY): delivers new-assignment, grade-release and deadline-reminder emails with bounce handling. Queue -- Redis as a queue (container redis:7-alpine): backs background fan-out of new-assignment emails and scheduled deadline reminders for class-sized groups so instructor pages don't wait on email sending. Full API key list required: AWS_ACCESS_KEY_ID, AWS_REGION, AWS_SECRET_ACCESS_KEY, REDIS_URL, S3_BUCKET, SENDGRID_API_KEY (store only as placeholders in any docs/config samples, never literal values).

### REQ-SCOPE · approved · source: requirements:scope

Defines what is in and out of scope for this lightweight delivery.

In scope: email/password sign-in for instructor and students; assignment creation with instructions/attachment/due date/max marks; file-upload and typed-answer submissions; deadline enforcement with late flagging; resubmission until deadline; instructor grading with marks and feedback; student view of released marks/feedback; course enrolment via join code or manual roster; instructor dashboard of assignments/submissions; student dashboard of assigned/completed work; DPDP privacy notice and consent capture at sign-up; responsive low-bandwidth web UI; Amazon S3 storage for submissions/attachments. Out of scope -- not to be designed or built: automated plagiarism/similarity checking; native mobile app (iOS/Android); online exams and remote proctoring.

### REQ-FEAT-SIGNIN · approved · source: requirements:functional:Sign-in & accounts

Email/password account creation, sign-in, sign-out/session-expiry, and password reset.

Sign up with email and password: duplicate-email sign-up is refused without revealing other account details; weak passwords are rejected with guidance on which rule failed. Sign in: correct credentials reach the role-appropriate dashboard; incorrect details fail with a generic message that doesn't reveal whether the email exists. Sign out and session end: user can sign out; sessions also end after inactivity; any request after requires signing in again. Reset a forgotten password: time-limited reset link via registered email; earlier links invalidated after use; same neutral confirmation shown whether or not the email is registered.

### REQ-FEAT-PRIVACY · approved · source: requirements:functional:Privacy & consent

DPDP-aligned privacy notice, explicit opt-in consent at sign-up, and consent withdrawal/deletion rights.

Privacy notice and consent at sign-up: user shown a notice covering data collected, purpose and rights, must give explicit opt-in consent before account creation; consent event recorded with timestamp; declining means no account and no retained personal data. Withdraw consent and request deletion: signed-in user can withdraw consent or request deletion as easily as they gave consent; told what happens next and the timeframe; on action, personal data and submissions are removed or irreversibly anonymised except records the instructor must lawfully retain, which are disclosed to the user.

### REQ-FEAT-COURSES · approved · source: requirements:functional:Courses & enrolment

Instructor-created courses with join codes plus manual roster management.

Create a course and join code: instructor creates a course and gets a unique shareable join code; can regenerate or revoke so only the current code enrols. Join a course with a code: student enters a code to enrol, course then appears on dashboard; invalid/revoked/expired codes refused with a clear message. Manage the roster manually: instructor adds students by email and removes them; removed students lose access to assignments but their already-submitted work stays available to the instructor for grading records.

### REQ-FEAT-ASSIGNMENTS · approved · source: requirements:functional:Assignments

Assignment creation with validation and editable due dates/details.

Create an assignment: title, instructions, optional attachment, due date, max marks, and a chosen submission mode (file upload, typed answer, or either); required-field validation; past due dates and non-positive marks rejected; attachments stored in Amazon S3. Edit or extend an assignment: details or due date can change with existing submissions preserved; an extended due date governs late-flagging and the resubmission window for all students.

### REQ-FEAT-SUBMISSIONS · approved · source: requirements:functional:Submissions

File and typed-answer submissions with late-flagging and resubmission until deadline.

Upload a file submission: permitted type/size stored in S3 with timestamp and confirmation; disallowed type or over-size rejected with no submission recorded. Submit a typed answer: saved with timestamp and confirmation; empty answer cannot be submitted. Flag late submissions: after-due-date submissions accepted where still allowed and flagged late with submission time; before-due-date submissions marked on time. Resubmit before the deadline: latest version replaces prior and is graded; after the deadline (if no further submission allowed) resubmission is prevented with a message.

### REQ-FEAT-GRADING · approved · source: requirements:functional:Grading & feedback

Instructor grading with marks/feedback, controlled release, and student view of own results only.

Grade a submission: marks within zero to max marks plus optional written feedback; out-of-range marks rejected with valid range shown. Release grades to students: instructor controls visibility so a whole class can be graded first; until release, student sees grading pending with no marks/feedback. View released marks and feedback: once released, student sees marks out of max and any feedback; each student sees only their own marks, feedback and submissions.

### REQ-FEAT-DASHBOARDS · approved · source: requirements:functional:Dashboards

Role-specific dashboards for instructor (submission tracking) and student (work status).

Instructor dashboard: courses and assignments with counts of submissions received, ungraded count, late-flagged count; opening an assignment shows submitting students and who has not submitted. Student dashboard: assignments grouped by status -- to do (with due dates), submitted, graded -- across enrolled courses; assignments approaching/past due without a submission clearly indicated.

### REQ-FEAT-EMAIL · approved · source: requirements:functional:Email notifications

Email-only notifications for new assignments, released grades, and optional deadline reminders.

Assignment and grade emails: students notified by email when a new assignment is posted (with due date) and when their grade is released; grade emails do not expose another student's data. Optional deadline reminders: when enabled, students who have not yet submitted get a reminder before the due date; students who already submitted do not receive it.

### NFR-001 · approved · source: requirements:NFR-001

[security] Passwords are never stored in readable text.

DPDP Act 2023: reasonable security safeguards. User passwords are kept only in hashed form at sign-up and whenever a password is reset; never stored in readable text.

### NFR-002 · approved · source: requirements:NFR-002

[security] Sessions end on sign-out or after inactivity.

DPDP Act 2023: reasonable security safeguards. A signed-in session ends when the user signs out and also after a configured period of inactivity, after which any further request requires signing in again.

### NFR-003 · approved · source: requirements:NFR-003

[privacy] Sign-in/reset flows never reveal whether an email is registered.

DPDP Act 2023: data-minimisation / non-disclosure principle. Failed sign-in and password-reset flows show generic messages that do not disclose whether an email address is registered.

### NFR-004 · approved · source: requirements:NFR-004

[privacy] Students see only their own data.

DPDP Act 2023: data-principal confidentiality; typical higher-ed NFR: role-based access separating students, guardians and staff. A student can see only their own submissions, marks and feedback, and never another student's data, in any assignment view or notification.

### NFR-005 · approved · source: requirements:NFR-005

[compliance] DPDP explicit opt-in consent recorded at sign-up.

DPDP Act 2023: notice and consent. Before any personal data is processed, the user must give explicit opt-in consent to a clear privacy notice; the consent is recorded with a timestamp.

### NFR-006 · approved · source: requirements:NFR-006

[privacy] Consent withdrawal and deletion are honoured within a stated timeframe.

DPDP Act 2023: data-principal rights (withdrawal & erasure). A user can withdraw consent and request account deletion as easily as they gave it; their personal data and submissions are removed or irreversibly anonymised within the stated timeframe, except records the instructor must lawfully retain, which are disclosed to the user.

### NFR-007 · approved · source: requirements:NFR-007

[compliance] All personal data stored within an India-based AWS region.

DPDP Act 2023: data localisation / residency. All personal data, submissions, attachments and grades, including files held in Amazon S3, are stored in an India-based region (AWS Mumbai) and not moved outside India without a documented lawful basis. Target: AWS Mumbai region.

### NFR-008 · approved · source: requirements:NFR-008

[accessibility] Core flows meet WCAG 2.1 AA.

WCAG 2.1 AA: accessibility as a release gate. Core flows are keyboard operable with visible focus, provide accessible names/labels/roles for form fields, buttons, images and status messages, and meet colour-contrast requirements. Target: WCAG 2.1 AA.

### NFR-009 · approved · source: requirements:NFR-009

[usability] Responsive layout on mobile viewports.

Typical higher-ed NFR: mobile and low-bandwidth support. On a mobile-sized viewport the core flows -- view assignment, submit, view grade -- adapt their layout without horizontal scrolling and remain usable.

### NFR-010 · approved · source: requirements:NFR-010

[performance] Usable on low-bandwidth connections.

Typical higher-ed NFR: mobile and low-bandwidth support. On a low-bandwidth connection, core content and actions become usable within a reasonable time and heavy assets do not block the main flows.

### NFR-011 · approved · source: requirements:NFR-011

[scalability] Email sending for class-sized groups happens in the background.

Typical higher-ed NFR: scaling for term-start and exam peaks. New-assignment notifications and deadline reminders for a course of a few hundred students are sent in the background so the instructor's pages respond without waiting. Target: a few hundred students per course.

### NFR-012 · approved · source: requirements:NFR-012

[security] Uploads restricted by file type and size.

DPDP Act 2023: reasonable security safeguards. File submissions are restricted to permitted file types and a stated size limit; uploads that break these rules are rejected with a clear message and no submission recorded.
<!-- sdlc:auto:end narrative -->

<!-- sdlc:auto:start summary -->
**Requirements version:** v1  
**Delivery scope:** lightweight  
**Approved:** 2026-12-10

**Capabilities in scope:** Email and password sign-in for instructor and students, Assignment creation with instructions, attachment, due date, max marks, Student file upload submissions (documents, PDFs, images, slides), Typed in-app answer submissions, Deadline enforcement with late-submission flagging, Resubmission allowed until the deadline, Instructor grading with marks and written feedback, Student view of released marks and feedback, Course enrolment via join code or manual roster entry, Instructor dashboard of assignments and incoming submissions, Student dashboard of assigned and completed work, Privacy notice and consent capture at sign-up (DPDP), Responsive, low-bandwidth-friendly web interface, Amazon S3 storage for uploaded submissions and attachments

**Approved technology stack:**

| Layer | Choice | Rationale |
|---|---|---|
| backend | FastAPI | The product is a focused CRUD workflow — create assignment, submit, grade, notify — for one instructor and a few hundred students, with no heavy computation. FastAPI gives a small, readable Python service that covers exactly that, and its request validation makes the DPDP consent capture and the submission/deadline rules straightforward to enforce server-side. |
| cloud | AWS | DPDP requires the data to stay in India, and AWS's Mumbai (ap-south-1) region keeps all student data, submissions and grades inside the country. It also provides the file storage and managed database this app needs in that same region, so residency is satisfied end to end without stitching providers together. |
| database | PostgreSQL | Grades, feedback and submission records are the sensitive core here and must be stored reliably and in India. PostgreSQL handles the relational shape of courses, rosters, assignments and submissions cleanly, enforces the data integrity that grade records demand, and runs in AWS's Mumbai region to satisfy DPDP residency. |
| frontend | React | Your students will mostly reach this on phones over patchy, low-bandwidth connections, and the app must meet WCAG 2.1 AA. React is the standard choice here: its mature accessibility tooling and large component ecosystem let the build hit the AA bar without inventing it, and it can be served as a lean, code-split bundle so a submission screen loads quickly on a weak mobile link. |
<!-- sdlc:auto:end summary -->

<!-- sdlc:auto:start epics -->
## EPIC-001: Account Sign-up, Sign-in and Session Security

Email-and-password authentication for the single instructor and their students, with DPDP privacy notice and consent captured at sign-up. Session security is stated as checkable outcomes. Assumption: students are assumed to be adults (18+), so no verifiable parental consent flow is built; email is the only channel (no SMS).

### US-001: Student and instructor sign up with email and password

**Priority:** critical

> As a new user (instructor or student), I want to create an account using my email address and a password, so that I can access the application securely.

| ID | Given | When | Then |
|---|---|---|---|
| AC-001 | I am on the sign-up page | I enter a valid email address and a password that meets the stated strength rules and submit | my account is created, my password is stored only in hashed form (never in readable text), and I am signed in or prompted to verify my email |
| AC-002 | I am on the sign-up page | I enter an email that is already registered | account creation is rejected and I am told the email is already in use without revealing any other account detail |
| AC-003 | I am setting a password at sign-up | I enter a password that does not meet the stated strength rules | the account is not created and I am shown which rule failed, with the placeholder guidance such as <choose-a-strong-password> |

### US-002: Sign in with email and password

**Priority:** critical

> As a registered instructor or student, I want to sign in with my email and password, so that I can reach my courses, assignments and submissions.

| ID | Given | When | Then |
|---|---|---|---|
| AC-004 | I have a registered account | I enter my correct email and password | I am signed in and taken to my role-appropriate dashboard |
| AC-005 | I am on the sign-in page | I enter an incorrect email or password | sign-in fails with a generic message that does not reveal whether the email exists |

### US-003: Sessions expire and signing out ends access

**Priority:** high

> As a user, I want my session to end when I sign out or after a period of inactivity, so that my account cannot be used by someone else on a shared or low-bandwidth device.

| ID | Given | When | Then |
|---|---|---|---|
| AC-006 | I am signed in | I choose to sign out | my session is ended and any further request requires me to sign in again |
| AC-007 | I am signed in but inactive beyond the configured session lifetime | I next make a request | the expired session is rejected and I am required to sign in again |

### US-004: Reset a forgotten password

**Priority:** medium

> As a user who has forgotten my password, I want to reset it via my registered email, so that I can regain access without contacting the instructor.

| ID | Given | When | Then |
|---|---|---|---|
| AC-008 | I request a password reset for a registered email | I follow the time-limited link sent to that email and set a new valid password | my password is updated (stored hashed), prior reset links are invalidated, and I can sign in with the new password |
| AC-009 | I request a password reset for an email that is not registered | the request is submitted | the same neutral confirmation is shown so that registered emails are not disclosed |

## EPIC-002: Privacy, Consent and Data Rights (DPDP)

DPDP Act 2023 compliance: notice and consent at sign-up, withdrawal of consent, deletion requests, and data residency in India. Assumption: all data (accounts, submissions, grades) is stored in India; students are assumed adults so no parental consent flow is included.

### US-005: Show privacy notice and capture consent at sign-up

**Priority:** critical

> As a new user, I want to see a clear privacy notice and give explicit consent before my data is processed, so that my personal data is handled lawfully under the DPDP Act 2023.

| ID | Given | When | Then |
|---|---|---|---|
| AC-010 | I am completing sign-up | the privacy notice is displayed describing what personal data is collected, the purpose, and my rights | I must give explicit consent (an unticked opt-in action) before the account is created, and the consent event is recorded with a timestamp |
| AC-011 | I am on the sign-up page | I decline or do not give consent | the account is not created and no personal data is retained |

### US-006: Withdraw consent and request account deletion

**Priority:** high

> As a registered user, I want to withdraw my consent and request deletion of my data as easily as I gave it, so that I can exercise my DPDP data-principal rights.

| ID | Given | When | Then |
|---|---|---|---|
| AC-012 | I am signed in | I withdraw consent or request deletion of my account | the request is recorded and I am told what happens next and within what timeframe my personal data will be removed |
| AC-013 | a deletion request has been actioned | the process completes | my personal data and submissions are removed or irreversibly anonymised, except records the instructor must retain for a stated lawful purpose, which are disclosed to me |

### US-007: Data stored in India

**Priority:** high

> As a data principal (student or instructor), I want my personal data, submissions and grades to be stored within India, so that the service aligns with Indian data-residency expectations.

| ID | Given | When | Then |
|---|---|---|---|
| AC-014 | a user uploads a submission, attachment or has grades recorded | the data is persisted, including files held in Amazon S3 | it is stored in an India-based region and not moved outside India without a documented lawful basis |

## EPIC-003: Course Enrolment

The instructor sets up courses and enrols students via a join code/invite or manual roster entry. Assumption: standalone app with no LMS/SIS integration (no LTI, OneRoster, SCORM/xAPI).

### US-008: Instructor creates a course and generates a join code

**Priority:** high

> As a instructor, I want to create a course and get a shareable join code or invite, so that students can enrol themselves without manual setup.

| ID | Given | When | Then |
|---|---|---|---|
| AC-015 | I am a signed-in instructor | I create a course with a name | the course is created and a unique join code is generated that I can share |
| AC-016 | a course has a join code | I choose to regenerate or revoke the code | the previous code no longer allows enrolment and only the current code works |

### US-009: Student joins a course with a join code

**Priority:** high

> As a student, I want to enter a join code to enrol in a course, so that I can see that course's assignments.

| ID | Given | When | Then |
|---|---|---|---|
| AC-017 | I am a signed-in student with a valid join code | I submit the code | I am enrolled in the matching course and it appears on my dashboard |
| AC-018 | I enter an invalid, revoked or expired join code | I submit it | enrolment is refused with a clear message and I remain unenrolled |

### US-010: Instructor manages the roster manually

**Priority:** medium

> As a instructor, I want to add students to a course by entering their details and remove them when needed, so that I can control who is enrolled without relying only on join codes.

| ID | Given | When | Then |
|---|---|---|---|
| AC-019 | I am viewing a course roster | I add a student by email address | the student is enrolled (or invited to join by email) and appears on the roster |
| AC-020 | a student is on the roster | I remove them from the course | they lose access to that course's assignments while their already-submitted work remains available to me for grading records |

## EPIC-004: Assignment Creation and Management

The instructor creates and manages assignments. Assumption (open): an assignment has a title, instructions/description, an optional attachment, a due date and max marks; late submissions are flagged; resubmission is allowed until the deadline.

### US-011: Instructor creates an assignment

**Priority:** critical

> As a instructor, I want to create an assignment with a title, instructions, optional attachment, due date and max marks, so that students know what to do and by when.

| ID | Given | When | Then |
|---|---|---|---|
| AC-021 | I am a signed-in instructor in one of my courses | I create an assignment with a title, instructions, due date and max marks, and optionally attach a file | the assignment is saved and becomes visible to enrolled students, and any attachment is stored in Amazon S3 |
| AC-022 | I am creating an assignment | I omit a required field (title, due date or max marks) or enter a due date in the past or a non-positive max marks | the assignment is not saved and I am shown which field is invalid |
| AC-023 | I choose the submission type for an assignment | I set it to file upload, typed answer, or either | students see only the permitted submission method(s) for that assignment |

### US-012: Instructor edits or closes an assignment

**Priority:** medium

> As a instructor, I want to edit assignment details or change its due date, so that I can correct mistakes or extend time for the class.

| ID | Given | When | Then |
|---|---|---|---|
| AC-024 | an assignment exists | I edit its details and save | the updated details are shown to students and existing submissions are preserved |
| AC-025 | I extend an assignment's due date | I save the change | the new deadline governs late-flagging and the resubmission window for all students |

## EPIC-005: Student Submissions

Students submit by uploading files (documents, PDFs, images, slides) stored in Amazon S3 or by typing an answer in-app. Deadline enforcement flags late submissions; resubmission is allowed until the deadline.

### US-013: Student uploads a file submission

**Priority:** critical

> As a student, I want to upload my work as a file, so that I can submit documents, PDFs, images or slides for grading.

| ID | Given | When | Then |
|---|---|---|---|
| AC-026 | I am an enrolled student viewing a file-upload assignment | I upload a file of a permitted type and size | the file is stored in Amazon S3, the submission is recorded with a timestamp, and I see confirmation of what I submitted |
| AC-027 | I try to upload a file of a disallowed type or that exceeds the size limit | I attempt to submit | the upload is rejected with a clear message and no submission is recorded |

### US-014: Student submits a typed answer in-app

**Priority:** high

> As a student, I want to type my answer directly in the app, so that I can submit short-answer work without creating a file.

| ID | Given | When | Then |
|---|---|---|---|
| AC-028 | I am an enrolled student viewing a typed-answer assignment | I enter my answer and submit before the deadline | the answer is saved with a timestamp and I see confirmation |
| AC-029 | I am part-way through typing an answer | I submit without required content | I am prompted that an empty answer cannot be submitted |

### US-015: Late submissions are flagged

**Priority:** high

> As a instructor, I want submissions made after the due date to be clearly flagged as late, so that I can take lateness into account when grading.

| ID | Given | When | Then |
|---|---|---|---|
| AC-030 | an assignment's due date has passed | a student submits or resubmits | the submission is accepted (if the assignment still allows it) and flagged as late with the submission time |
| AC-031 | a student submits before the due date | the submission is recorded | it is marked on time and not flagged as late |

### US-016: Student resubmits before the deadline

**Priority:** medium

> As a student, I want to replace my submission until the deadline, so that I can correct or improve my work.

| ID | Given | When | Then |
|---|---|---|---|
| AC-032 | I have already submitted an assignment and the deadline has not passed | I submit again | my latest submission replaces the previous one and is the version the instructor grades |
| AC-033 | the deadline has passed and the assignment does not allow further submission | I attempt to resubmit | resubmission is prevented and I am told the deadline has passed |

## EPIC-006: Grading and Feedback

The instructor grades submissions with marks (up to the assignment's max marks) and written feedback, then releases them; each student views their own released marks and feedback.

### US-017: Instructor grades a submission

**Priority:** critical

> As a instructor, I want to record marks and written feedback for each student's submission, so that students receive an assessment of their work.

| ID | Given | When | Then |
|---|---|---|---|
| AC-034 | I am viewing a student's submission for an assignment | I enter marks within the range zero to the assignment's max marks and optional written feedback and save | the grade and feedback are stored against that submission |
| AC-035 | I enter marks above the max marks or a negative value | I try to save | the grade is not saved and I am shown the valid range |

### US-018: Instructor releases grades to students

**Priority:** high

> As a instructor, I want to control when grades and feedback become visible, so that I can grade a whole class before students see results.

| ID | Given | When | Then |
|---|---|---|---|
| AC-036 | I have graded one or more submissions | I release grades for the assignment | only then do the affected students gain access to their marks and feedback |
| AC-037 | a grade has not yet been released | the student views the assignment | the student sees that grading is pending and cannot see any marks or feedback |

### US-019: Student views released marks and feedback

**Priority:** critical

> As a student, I want to see my marks and the instructor's feedback once released, so that I understand how I did and how to improve.

| ID | Given | When | Then |
|---|---|---|---|
| AC-038 | my grade for an assignment has been released | I open that assignment | I see my marks out of the max marks and any written feedback |
| AC-039 | I am a student | I view any assignment | I can see only my own marks, feedback and submissions and never another student's |

## EPIC-007: Instructor and Student Dashboards

Role-appropriate dashboards: the instructor sees assignments and incoming submissions; the student sees assigned and completed work.

### US-020: Instructor dashboard of assignments and submissions

**Priority:** high

> As a instructor, I want a dashboard showing my assignments and incoming submissions, so that I can see what needs grading at a glance.

| ID | Given | When | Then |
|---|---|---|---|
| AC-040 | I am a signed-in instructor | I open my dashboard | I see my courses and assignments with counts of submissions received, how many are ungraded, and how many are flagged late |
| AC-041 | I open an assignment from the dashboard | it has submissions | I can see the list of submitting students and who has not yet submitted |

### US-021: Student dashboard of assigned and completed work

**Priority:** high

> As a student, I want a dashboard of my upcoming, submitted and graded assignments, so that I know what is due and what is done.

| ID | Given | When | Then |
|---|---|---|---|
| AC-042 | I am a signed-in student | I open my dashboard | I see assignments grouped by status (to do with due dates, submitted, and graded) across my enrolled courses |
| AC-043 | an assignment is approaching or past its due date and I have not submitted | I view my dashboard | its due-date status is clearly indicated |

## EPIC-008: Email Notifications

Email is the single notification channel: new assignment posted and grade/feedback released, with optional deadline reminders. Assumption: no SMS or other channel.

### US-022: Email notification for new assignments and released grades

**Priority:** high

> As a student, I want to be emailed when a new assignment is posted and when my grade is released, so that I do not miss work or results.

| ID | Given | When | Then |
|---|---|---|---|
| AC-044 | an instructor posts a new assignment in a course I am enrolled in | the assignment becomes visible | I receive an email notifying me of the new assignment and its due date |
| AC-045 | my grade for an assignment is released | the release happens | I receive an email telling me my grade and feedback are available, without exposing another student's data |

### US-023: Optional deadline reminder emails

**Priority:** low

> As a student, I want an optional reminder email before a deadline, so that I remember to submit on time.

| ID | Given | When | Then |
|---|---|---|---|
| AC-046 | deadline reminders are enabled for an assignment and I have not yet submitted | the reminder time before the due date is reached | I receive a reminder email about the upcoming deadline |
| AC-047 | I have already submitted an assignment | the reminder time is reached | I do not receive a deadline reminder for that assignment |

## EPIC-009: Accessibility, Responsive and Low-Bandwidth Experience

Non-functional: the responsive web app targets WCAG 2.1 AA and works on low-bandwidth mobile connections, since many students use phones. Assumption: responsive web only; native mobile app, exams/proctoring and plagiarism checking are out of scope.

### US-024: Responsive, low-bandwidth web interface

**Priority:** high

> As a student on a phone with a slow connection, I want the app to work well on small screens and low bandwidth, so that I can view and submit work without a fast connection or a native app.

| ID | Given | When | Then |
|---|---|---|---|
| AC-048 | I open the app on a mobile-sized viewport | I navigate the core flows (view assignment, submit, view grade) | the layout adapts without horizontal scrolling and remains usable |
| AC-049 | I am on a low-bandwidth connection | a page loads | core content and actions are usable within a reasonable time and heavy assets do not block the main flows |

### US-025: WCAG 2.1 AA accessibility

**Priority:** high

> As a user relying on assistive technology, I want the interface to meet WCAG 2.1 AA, so that I can use the app regardless of disability.

| ID | Given | When | Then |
|---|---|---|---|
| AC-050 | I navigate the core flows using only a keyboard | I move through forms and controls | all interactive elements are reachable, have visible focus, and can be operated without a mouse |
| AC-051 | I use a screen reader | I encounter form fields, buttons, images and status messages | they have accessible names, labels and roles, and colour contrast meets WCAG 2.1 AA |
<!-- sdlc:auto:end epics -->
