<!-- sdlc:auto:start adr -->
# ADR-0002: Use FastAPI 0.115 for Backend

Status: Accepted  
Date: 2026-12-10

## Context and Problem Statement

Which Backend technology does the project use? Decided in architecture v2.

## Considered Options

- FastAPI 0.115
- Django REST Framework
- Flask

## Decision Outcome

Chosen option: FastAPI 0.115, because Approved stack. A small, readable Python service covering the create/submit/grade/notify CRUD workflow; Pydantic validation enforces DPDP consent capture, password-strength rules, upload limits and deadline rules server-side.

## Consequences

Background email work must run outside the request cycle, handled here by the Redis/arq worker rather than in-process.
<!-- sdlc:auto:end adr -->