def render_certificate_pdf(
    *,
    learner: str,
    title: str,
    score: float,
    issued_on: str,
    certificate_id: str,
    brand_name: str = "",
) -> bytes:
    lines = [
        "P2P Softtek LLC",
        title,
        f"Awarded to {learner}",
        f"Score {round(score * 100)} percent",
        f"Issued {issued_on}",
        f"Certificate {certificate_id}",
        "Issued by P2P Softtek LLC",
    ]
    if brand_name.strip():
        lines.insert(1, f"Prepared for {brand_name.strip()}")
    commands = ["BT", "/F1 18 Tf", "72 720 Td"]
    for index, line in enumerate(lines):
        if index:
            commands.append("0 -28 Td")
        commands.append(f"({_escape(line)}) Tj")
    commands.append("ET")
    stream = "\n".join(commands).encode("latin-1", errors="replace")
    objects = [
        b"<< /Type /Catalog /Pages 2 0 R >>",
        b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
        b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>",
        b"<< /Length %d >>\nstream\n" % len(stream) + stream + b"\nendstream",
        b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    ]
    body = bytearray(b"%PDF-1.4\n")
    offsets = [0]
    for number, obj in enumerate(objects, start=1):
        offsets.append(len(body))
        body.extend(f"{number} 0 obj\n".encode())
        body.extend(obj)
        body.extend(b"\nendobj\n")
    xref = len(body)
    body.extend(f"xref\n0 {len(objects) + 1}\n".encode())
    body.extend(b"0000000000 65535 f \n")
    for offset in offsets[1:]:
        body.extend(f"{offset:010d} 00000 n \n".encode())
    body.extend(
        f"trailer << /Size {len(objects) + 1} /Root 1 0 R >>\nstartxref\n{xref}\n%%EOF\n".encode()
    )
    return bytes(body)


def _escape(value: str) -> str:
    return value.replace("\\", "\\\\").replace("(", "\\(").replace(")", "\\)")
