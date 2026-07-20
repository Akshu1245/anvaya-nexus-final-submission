# ANVAYA NEXUS — KSP Datathon 2026, Challenge 01

> **SYNTHETIC DATATHON PROTOTYPE — NOT FOR OPERATIONAL USE**

ANVAYA NEXUS is an explainable, evidence-first prototype for the Challenge 01 conversational crime-database workflow. It turns a bounded English, Kannada, or code-mixed question into an editable interpretation, retrieves only authorised synthetic FIR records, makes source limits visible, and guides a user through **Ask → Discover → Verify → Prioritise → Report**.

It is not connected to KSP, CCTNS, or any live police system. It does not predict crime, rank people, establish identity, assess guilt, recommend arrest, or use protected attributes for scoring.

## What the prototype demonstrates

- Editable query preview before any search executes; the golden query is: `Last three months alli Jayanagar hatra similar unresolved chain-snatching cases show maadi.`
- Policy, purpose, selected-source, jurisdiction and masking controls enforced by Flask, not the browser.
- FIR Search, Case 360, source provenance, bounded factual relationship view, related FIR reasons, timeline and deterministic Record Assurance findings.
- A native generated **cited Case 360 brief PDF** with synthetic watermark, source references and limitations.
- A separate report-lifecycle HTML preview that is print-friendly; browser **Print → Save as PDF** applies only to that HTML preview.
- Short-lived, HttpOnly, SameSite synthetic sessions. The production public-demo button always grants only the Investigator role and still uses all server-side controls.
- Safe offline resilience: static shell caching only; FIR/API responses are never cached or stored offline.

## Architecture

```text
Browser (React/Vite) → Flask policy and evidence boundary → synthetic SQLite fixtures
                                      ├→ query preview and retrieval
                                      ├→ Case 360 / provenance / assurance
                                      └→ native cited brief PDF
```

The final hosting route packages both frontend and backend in one Docker image and deploys it as a Zoho Catalyst AppSail **Custom Runtime**. The final prototype deliberately uses ephemeral synthetic SQLite workflow state inside the container; Catalyst Data Store, Catalyst Authentication, API Gateway and separate frontend hosting are not integrated.

## Local setup

### Windows PowerShell

```powershell
py -3.11 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r backend\requirements-dev.txt
npm install
npm --prefix frontend ci
python -m scripts.seed_data --scale test
```

Start local development:

```powershell
npm run dev
```

Frontend: `http://localhost:5173`  
Backend health: `http://localhost:5000/api/health`

## Local development credentials only

The local development password is the clearly synthetic value in `.env.example` under `ANVAYA_DEMO_PASSWORD`. It is for local development only. Never reuse it for a deployed instance, show it in a video, or place it in Git history.

Local review roles:

- `investigator.demo`
- `analyst.demo`
- `supervisor.demo`

For a public Catalyst demo, set `ANVAYA_PUBLIC_DEMO_MODE=true` and a private random 24+ character `ANVAYA_DEMO_PASSWORD` in AppSail configuration. The browser never receives that password; **Open public demo** creates a normal short-lived Investigator session.

## Verification

```powershell
python -m pytest backend/tests -q
npm --prefix frontend run lint
npm --prefix frontend run test -- --run
npm --prefix frontend run build
npm run test
npm run build
```

## Production container check

Use unique local values; do not commit them.

```powershell
docker build -t anvaya-nexus:submission .
docker run --rm -d --name anvaya-submission-test -p 8000:5000 `
  -e ANVAYA_ENV=production `
  -e ANVAYA_SESSION_SECRET='replace-with-a-random-32-plus-character-value' `
  -e ANVAYA_DEMO_PASSWORD='replace-with-a-random-24-plus-character-value' `
  -e ANVAYA_PUBLIC_DEMO_MODE=true `
  -e ANVAYA_ALLOWED_ORIGINS=https://localhost `
  -e ANVAYA_HTTPS_ENABLED=true `
  -e ANVAYA_TRUST_PROXY=true `
  anvaya-nexus:submission
Invoke-RestMethod http://localhost:8000/api/health
Invoke-WebRequest http://localhost:8000/
docker rm -f anvaya-submission-test
```

## Catalyst deployment

**Docker archive → Catalyst AppSail Custom Runtime is the only supported final route.**

```powershell
.\tools\deploy_catalyst_appsail.ps1 -DryRun
.\tools\deploy_catalyst_appsail.ps1 -ArchiveOnly
# After confirming the intended Catalyst target:
.\tools\deploy_catalyst_appsail.ps1 -Deploy
```

The generated `*.tar` archive is local-only and ignored by Git. Review [the deployment guide](docs/CATALYST_CUSTOM_RUNTIME_DEPLOYMENT.md), [owner actions](docs/OWNER_FINAL_ACTIONS.md), and [evidence template](docs/SUBMISSION_EVIDENCE_TEMPLATE.md) before submission.

## Exact demo journey

1. Open public demo.
2. Create the Jayanagar investigation with permitted sources.
3. Paste the golden code-mixed query and inspect the editable interpretation, selected sources and limitations.
4. Run the authorised search; open Case 360 and Source Passport.
5. Review factual related-case reasons, relationship view and Record Assurance.
6. Download the native cited case brief PDF.
7. Logout.

## Known limitations and disclosure

- All records, identifiers and people are synthetic.
- No live Catalyst deployment, public URL, video URL or organiser submission evidence is included in this source package.
- The public demo is an Investigator-only synthetic session; privileged review roles remain private local-review functions.
- Voice, live data ingestion, predictive analytics, crime hot-spotting, financial transaction analysis and Catalyst workflow persistence are not part of this final prototype.

See [FINAL_SUBMISSION_STATUS.md](docs/FINAL_SUBMISSION_STATUS.md) for the evidence-based status. No deployment or submission claim should be made until the owner records it in `docs/SUBMISSION_EVIDENCE_TEMPLATE.md`.
