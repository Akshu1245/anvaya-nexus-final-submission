from __future__ import annotations

from backend.anvaya.services.investigation import case_360, related_cases


def _claim(text, state, *source_ids):
    return {
        "text": text,
        "verification_state": state,
        "source_record_ids": list(dict.fromkeys(source_id for source_id in source_ids if source_id)),
    }


def grounded_brief(repository, user, purpose, case_id, source_system_ids):
    """Build a deterministic brief from authorised, already-masked records."""
    detail = case_360(repository, user, purpose, case_id)
    case = detail["case"]
    incident = detail["incident"]
    base_source = case["source_record_id"]
    status = case.get("canonical_status") or case.get("legacy_status") or "not recorded"
    if isinstance(status, dict):
        status = status.get("name") or status.get("code") or "not recorded"

    overview = [
        _claim(
            f"{case.get('crime_number') or case.get('fir_number') or case_id} was registered "
            f"at {case.get('registered_at') or 'an unrecorded time'} with status {status}.",
            "verified_from_record",
            base_source,
        )
    ]
    if incident.get("brief_facts"):
        overview.append(_claim(incident["brief_facts"], "verified_from_record", incident["source_record_id"]))

    entities = []
    for group in ("complainants", "victims", "accused"):
        for person in detail["people"][group]:
            entities.append(_claim(
                f"{person['display_name']} is recorded with the role {person['role']}.",
                "verified_from_record",
                person["source_record_id"],
            ))

    timeline = [
        _claim(f"{event['label']} at {event['at']}.", "verified_from_record", event["source_record_id"])
        for event in detail["timeline"]
    ]

    related = related_cases(repository, user, purpose, case_id, source_system_ids, 5)
    related_claims = []
    for record in related["related_cases"]:
        reason_labels = ", ".join(reason["label"] for reason in record["related_reasons"])
        references = record["source_record_references"] + [reason["source_record_id"] for reason in record["related_reasons"]]
        related_claims.append(_claim(
            f"{record['case_id']} is a candidate related record because stored records show: {reason_labels}. "
            "This connection does not imply guilt or identity.",
            "needs_human_review",
            *references,
        ))
    if not related_claims:
        related_claims.append(_claim(
            "No related records are available from the selected authorised sources.",
            "insufficient_evidence",
            base_source,
        ))

    warnings = [
        _claim(
            f"{finding['title']}: {finding['factual_explanation']}",
            "needs_human_review",
            *finding["source_record_ids"],
        )
        for finding in detail["data_quality"]
        if finding["source_record_ids"]
    ]
    if not warnings:
        warnings.append(_claim(
            "No deterministic data-quality warnings are recorded; completeness still requires human review.",
            "needs_human_review",
            base_source,
        ))

    unresolved = [
        _claim(
            "Confirm whether each open data-quality warning reflects a source-record error or a valid event sequence.",
            "needs_human_review",
            *(source_id for warning in warnings for source_id in warning["source_record_ids"]),
        ),
        _claim(
            "Determine whether candidate related records remain relevant after reviewing their cited source records.",
            "insufficient_evidence",
            *(source_id for claim in related_claims for source_id in claim["source_record_ids"]),
        ),
    ]
    actions = [
        _claim(
            "Review the cited source passports and resolve or acknowledge open data-quality findings before relying on the brief.",
            "needs_human_review",
            *(source_id for warning in warnings for source_id in warning["source_record_ids"]),
        ),
        _claim(
            "Manually compare cited related-case records; do not infer identity, guilt, or risk from a relationship alone.",
            "needs_human_review",
            *(source_id for claim in related_claims for source_id in claim["source_record_ids"]),
        ),
    ]

    return {
        "brief_type": "grounded_investigation_brief",
        "case_id": case_id,
        "synthetic_data_only": True,
        "deterministic": True,
        "human_review_required": True,
        "policy": {
            "jurisdiction_state": detail["overview"].get("jurisdiction_state"),
            "masking": detail["overview"].get("masking", {"applied": False, "level": "NONE", "fields": []}),
            "selected_sources": list(dict.fromkeys(source_system_ids)),
        },
        "sections": {
            "case_overview": overview,
            "important_entities": entities or [_claim("No important entities are available in authorised records.", "insufficient_evidence", base_source)],
            "timeline": timeline or [_claim("No timeline events are available in authorised records.", "insufficient_evidence", base_source)],
            "related_records": related_claims,
            "contradictions_and_data_quality": warnings,
            "unresolved_questions": unresolved,
            "recommended_human_review_actions": actions,
        },
        "limitations": [
            "Synthetic data only; not for operational use.",
            "Record roles and relationships do not imply identity, guilt, culpability, or risk.",
            "No external AI or internet service is used; output is a deterministic rendering of authorised records.",
        ],
    }
