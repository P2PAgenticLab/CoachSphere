from tests.conftest import signup


def _questions(count: int = 10) -> list[dict]:
    rows = []
    for index in range(1, count + 1):
        if index == count:
            rows.append(
                {
                    "id": f"q{index}",
                    "type": "short_answer",
                    "prompt": f"Why does check {index} matter?",
                    "keywords": ["warehouse", "test"],
                    "explanation": "The check fails the run when the rows are wrong.",
                }
            )
        else:
            rows.append(
                {
                    "id": f"q{index}",
                    "type": "multiple_choice",
                    "prompt": f"Where does step {index} run?",
                    "choices": ["In the warehouse", "In the git commit"],
                    "answer": "a",
                    "explanation": "The warehouse executes the SQL.",
                }
            )
    return rows


def _yaml(count: int = 10, body: str | None = None) -> str:
    import yaml

    text = body if body is not None else ("A staging model keeps raw names out of the mart. " * 40)
    return yaml.safe_dump(
        {
            "id": "harbor-orders",
            "title": "Harbor orders",
            "summary": "One staging model for the orders grain.",
            "body": text,
            "questions": _questions(count),
        },
        sort_keys=False,
    )


async def test_preview_validates_and_import_stays_inside_the_org(client):
    admin = await signup(client, "content-admin@p2psofttek.com", name="Content Admin")
    headers = {"Authorization": f"Bearer {admin['token']}"}
    short = await client.post(
        "/v1/admin/content/preview",
        headers=headers,
        json={"format": "yaml", "document": _yaml(body="too short")},
    )
    assert short.status_code == 200
    assert short.json()["ok"] is False
    assert any("1000" in error for error in short.json()["errors"])

    nine = await client.post(
        "/v1/admin/content/preview",
        headers=headers,
        json={"format": "yaml", "document": _yaml(9)},
    )
    assert nine.json()["ok"] is False

    preview = await client.post(
        "/v1/admin/content/preview",
        headers=headers,
        json={"format": "yaml", "document": _yaml()},
    )
    assert preview.status_code == 200, preview.text
    assert preview.json()["ok"] is True
    assert preview.json()["preview"]["questionCount"] == 10
    assert "correctChoiceId" not in preview.text
    empty = await client.get("/v1/admin/content", headers=headers)
    assert empty.json()["lessons"] == []

    imported = await client.post(
        "/v1/admin/content/import",
        headers=headers,
        json={"format": "yaml", "document": _yaml()},
    )
    assert imported.status_code == 201, imported.text
    again = await client.post(
        "/v1/admin/content/import",
        headers=headers,
        json={"format": "yaml", "document": _yaml()},
    )
    assert again.status_code == 409

    created = await client.post("/v1/orgs", headers=headers, json={"name": "Harbor", "slug": "harbor"})
    org_id = created.json()["id"]
    cohort = await client.post(f"/v1/orgs/{org_id}/cohorts", headers=headers, json={"name": "Team"})
    invite = await client.post(
        f"/v1/orgs/{org_id}/invites",
        headers=headers,
        json={"cohort_id": cohort.json()["id"], "make_admin": True},
    )
    client_admin = await client.post(
        "/v1/auth/signup",
        json={
            "email": "harbor-admin@client.com",
            "password": "super-secret",
            "display_name": "Harbor Admin",
            "invite": invite.json()["token"],
        },
    )
    client_headers = {"Authorization": f"Bearer {client_admin.json()['token']}"}
    client_doc = _yaml().replace("harbor-orders", "client-orders")
    client_import = await client.post(
        "/v1/admin/content/import",
        headers=client_headers,
        json={"format": "yaml", "document": client_doc},
    )
    assert client_import.status_code == 201, client_import.text

    p2p_ids = {row["lessonId"] for row in (await client.get("/v1/admin/content", headers=headers)).json()["lessons"]}
    client_ids = {row["lessonId"] for row in (await client.get("/v1/admin/content", headers=client_headers)).json()["lessons"]}
    assert p2p_ids == {"harbor-orders"}
    assert client_ids == {"client-orders"}

    csv_doc = "id,type,prompt,a,b,c,d,answer,keywords,explanation\n" + "\n".join(
        [
            f"q{index},multiple_choice,Where does step {index} run?,In the warehouse,In the git commit,,,a,,The warehouse executes the SQL."
            if index < 10
            else "q10,short_answer,Why does check 10 matter?,,,,,,warehouse|test,The check fails the run when the rows are wrong."
            for index in range(1, 11)
        ]
    )
    csv_import = await client.post(
        "/v1/admin/content/import",
        headers=headers,
        json={
            "format": "csv",
            "document": csv_doc,
            "lesson_id": "csv-orders",
            "title": "CSV orders",
            "summary": "A question bank imported from a spreadsheet.",
            "body": "A staging model keeps raw names out of the mart. " * 40,
        },
    )
    assert csv_import.status_code == 201, csv_import.text
    p2p_ids.add("csv-orders")
    listed = {row["lessonId"] for row in (await client.get("/v1/admin/content", headers=headers)).json()["lessons"]}
    assert listed == p2p_ids

    learner = await signup(client, "content-learner@p2psofttek.com")
    forbidden = await client.post(
        "/v1/admin/content/preview",
        headers={"Authorization": f"Bearer {learner['token']}"},
        json={"format": "yaml", "document": _yaml()},
    )
    assert forbidden.status_code == 403
