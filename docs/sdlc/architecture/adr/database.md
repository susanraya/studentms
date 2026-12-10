<!-- sdlc:auto:start adr -->
# ADR-0003: Use PostgreSQL 16 for Database

Status: Accepted  
Date: 2026-12-10

## Context and Problem Statement

Which Database technology does the project use? Decided in architecture v2.

## Considered Options

- PostgreSQL 16
- MySQL
- SQLite

## Decision Outcome

Chosen option: PostgreSQL 16, because Approved stack. Cleanly models courses, rosters, assignments, submissions and grades and enforces the integrity grade records demand; runs on RDS in Mumbai for DPDP residency with encryption at rest and a tamper-evident grade_audit trail.

## Consequences

Relational schema needs migrations (alembic) as assignment/submission rules evolve; acceptable for this scope.
<!-- sdlc:auto:end adr -->