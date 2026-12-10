# API Reference

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start endpoints -->
| Method | Path | Handler | Source | Summary |
|---|---|---|---|---|
| POST | /auth/login | login | `backend/app/auth.py:130` | — |
| GET | /auth/me | me | `backend/app/auth.py:138` | — |
| GET | /health | health | `backend/app/main.py:88` | Liveness probe, and the only route here that is not a stub. |
<!-- sdlc:auto:end endpoints -->

<!-- sdlc:auto:start drift -->
**Designed but missing:**

- DELETE /courses/{id}/roster/{student_id}
- GET /assignments/{id}/grade
- GET /assignments/{id}/submissions
- GET /courses/{id}/roster
- GET /dashboard/instructor
- GET /dashboard/student
- PATCH /assignments/{id}
- POST /account/deletion-request
- POST /assignments/{id}/release
- POST /assignments/{id}/submissions
- POST /auth/logout
- POST /auth/password-reset/confirm
- POST /auth/password-reset/request
- POST /auth/signup
- POST /consent/withdraw
- POST /courses
- POST /courses/join
- POST /courses/{id}/assignments
- POST /courses/{id}/join-code
- POST /courses/{id}/roster
- POST /submissions/{id}/grade

**Code only:**

- GET /auth/me
<!-- sdlc:auto:end drift -->

<!-- sdlc:auto:start source -->
Generated from commit `1f7e201`
<!-- sdlc:auto:end source -->
