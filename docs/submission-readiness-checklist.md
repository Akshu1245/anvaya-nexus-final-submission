# Submission readiness checklist

## Source-package readiness

- [ ] Final commit SHA recorded in `docs/SUBMISSION_EVIDENCE_TEMPLATE.md`.
- [ ] Source ZIP SHA-256 recorded in `docs/SUBMISSION_EVIDENCE_TEMPLATE.md`.
- [ ] Backend suite, frontend lint/tests, root tests and production build run and recorded.
- [ ] Synthetic-only, secret and package-hygiene scan run and recorded.
- [ ] No credentials, archive, database, generated frontend output, caches or real data are committed.
- [ ] README, final status, demo plan, application flow, reporting guide and Docker Custom Runtime deployment guide reviewed together.
- [ ] Golden journey rehearsed locally, including native cited Case 360 PDF and logout.

## Owner-run live Catalyst evidence

- [ ] Docker archive generated locally.
- [ ] Archive deployed to the intended Catalyst AppSail Custom Runtime.
- [ ] Environment variables set without exposing secrets.
- [ ] Live `/api/health` result recorded.
- [ ] Live public-demo golden journey recorded.
- [ ] Rollback/disable action confirmed and recorded.

## Organiser submission completeness

- [ ] Public GitHub URL works without authentication.
- [ ] Live Catalyst URL works in a clean browser session.
- [ ] Public/unlisted demo-video URL works.
- [ ] Official submission PPT/template is completed with all required links.
- [ ] Known limitations are disclosed without claiming unimplemented services.

Live deployment, video, public links and organiser-template evidence remain owner actions until they are recorded. Source-package readiness is not organiser-submission completeness.
