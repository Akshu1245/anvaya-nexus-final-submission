# ANVAYA NEXUS — Deployment-ready synthetic datathon prototype

## Final scope

ANVAYA NEXUS is defined for the final submission as a deployment-ready synthetic datathon prototype. The final demo must present a coherent investigation workflow using synthetic data only. Production readiness is not claimed.

## P0 — Required for the final demo

The following capabilities are mandatory and must be available in the final demo:

- Prototype role login
- FIR search
- Case 360
- Related-case discovery
- Source Passport
- Grounded investigation brief
- Report generation
- Supervisor review
- Synthetic-data banner
- Audit trail
- Mock mode fallback
- Backend health status

## Final demo flow

1. Confirm backend health status and show the synthetic-data banner.
2. Sign in through the prototype role login.
3. Search for a synthetic FIR and open its Case 360 view.
4. Review related-case discovery results and their Source Passports.
5. Generate a grounded investigation brief from traceable synthetic sources.
6. Generate a report and submit it for supervisor review.
7. Show the audit trail for the demonstrated actions.
8. If backend services are unavailable, continue the same core walkthrough using mock mode fallback.

## Success criteria

The final demo succeeds when:

- Every P0 capability is visible and usable in the demonstrated workflow.
- The workflow completes end to end with synthetic data only.
- Generated briefs and reports remain grounded in displayed source records and Source Passports.
- Supervisor review and relevant audit events are observable.
- Backend health is clearly communicated, and mock mode preserves a usable fallback demonstration.
- No real police, citizen, FIR, or CCTNS data is accessed, processed, or displayed.

## Deferred — Not required for final submission

The following items are explicitly outside the final-demo scope:

- Catalyst Authentication
- API Gateway
- Production deployment
- Real FIR/CCTNS integration
- Real police or citizen data
- Predictive policing
- Guilt or risk scoring
- Advanced AI chatbot
- Full production security certification

## Limitations

- Only synthetic data may be used. Real police, citizen, FIR, CCTNS, or other operational data is prohibited.
- Authentication and authorization are prototype demonstrations, not production identity controls.
- Related-case discovery and generated content are decision-support demonstrations and require human review.
- The prototype must not perform predictive policing or produce guilt, threat, or risk scores.
- Mock mode may substitute for unavailable backend services and does not prove live-service operation.
- Deployment packaging and backend health indicators demonstrate readiness for evaluation, not a production deployment.
- Production readiness, operational fitness, regulatory compliance, and full security certification are not claimed.
