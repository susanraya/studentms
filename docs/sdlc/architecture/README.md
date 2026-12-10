# Architecture

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Overview

### ARCH-COMP-SPA · approved · source: architecture:components.spa

React 19 SPA for students and the instructor covering sign-in, dashboards, course/assignment management, submissions, grading and released marks.

Responsive, low-bandwidth-friendly, targets WCAG 2.1 AA. Reads API base URL from VITE_API_BASE_URL and sends Authorization: Bearer <token> on every API call.

### ARCH-COMP-API · approved · source: architecture:components.api

FastAPI 0.115 service exposing auth, consent, courses, enrolment, assignments, submissions, grading and dashboard endpoints.

Enforces role-based access, deadline/late rules, password hashing, opaque-token sessions, upload validation and DPDP consent capture; enqueues notification jobs onto the Redis queue.

**Related:** ARCH-COMP-SPA, ARCH-COMP-DB, ARCH-COMP-QUEUE

### ARCH-COMP-WORKER · approved · source: architecture:components.worker

Python arq background worker, run on the FastAPI codebase, consuming the Redis queue to send notification emails.

Sends SendGrid emails for new assignments, released grades and scheduled deadline reminders, decoupled so instructor-facing pages are not blocked by email sends.

**Related:** ARCH-COMP-QUEUE, ARCH-COMP-EMAIL

### ARCH-COMP-DB · approved · source: architecture:components.db

PostgreSQL 16 stores users, consent records, sessions, courses, rosters, assignments, submission metadata, grades and audit fields.

Chosen to reliably enforce relational integrity for grade records and keep data within India.

**Related:** ARCH-DATA-MODEL

### ARCH-COMP-S3 · approved · source: architecture:components.object_store

Amazon S3 in ap-south-1 (Mumbai) stores uploaded submission files and assignment attachments.

Kept in the Mumbai region to satisfy DPDP data-residency requirements and to keep upload/download traffic off the app server.

**Related:** ARCH-COMP-API

### ARCH-COMP-QUEUE · approved · source: architecture:components.queue

Redis 7-backed queue for fan-out assignment emails, grade-release emails and timed deadline reminders.

Decouples notification dispatch from the request/response path of the API.

**Related:** ARCH-COMP-API, ARCH-COMP-WORKER

### ARCH-COMP-EMAIL · approved · source: architecture:components.email

SendGrid provides transactional email delivery with bounce handling.

Used for assignment notifications, grade-release notifications and password-reset links.

**Related:** ARCH-COMP-WORKER

### ARCH-FLOW-SIGNUP-CONSENT · approved · source: architecture:critical_paths.Sign-up with DPDP consent

New user views the privacy notice, gives explicit opt-in consent, and the account is created only after consent is recorded with a timestamp.

Password is stored hashed; duplicate email is rejected without disclosing that the email already exists, to avoid account enumeration.

**Related:** ARCH-COMP-API, ARCH-COMP-DB

### ARCH-FLOW-LOGIN-SESSION · approved · source: architecture:critical_paths.Sign-in with opaque-token session

Registered user signs in; on success an opaque session token is returned in the response body and stored client-side.

Failures return a generic message to avoid disclosing which credential was wrong. Sessions expire on inactivity and are revoked on sign-out.

**Related:** ARCH-COMP-API, ARCH-COMP-DB

### ARCH-FLOW-SUBMISSION-DEADLINE · approved · source: architecture:critical_paths.File submission with deadline check

Enrolled student uploads a permitted file; the API validates type and size, stores it in S3, and records submission metadata with timestamp.

Submission is flagged late if past the due date, and is marked as the latest version replacing earlier ones when made before the deadline.

**Related:** ARCH-COMP-API, ARCH-COMP-S3, ARCH-COMP-DB

### ARCH-FLOW-GRADE-RELEASE · approved · source: architecture:critical_paths.Grade release with notification

Instructor grades a submission within the valid range, then releases grades for the assignment.

Only after release do students see marks and receive a SendGrid email via the background queue; access is scoped so no student sees another student's data.

**Related:** ARCH-COMP-API, ARCH-COMP-DB, ARCH-COMP-QUEUE, ARCH-COMP-EMAIL

### ARCH-DATA-MODEL · approved · source: architecture:entities

Relational data model covering identity/consent, course/roster, assignment/submission, and grading domains.

Entities: users (id, email, password_hash, full_name, role, is_active, created_at, anonymised_at); consent_records (user_id, notice_version, consented_at, withdrawn_at); deletion_requests (user_id, requested_at, status, completed_at, retained_records_note); sessions (user_id, token_hash, created_at, last_active_at, expires_at, revoked_at); password_resets (user_id, token_hash, expires_at, used_at); courses (instructor_id, name, join_code, join_code_active, created_at); enrollments (course_id, student_id, status, enrolled_at, removed_at); assignments (course_id, title, instructions, attachment_s3_key, submission_type, due_date, max_marks, reminders_enabled, created_at); submissions (assignment_id, student_id, submission_type, text_answer, file_s3_key, file_name, submitted_at, is_late, is_latest); grades (submission_id, marks, feedback, graded_by, graded_at, released_at); grade_audit (grade_id, actor_id, action, old_marks, new_marks, occurred_at).

**Related:** ARCH-COMP-DB

### ARCH-API-AUTH · approved · source: architecture:endpoints (auth, consent, account)

Authentication, consent and account-lifecycle endpoints.

POST /auth/signup (DPDP consent capture, password strength, duplicate email rejected without disclosure, hashed password); POST /auth/login (opaque token in body, generic failure message); POST /auth/logout (revoke session); POST /auth/password-reset/request (neutral confirmation regardless of registration); POST /auth/password-reset/confirm (invalidates prior reset links); POST /consent/withdraw (records withdrawal event, informs user of next steps/timeframe); POST /account/deletion-request (records request, discloses lawfully retained records).

**Related:** ARCH-FLOW-SIGNUP-CONSENT, ARCH-FLOW-LOGIN-SESSION

### ARCH-API-COURSES · approved · source: architecture:endpoints (courses, enrollment, roster)

Course creation, join-code management and roster endpoints.

POST /courses (create course, unique join code); POST /courses/{id}/join-code (regenerate/revoke so only current code works); POST /courses/join (student enrols via join code, invalid/revoked codes refused); GET /courses/{id}/roster (instructor view); POST /courses/{id}/roster (add student by email); DELETE /courses/{id}/roster/{student_id} (remove student - access lost but submitted work retained for grading records).

### ARCH-API-ASSIGNMENTS · approved · source: architecture:endpoints (assignments, submissions)

Assignment authoring and student submission endpoints.

POST /courses/{id}/assignments (title, instructions, optional attachment to S3, due date, max marks, submission type; validates fields, rejects past due date and non-positive marks; enqueues new-assignment emails); PATCH /assignments/{id} (edit/extend due date, preserves submissions, new deadline governs late-flagging/resubmission, reschedules reminders); POST /assignments/{id}/submissions (file or typed answer, validated and stored, late-flagged if past due, replaces prior latest submission if before deadline); GET /assignments/{id}/submissions (instructor sees all incl. non-submitters; students see only their own).

**Related:** ARCH-FLOW-SUBMISSION-DEADLINE

### ARCH-API-GRADING · approved · source: architecture:endpoints (grading)

Grading and grade-release endpoints.

POST /submissions/{id}/grade (marks within 0..max_marks, optional feedback, rejects out-of-range, writes grade_audit entry); POST /assignments/{id}/release (releases grades, only then visible to students, enqueues per-student grade emails); GET /assignments/{id}/grade (student sees own released marks/feedback, pending state if not released, never another student's data).

**Related:** ARCH-FLOW-GRADE-RELEASE

### ARCH-API-DASHBOARD · approved · source: architecture:endpoints (dashboards)

Instructor and student dashboard read endpoints.

GET /dashboard/instructor (courses and assignments with counts of submissions received, ungraded and late-flagged); GET /dashboard/student (assignments grouped by status - to do with due dates, submitted, graded - across enrolled courses).

### ARCH-DEPLOY-TOPOLOGY · approved · source: architecture:deployment_nodes

All runtime nodes are placed in AWS ap-south-1 (Mumbai) except the SendGrid SaaS API.

Web SPA Host: S3 static website/static host. API Service: FastAPI 0.115 on Uvicorn container. Notification Worker: Python arq worker container. PostgreSQL: Amazon RDS PostgreSQL 16. Redis: redis:7-alpine container. S3 Bucket: Amazon S3 object storage. SendGrid: external SaaS API for email delivery.

**Related:** ARCH-COMP-SPA, ARCH-COMP-API, ARCH-COMP-WORKER, ARCH-COMP-DB, ARCH-COMP-QUEUE, ARCH-COMP-S3, ARCH-COMP-EMAIL

### ARCH-TECH-FRONTEND · approved · source: architecture:technology_decisions.Frontend

React 19 chosen over Vue and Svelte for the frontend.

Served as a code-split Vite SPA so submission and grade screens load fast on weak mobile links; mature accessibility tooling helps hit WCAG 2.1 AA for core flows. Reads API base URL from VITE_API_BASE_URL and sends Authorization: Bearer on every call.

**Related:** ARCH-COMP-SPA

### ARCH-TECH-BACKEND · approved · source: architecture:technology_decisions.Backend

FastAPI 0.115 chosen over Django REST Framework and Flask for the backend.

A small, readable Python service covering the create/submit/grade/notify CRUD workflow; Pydantic validation enforces DPDP consent capture, password-strength rules, upload limits and deadline rules server-side.

**Related:** ARCH-COMP-API

### ARCH-TECH-DB · approved · source: architecture:technology_decisions.Database

PostgreSQL 16 chosen over MySQL and SQLite for the database.

Cleanly models courses, rosters, assignments, submissions and grades, and enforces the integrity grade records demand; runs on RDS in Mumbai for DPDP residency with encryption at rest and a tamper-evident grade_audit trail.

**Related:** ARCH-COMP-DB

### ARCH-TECH-CLOUD · approved · source: architecture:technology_decisions.Cloud

AWS chosen over Azure and GCP as the cloud provider.

The ap-south-1 (Mumbai) region keeps all student data, submissions, attachments and grades inside India end to end (RDS + S3), satisfying DPDP residency without stitching providers.

**Related:** ARCH-COMP-DB, ARCH-COMP-S3
<!-- sdlc:auto:end narrative -->

<!-- sdlc:auto:start building-blocks -->
## Building Block View

| ID | Name | Technology | Responsibility | Depends on |
|---|---|---|---|---|
| spa | Student/Instructor Web App | React 19 | React SPA for sign-in, dashboards, course/assignment management, submissions, grading and viewing released marks; responsive, low-bandwidth and WCAG 2.1 AA accessible; reads API base URL from VITE_API_BASE_URL and sends Authorization: Bearer <token> on every call. | api |
| api | studentms API | FastAPI 0.115 | FastAPI service exposing auth, consent, courses, enrolment, assignments, submissions, grading and dashboard endpoints; enforces role-based access, deadline/late rules, password hashing, opaque-token sessions, upload validation and DPDP consent capture; enqueues notification jobs. | db, object_store, queue |
| worker | Notification Worker | Python (arq) on FastAPI codebase | Background worker that consumes the Redis queue and sends SendGrid emails for new assignments, released grades and scheduled deadline reminders without blocking instructor pages. | queue, db, email |
| db | PostgreSQL Database | PostgreSQL 16 | Stores users, consent records, sessions, courses, rosters, assignments, submission metadata, grades and audit fields reliably within India; enforces relational integrity for grade records. | — |
| object_store | Submission & Attachment Storage | Amazon S3 (ap-south-1) | Object storage for uploaded submission files and assignment attachments, kept in the Mumbai region to satisfy DPDP residency and keep uploads/downloads off the app server. | — |
| queue | Background Job Queue | Redis 7 | Redis-backed queue for fan-out assignment emails, grade-release emails and timed deadline reminders. | — |
| email | Email Delivery | SendGrid | Transactional email delivery with bounce handling for notifications and password-reset links. | — |

```mermaid
graph TD
  c_spa["Student/Instructor Web App"]
  c_api["studentms API"]
  c_worker["Notification Worker"]
  c_db["PostgreSQL Database"]
  c_object_store["Submission & Attachment Storage"]
  c_queue["Background Job Queue"]
  c_email["Email Delivery"]
  c_spa --> c_api
  c_api --> c_db
  c_api --> c_object_store
  c_api --> c_queue
  c_worker --> c_queue
  c_worker --> c_db
  c_worker --> c_email
```
<!-- sdlc:auto:end building-blocks -->

<!-- sdlc:auto:start runtime -->
## Runtime View

### Sign-up with DPDP consent

New user views the privacy notice, gives explicit opt-in consent, and the account is created only after consent is recorded with a timestamp. Password is stored hashed; duplicate email is rejected without disclosure.

- **Components:** spa, api, db
- **Modules:** auth, consent, users
- **Key functions:** register_user(email, password, consent_given, notice_version), hash_password(password), record_consent(user_id, notice_version), is_email_taken(email)

```mermaid
sequenceDiagram
  participant U as User
  participant S as SPA
  participant A as API
  participant D as DB
  U->>S: View privacy notice and opt in
  S->>A: POST /auth/signup with consent flag
  A->>A: Validate password strength and consent
  A->>D: Check email uniqueness
  A->>A: Hash password
  A->>D: Create user and consent record with timestamp
  A-->>S: 201 with opaque session token
  S->>S: Store token for Bearer header
```

### Sign-in with opaque-token session

Registered user signs in; on success an opaque session token is returned in the response body and stored client-side. Failures return a generic message. Sessions expire on inactivity and are revoked on sign-out.

- **Components:** spa, api, db
- **Modules:** auth, sessions
- **Key functions:** authenticate(email, password), create_session(user_id), verify_bearer_token(token), revoke_session(token)

```mermaid
sequenceDiagram
  participant U as User
  participant S as SPA
  participant A as API
  participant D as DB
  U->>S: Enter email and password
  S->>A: POST /auth/login
  A->>D: Load user and verify password hash
  A->>D: Create session with expiry
  A-->>S: 200 token in body and role
  S->>A: Subsequent calls with Authorization Bearer token
  A->>D: Validate token not expired or revoked
```

### File submission with deadline check

Enrolled student uploads a permitted file; the API validates type and size, stores the file in S3, records submission metadata with timestamp, flags late if past due date, and marks it the latest version replacing earlier ones before the deadline.

- **Components:** spa, api, object_store, db
- **Modules:** submissions, storage, assignments
- **Key functions:** validate_upload(file, allowed_types, max_size), put_object_s3(bucket, key, file), record_submission(assignment_id, student_id, s3_key, submitted_at), evaluate_late(due_date, submitted_at), mark_latest(assignment_id, student_id)

```mermaid
sequenceDiagram
  participant St as Student
  participant S as SPA
  participant A as API
  participant O as S3
  participant D as DB
  St->>S: Choose file and submit
  S->>A: POST /assignments/{id}/submissions multipart
  A->>A: Validate file type and size
  A->>A: Check enrolment and submission window
  A->>O: Upload file to Mumbai bucket
  A->>D: Record submission late flag and set latest
  A-->>S: 201 confirmation of what was submitted
```

### Grade release with notification

Instructor grades a submission within the valid range, then releases grades for the assignment; only then do students see marks and receive a SendGrid email via the background queue, scoped so no student sees another's data.

- **Components:** spa, api, db, queue, worker, email
- **Modules:** grading, notifications
- **Key functions:** save_grade(submission_id, marks, feedback), validate_marks(marks, max_marks), release_assignment_grades(assignment_id), enqueue_grade_emails(assignment_id), send_grade_email(student_id)

```mermaid
sequenceDiagram
  participant I as Instructor
  participant S as SPA
  participant A as API
  participant D as DB
  participant Q as Redis Queue
  participant W as Worker
  participant E as SendGrid
  I->>S: Enter marks and feedback then release
  S->>A: POST /assignments/{id}/release
  A->>D: Validate range and mark grades released
  A->>Q: Enqueue per-student grade emails
  A-->>S: 200 released
  W->>Q: Pull job
  W->>D: Load student grade only
  W->>E: Send grade available email
```
<!-- sdlc:auto:end runtime -->

<!-- sdlc:auto:start deployment-view -->
## Deployment View

| Name | Service | Runtime | Scaling | Environment |
|---|---|---|---|---|
| Web SPA Host | React SPA static hosting | S3 static website / static host in ap-south-1 | CDN/static, code-split low-bandwidth bundle | dev |
| API Service | studentms API | FastAPI 0.115 on Python (Uvicorn container) in ap-south-1 | 1-2 instances, scale on term/exam peaks | dev |
| Notification Worker | Background worker | Python arq worker container in ap-south-1 | 1 instance, concurrency for class-sized fan-out | dev |
| PostgreSQL | Managed relational database | Amazon RDS PostgreSQL 16 in ap-south-1 (Mumbai) | Single instance dev, encrypted at rest | dev |
| Redis | Job queue | redis:7-alpine container in ap-south-1 | Single instance | dev |
| S3 Bucket | Object storage | Amazon S3 in ap-south-1 (Mumbai) | Managed, encrypted at rest | dev |
| SendGrid | Email delivery | SendGrid SaaS API | Managed | dev |

| Source | Target | Protocol |
|---|---|---|
| Web SPA Host | API Service | HTTPS |
| API Service | PostgreSQL | TLS/PostgreSQL |
| API Service | S3 Bucket | HTTPS |
| API Service | Redis | TCP/Redis |
| Notification Worker | Redis | TCP/Redis |
| Notification Worker | PostgreSQL | TLS/PostgreSQL |
| Notification Worker | SendGrid | HTTPS |

```mermaid
graph LR
  n_Web_SPA_Host["Web SPA Host<br/>React SPA static hosting"]
  n_API_Service["API Service<br/>studentms API"]
  n_Notification_Worker["Notification Worker<br/>Background worker"]
  n_PostgreSQL["PostgreSQL<br/>Managed relational database"]
  n_Redis["Redis<br/>Job queue"]
  n_S3_Bucket["S3 Bucket<br/>Object storage"]
  n_SendGrid["SendGrid<br/>Email delivery"]
  n_Web_SPA_Host -->|"HTTPS"| n_API_Service
  n_API_Service -->|"TLS/PostgreSQL"| n_PostgreSQL
  n_API_Service -->|"HTTPS"| n_S3_Bucket
  n_API_Service -->|"TCP/Redis"| n_Redis
  n_Notification_Worker -->|"TCP/Redis"| n_Redis
  n_Notification_Worker -->|"TLS/PostgreSQL"| n_PostgreSQL
  n_Notification_Worker -->|"HTTPS"| n_SendGrid
```
<!-- sdlc:auto:end deployment-view -->

<!-- sdlc:auto:start decisions -->
## Architecture Decisions

| Layer | Choice | ADR |
|---|---|---|
| Frontend | React 19 | [ADR-0001](adr/frontend.md) |
| Backend | FastAPI 0.115 | [ADR-0002](adr/backend.md) |
| Database | PostgreSQL 16 | [ADR-0003](adr/database.md) |
| Cloud | AWS | [ADR-0004](adr/cloud.md) |
<!-- sdlc:auto:end decisions -->

<!-- sdlc:auto:start links -->
## Related Documents

- [Data Model](data-model.md)
- [API Specification](api/openapi.yaml)
- [Architecture Decision Records](adr/README.md)
<!-- sdlc:auto:end links -->
