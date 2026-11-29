from tests.conftest import signup


async def test_funnel_counts_the_path_inside_the_org(client):
    admin = await signup(client, "funnel-admin@p2psofttek.com", name="Funnel Admin")
    finished = await signup(client, "funnel-done@p2psofttek.com", name="Finished")
    await signup(client, "funnel-new@p2psofttek.com", name="New")
    headers = {"Authorization": f"Bearer {admin['token']}"}
    done_headers = {"Authorization": f"Bearer {finished['token']}"}
    await client.put("/v1/me/intake", headers=done_headers, json={"answers": {"role": "Pega BSA"}})
    await client.post(
        "/v1/me/plan",
        headers=done_headers,
        json={
            "title": "BSA",
            "days": [
                {"id": "d1", "title": "Case", "topic": "case", "date": "2026-12-01", "kind": "learn", "completed": True},
                {"id": "c1", "title": "Week check", "topic": "case", "date": "2026-12-05", "kind": "checkpoint", "completed": True},
            ],
        },
    )
    await client.post(
        "/v1/me/quizzes",
        headers=done_headers,
        json={"topic": "final", "correct": 8, "total": 10, "day_label": "Final"},
    )
    issued = await client.post("/v1/me/certificates", headers=done_headers, json={"track": "pega-bsa"})
    assert issued.status_code == 201, issued.text

    funnel = await client.get("/v1/admin/funnel", headers=headers)
    assert funnel.status_code == 200, funnel.text
    counts = {item["id"]: item["count"] for item in funnel.json()["stages"]}
    assert counts["signup"] >= 3
    assert counts["intake"] >= 1
    assert counts["plan"] >= 1
    assert counts["first_quiz"] >= 1
    assert counts["checkpoint"] >= 1
    assert counts["certificate"] >= 1
    assert [item["id"] for item in funnel.json()["stages"]] == [
        "signup",
        "intake",
        "plan",
        "first_quiz",
        "checkpoint",
        "certificate",
    ]

    csv_response = await client.get("/v1/admin/funnel.csv", headers=headers)
    assert csv_response.headers["content-type"].startswith("text/csv")
    assert csv_response.text.startswith("stage,count\nsignup,")
    learner = await signup(client, "funnel-learner@p2psofttek.com")
    forbidden = await client.get("/v1/admin/funnel", headers={"Authorization": f"Bearer {learner['token']}"})
    assert forbidden.status_code == 403
