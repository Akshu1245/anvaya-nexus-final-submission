# Final submission status — evidence-based

## A. Verified locally

- Frontend TypeScript lint, test suite and production build are local verification gates.
- Backend tests, including public-demo and cited-PDF regressions, are local verification gates.
- The Dockerfile packages the compiled frontend and Flask application together.
- The source is synthetic-only and declares no live KSP/CCTNS connection, predictive policing, risk scoring, guilt finding, or operational recommendation.

## B. Included in this source package

- Ask → Discover → Verify → Prioritise → Report prototype workflow.
- Policy-controlled FIR retrieval, Case 360, source passport, factual relationships, Record Assurance, audit/report lifecycle and native cited Case 360 brief PDF.
- Safe public-demo entry, gated by server-only production configuration.
- Docker Custom Runtime AppSail preparation at `tools/deploy_catalyst_appsail.ps1`.
- Owner action and evidence templates.

## C. Requires owner action

1. Run the local verification and Docker archive preparation script from Windows PowerShell.
2. Configure the private AppSail environment variables listed in `deploy/catalyst/env.example`.
3. Push the exact final commit to a public GitHub repository.

## D. Requires live Catalyst evidence

- Actual Docker archive upload/deployment to the intended Catalyst AppSail Custom Runtime.
- Verified public AppSail URL, `/api/health` response, and **Open public demo** golden journey.
- A timestamped capture of those owner-run checks.

## E. Requires organiser assets

- Public GitHub URL.
- Live Catalyst URL.
- Public/unlisted demo-video URL.
- Completed official submission PPT/template.

## Deployment truth

**Docker archive → Catalyst AppSail Custom Runtime is the only supported final deployment route.** The deployed prototype uses ephemeral synthetic SQLite workflow state inside the AppSail container. Catalyst Data Store, Catalyst Authentication, API Gateway, and separate frontend hosting are not integrated in this source and must not be claimed.

There is intentionally no `catalyst.json`: it would point to a local generated archive or build folder that cannot be committed safely. No credentials, AppSail archive, live URL, GitHub URL, video URL, screenshots, or deployment evidence are included or fabricated.
