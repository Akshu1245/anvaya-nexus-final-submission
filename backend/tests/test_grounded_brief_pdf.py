from backend.anvaya.services.brief_pdf import grounded_brief_pdf


def test_grounded_brief_pdf_is_a_real_pdf_document():
    payload = {
        "case_id": "SYN-CASE-0001",
        "sections": {
            "case_overview": [{"text": "Synthetic case record.", "source_record_ids": ["SRC-1"], "verification_state": "verified_from_record"}],
        },
        "limitations": ["Synthetic data only."],
    }
    document = grounded_brief_pdf(payload, "Synthetic investigation")
    assert document.startswith(b"%PDF-1.4")
    assert b"ANVAYA" in document
