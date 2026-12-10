<!-- sdlc:auto:start adr -->
# ADR-0001: Use React 19 for Frontend

Status: Accepted  
Date: 2026-12-10

## Context and Problem Statement

Which Frontend technology does the project use? Decided in architecture v2.

## Considered Options

- React 19
- Vue
- Svelte

## Decision Outcome

Chosen option: React 19, because Approved stack. Served as a code-split Vite SPA so submission and grade screens load fast on weak mobile links; its mature accessibility tooling helps hit WCAG 2.1 AA for the core flows. Reads the API base URL from VITE_API_BASE_URL and sends Authorization: Bearer on every call.

## Consequences

A SPA needs deliberate bundle-size discipline and semantic markup/ARIA review to meet the low-bandwidth and WCAG AA gates; these are build-time practices, not framework features.
<!-- sdlc:auto:end adr -->