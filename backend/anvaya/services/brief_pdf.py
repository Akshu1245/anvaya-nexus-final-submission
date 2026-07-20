"""Small dependency-free PDF renderer for the synthetic grounded brief.

It deliberately renders only the already policy-filtered brief payload.  It is
not a browser-print surrogate and it never reads raw source payloads.
"""
from __future__ import annotations

from datetime import datetime, timezone
from io import BytesIO
import textwrap


def _safe(value: object) -> str:
    return str(value or "Not represented").encode("latin-1", "replace").decode("latin-1")


def grounded_brief_pdf(brief: dict, investigation_title: str) -> bytes:
    lines = [
        "ANVAYA — GROUNDED INVESTIGATION BRIEF",
        "SYNTHETIC DATATHON PROTOTYPE — NOT FOR OPERATIONAL USE",
        "",
        f"Investigation: {_safe(investigation_title)}",
        f"Case: {_safe(brief.get('case_id'))}",
        f"Generated (UTC): {datetime.now(timezone.utc).strftime('%Y-%m-%d %H:%M UTC')}",
        "",
    ]
    for heading, claims in (brief.get("sections") or {}).items():
        lines.extend([heading.replace("_", " ").upper(), ""])
        for claim in claims or []:
            text = _safe(claim.get("text"))
            sources = ", ".join(_safe(item) for item in claim.get("source_record_ids") or []) or "No source reference returned"
            for part in textwrap.wrap(text, width=92) or [text]:
                lines.append(f"• {part}")
            lines.append(f"  Evidence: {sources} · {claim.get('verification_state', 'human review required')}")
        lines.append("")
    lines.extend(["LIMITATIONS", ""])
    for limitation in brief.get("limitations") or []:
        lines.append(f"• {_safe(limitation)}")

    page_lines = 48
    pages = [lines[index:index + page_lines] for index in range(0, len(lines), page_lines)] or [[]]
    objects: list[bytes] = []
    objects.append(b"<< /Type /Catalog /Pages 2 0 R >>")
    page_ids = [4 + (index * 2) for index in range(len(pages))]
    objects.append(f"<< /Type /Pages /Kids [{' '.join(f'{item} 0 R' for item in page_ids)}] /Count {len(page_ids)} >>".encode())
    objects.append(b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>")
    for index, page in enumerate(pages):
        page_id = page_ids[index]
        content_id = page_id + 1
        commands = ["BT", "/F1 10 Tf", "48 760 Td", "14 TL"]
        for line in page:
            escaped = _safe(line).replace("\\", "\\\\").replace("(", "\\(").replace(")", "\\)")
            commands.append(f"({escaped}) Tj")
            commands.append("T*")
        commands.append("ET")
        stream = "\n".join(commands).encode("latin-1", "replace")
        objects.append(f"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 3 0 R >> >> /Contents {content_id} 0 R >>".encode())
        objects.append(f"<< /Length {len(stream)} >>\nstream\n".encode() + stream + b"\nendstream")
    result = BytesIO(); result.write(b"%PDF-1.4\n%\xe2\xe3\xcf\xd3\n")
    offsets = [0]
    for index, obj in enumerate(objects, 1):
        offsets.append(result.tell()); result.write(f"{index} 0 obj\n".encode()); result.write(obj); result.write(b"\nendobj\n")
    xref = result.tell(); result.write(f"xref\n0 {len(objects) + 1}\n0000000000 65535 f \n".encode())
    for offset in offsets[1:]: result.write(f"{offset:010d} 00000 n \n".encode())
    result.write(f"trailer\n<< /Size {len(objects) + 1} /Root 1 0 R >>\nstartxref\n{xref}\n%%EOF".encode())
    return result.getvalue()
