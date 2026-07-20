# Five-Minute FIR Demonstration Plan

ANVAYA is a synthetic, local FIR investigation prototype. This journey uses only the deterministic fixture set and does not claim access to a police system or any live Catalyst service.

| Time | Demonstration | What it proves |
|---|---|---|
| 0:00–0:25 | Log in as the synthetic Investigator and open an investigation. | Role, purpose, source selection, and audit boundaries. |
| 0:25–0:55 | Select authorised sources and use FIR Search with a synthetic Crime Number or Case Number. | Structured, bounded FIR search with source and jurisdiction controls. |
| 0:55–1:40 | Open Case 360. Walk through FIR Summary, Incident, People, Acts & Sections, Classification, Police & Court, and source limitations. | The official-dataset-focused case view and safe masking. |
| 1:40–2:15 | Open Arrest / Surrender, Chargesheet / Final Report, Evidence, and Timeline. | Factual event records; no conclusion or recommendation. |
| 2:15–2:45 | Open Related Cases. Read the exact shared-record reasons and disclaimer. | Transparent relationships, not a similarity or guilt score. |
| 2:45–3:15 | Open FIR Relationship Graph and its text fallback. | Bounded factual nodes/edges, provenance, and accessible fallback. |
| 3:15–3:45 | Open Record Assurance. Show deterministic findings, severity/status, and source limitations. | Data quality without automatic correction or risk scoring. |
| 3:45–4:30 | From Case 360, download the cited case brief PDF; optionally show the separate report-lifecycle HTML preview and its browser print option. | Native source-scoped brief PDF, deterministic report ordering, masking notice, and clear distinction between PDF generation and HTML printing. |
| 4:30–5:00 | Submit for review and demonstrate the Supervisor review/version history path. | Immutable submitted version, controlled review, and audit trail. |

## Presenter notes

- Use only the synthetic fixture identifiers shown by the UI; do not present a demo account value as a credential.
- Explain that matching reasons are factual observations and do not imply guilt, common offender identity, or a recommended action.
- Source freshness, restricted source access, partial data, empty sections, and unavailable-source messages are expected product states.
- The cited Case 360 brief is the native generated PDF shown in the primary demo. Browser printing is only an optional export path for the separate HTML report preview.

## Backup path

If a visual panel is unavailable, continue with Case 360 section cards, the graph text fallback, the report preview, and the audit/version list. No live integration, external AI, or external map is required.

## Deployment-proof boundary

The D-12A package is offline documentation only. Do not claim Catalyst hosting or a deployment URL in the demo until an explicitly authorised D-12B sandbox validation produces safe evidence.
