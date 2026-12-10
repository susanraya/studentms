<!-- sdlc:auto:start adr -->
# ADR-0004: Use AWS for Cloud

Status: Accepted  
Date: 2026-12-10

## Context and Problem Statement

Which Cloud technology does the project use? Decided in architecture v2.

## Considered Options

- AWS
- Azure
- GCP

## Decision Outcome

Chosen option: AWS, because Approved stack. The ap-south-1 (Mumbai) region keeps all student data, submissions, attachments and grades inside India end to end (RDS + S3), satisfying DPDP residency without stitching providers.

## Consequences

All compute and storage must be pinned to ap-south-1; cross-region defaults must be avoided to preserve residency.
<!-- sdlc:auto:end adr -->