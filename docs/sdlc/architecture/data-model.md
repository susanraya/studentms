# Data Model

<!-- sdlc:auto:start entities -->
### users

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid | True | — | False |
| email | citext | False | — | False |
| password_hash | text | False | — | False |
| full_name | text | False | — | True |
| role | text | False | — | False |
| is_active | boolean | False | — | False |
| created_at | timestamptz | False | — | False |
| anonymised_at | timestamptz | False | — | True |

### consent_records

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid | True | — | False |
| user_id | uuid | False | users.id | False |
| notice_version | text | False | — | False |
| consented_at | timestamptz | False | — | False |
| withdrawn_at | timestamptz | False | — | True |

### deletion_requests

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid | True | — | False |
| user_id | uuid | False | users.id | False |
| requested_at | timestamptz | False | — | False |
| status | text | False | — | False |
| completed_at | timestamptz | False | — | True |
| retained_records_note | text | False | — | True |

### sessions

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid | True | — | False |
| user_id | uuid | False | users.id | False |
| token_hash | text | False | — | False |
| created_at | timestamptz | False | — | False |
| last_active_at | timestamptz | False | — | False |
| expires_at | timestamptz | False | — | False |
| revoked_at | timestamptz | False | — | True |

### password_resets

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid | True | — | False |
| user_id | uuid | False | users.id | False |
| token_hash | text | False | — | False |
| expires_at | timestamptz | False | — | False |
| used_at | timestamptz | False | — | True |

### courses

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid | True | — | False |
| instructor_id | uuid | False | users.id | False |
| name | text | False | — | False |
| join_code | text | False | — | True |
| join_code_active | boolean | False | — | False |
| created_at | timestamptz | False | — | False |

### enrollments

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid | True | — | False |
| course_id | uuid | False | courses.id | False |
| student_id | uuid | False | users.id | False |
| status | text | False | — | False |
| enrolled_at | timestamptz | False | — | False |
| removed_at | timestamptz | False | — | True |

### assignments

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid | True | — | False |
| course_id | uuid | False | courses.id | False |
| title | text | False | — | False |
| instructions | text | False | — | True |
| attachment_s3_key | text | False | — | True |
| submission_type | text | False | — | False |
| due_date | timestamptz | False | — | False |
| max_marks | numeric | False | — | False |
| reminders_enabled | boolean | False | — | False |
| created_at | timestamptz | False | — | False |

### submissions

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid | True | — | False |
| assignment_id | uuid | False | assignments.id | False |
| student_id | uuid | False | users.id | False |
| submission_type | text | False | — | False |
| text_answer | text | False | — | True |
| file_s3_key | text | False | — | True |
| file_name | text | False | — | True |
| submitted_at | timestamptz | False | — | False |
| is_late | boolean | False | — | False |
| is_latest | boolean | False | — | False |

### grades

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid | True | — | False |
| submission_id | uuid | False | submissions.id | False |
| marks | numeric | False | — | False |
| feedback | text | False | — | True |
| graded_by | uuid | False | users.id | False |
| graded_at | timestamptz | False | — | False |
| released_at | timestamptz | False | — | True |

### grade_audit

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid | True | — | False |
| grade_id | uuid | False | grades.id | False |
| actor_id | uuid | False | users.id | False |
| action | text | False | — | False |
| old_marks | numeric | False | — | True |
| new_marks | numeric | False | — | True |
| occurred_at | timestamptz | False | — | False |
<!-- sdlc:auto:end entities -->

<!-- sdlc:auto:start relationships -->
| Source | Target | Type |
|---|---|---|
| users | consent_records | one-to-many |
| users | deletion_requests | one-to-many |
| users | sessions | one-to-many |
| users | password_resets | one-to-many |
| users | courses | one-to-many |
| courses | enrollments | one-to-many |
| users | enrollments | one-to-many |
| courses | assignments | one-to-many |
| assignments | submissions | one-to-many |
| users | submissions | one-to-many |
| submissions | grades | one-to-one |
| grades | grade_audit | one-to-many |
<!-- sdlc:auto:end relationships -->

<!-- sdlc:auto:start er-diagram -->
```mermaid
erDiagram
  users {
    uuid id PK
    citext email
    text password_hash
    text full_name
    text role
    boolean is_active
    timestamptz created_at
    timestamptz anonymised_at
  }
  consent_records {
    uuid id PK
    uuid user_id FK
    text notice_version
    timestamptz consented_at
    timestamptz withdrawn_at
  }
  deletion_requests {
    uuid id PK
    uuid user_id FK
    timestamptz requested_at
    text status
    timestamptz completed_at
    text retained_records_note
  }
  sessions {
    uuid id PK
    uuid user_id FK
    text token_hash
    timestamptz created_at
    timestamptz last_active_at
    timestamptz expires_at
    timestamptz revoked_at
  }
  password_resets {
    uuid id PK
    uuid user_id FK
    text token_hash
    timestamptz expires_at
    timestamptz used_at
  }
  courses {
    uuid id PK
    uuid instructor_id FK
    text name
    text join_code
    boolean join_code_active
    timestamptz created_at
  }
  enrollments {
    uuid id PK
    uuid course_id FK
    uuid student_id FK
    text status
    timestamptz enrolled_at
    timestamptz removed_at
  }
  assignments {
    uuid id PK
    uuid course_id FK
    text title
    text instructions
    text attachment_s3_key
    text submission_type
    timestamptz due_date
    numeric max_marks
    boolean reminders_enabled
    timestamptz created_at
  }
  submissions {
    uuid id PK
    uuid assignment_id FK
    uuid student_id FK
    text submission_type
    text text_answer
    text file_s3_key
    text file_name
    timestamptz submitted_at
    boolean is_late
    boolean is_latest
  }
  grades {
    uuid id PK
    uuid submission_id FK
    numeric marks
    text feedback
    uuid graded_by FK
    timestamptz graded_at
    timestamptz released_at
  }
  grade_audit {
    uuid id PK
    uuid grade_id FK
    uuid actor_id FK
    text action
    numeric old_marks
    numeric new_marks
    timestamptz occurred_at
  }
  users ||--o{ consent_records : "one-to-many"
  users ||--o{ deletion_requests : "one-to-many"
  users ||--o{ sessions : "one-to-many"
  users ||--o{ password_resets : "one-to-many"
  users ||--o{ courses : "one-to-many"
  courses ||--o{ enrollments : "one-to-many"
  users ||--o{ enrollments : "one-to-many"
  courses ||--o{ assignments : "one-to-many"
  assignments ||--o{ submissions : "one-to-many"
  users ||--o{ submissions : "one-to-many"
  submissions ||--|| grades : "one-to-one"
  grades ||--o{ grade_audit : "one-to-many"
```
<!-- sdlc:auto:end er-diagram -->
