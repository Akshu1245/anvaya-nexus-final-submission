# Owner final actions

1. Extract the final source ZIP and commit/push the exact contents to a **public** GitHub repository.
2. Run `./tools/deploy_catalyst_appsail.ps1 -DryRun`, then `./tools/deploy_catalyst_appsail.ps1 -ArchiveOnly` in Windows PowerShell.
3. Confirm the generated Docker archive is local-only and ignored by Git.
4. In the intended Catalyst AppSail Custom Runtime, set the private variables from `deploy/catalyst/env.example` with real random secrets.
5. Deploy the Docker archive only after confirming the selected Catalyst project and AppSail target.
6. Verify the live `/api/health` endpoint and the golden public-demo journey: Open public demo → create investigation → preview query → run authorised search → open Case 360 → download cited brief → logout.
7. Capture safe screenshots of the live URL and health result; never capture secrets, tokens, source payloads or private configuration.
8. Record and publish/unlist the demo video.
9. Complete the organiser’s official PPT/template with the GitHub, Catalyst and video links.
10. Record the final commit SHA and ZIP SHA-256 in `SUBMISSION_EVIDENCE_TEMPLATE.md` before submitting.
