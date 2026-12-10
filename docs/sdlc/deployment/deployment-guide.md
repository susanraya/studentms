# Deployment Guide

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start how-it-deploys -->
Pushes to `main` run `.github/workflows/deploy.yml`, which builds the API image (if there is a backend) and deploys the SPA to AWS Amplify. Commits touching only `docs/sdlc/**` don't deploy. Deployments can also be started from the platform's Deployment tab.
<!-- sdlc:auto:end how-it-deploys -->

<!-- sdlc:auto:start environments -->
| Name | Service | Runtime | Scaling | Environment |
|---|---|---|---|---|
| Web SPA Host | React SPA static hosting | S3 static website / static host in ap-south-1 | CDN/static, code-split low-bandwidth bundle | dev |
| API Service | studentms API | FastAPI 0.115 on Python (Uvicorn container) in ap-south-1 | 1-2 instances, scale on term/exam peaks | dev |
| Notification Worker | Background worker | Python arq worker container in ap-south-1 | 1 instance, concurrency for class-sized fan-out | dev |
| PostgreSQL | Managed relational database | Amazon RDS PostgreSQL 16 in ap-south-1 (Mumbai) | Single instance dev, encrypted at rest | dev |
| Redis | Job queue | redis:7-alpine container in ap-south-1 | Single instance | dev |
| S3 Bucket | Object storage | Amazon S3 in ap-south-1 (Mumbai) | Managed, encrypted at rest | dev |
| SendGrid | Email delivery | SendGrid SaaS API | Managed | dev |
<!-- sdlc:auto:end environments -->

<!-- sdlc:auto:start live -->
**Frontend URL:** https://p0c42cfc83701.dshared.amplifyapp.local

**Backend URL:** https://0c42cfc83701.local.awsapprunner.local

**Database:** PostgreSQL · aisdlc_0c42cfc83701

**Version:** fa3206dc723d

**Commit:** `fa3206d`

**Finished:** 2026-12-10
<!-- sdlc:auto:end live -->

<!-- sdlc:auto:start topology -->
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
<!-- sdlc:auto:end topology -->
