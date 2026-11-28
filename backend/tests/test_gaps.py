import base64

from app.llm import LlmResult, set_llm_provider


class FakeGaps:
    async def complete_json(self, *, kind: str, user_text: str, weeks: int = 4) -> LlmResult:
        assert kind == "gaps"
        return LlmResult(
            parsed={"skills": [{"skillId": "python", "level": "senior"}]},
            input_tokens=12,
            output_tokens=8,
            provider="openai",
            model="fake",
        )


async def test_demo_gaps_from_text_and_pdf(client):
    set_llm_provider(None)
    resume = "Built dbt models for five years."
    response = await client.post("/v1/gaps", json={"role_id": "data-engineer", "resume_text": resume})
    assert response.status_code == 200, response.text
    body = response.json()
    assert body["mode"] == "demo"
    gap_ids = {item["skillId"] for item in body["gaps"]}
    assert "sql" in gap_ids
    assert "dbt" not in gap_ids
    assert body["intake"]["roleTitle"] == "Data Engineer"
    assert any(item["skillId"] == "dbt" for item in body["intake"]["inferences"])

    pdf = b"%PDF-1.1\nstream\nBT (Built Snowflake warehouses for five years.) Tj ET\nendstream\n"
    encoded = base64.b64encode(pdf).decode()
    from_pdf = await client.post("/v1/gaps", json={"role_id": "data-engineer", "pdf_base64": encoded})
    assert from_pdf.status_code == 200, from_pdf.text
    pdf_body = from_pdf.json()
    assert "Snowflake" in pdf_body["extractedText"]
    assert "snowflake" not in {item["skillId"] for item in pdf_body["gaps"]}

    missing = await client.post("/v1/gaps", json={"role_id": "not-a-role", "resume_text": resume})
    assert missing.status_code == 404
    empty = await client.post("/v1/gaps", json={"role_id": "data-engineer"})
    assert empty.status_code == 422
    set_llm_provider(None)


async def test_live_gap_merge_uses_the_model_when_keyed(client):
    set_llm_provider(FakeGaps())
    try:
        response = await client.post(
            "/v1/gaps",
            json={"role_id": "data-engineer", "job_text": "The role needs SQL and dbt."},
        )
        assert response.status_code == 200, response.text
        body = response.json()
        assert body["mode"] == "live"
        assert "python" not in {item["skillId"] for item in body["gaps"]}
        assert any(item["skillId"] == "python" and item["level"] == "senior" for item in body["skills"])
    finally:
        set_llm_provider(None)
