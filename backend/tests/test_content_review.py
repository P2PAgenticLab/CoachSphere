from tests.conftest import signup
from tests.test_content_import import _yaml


async def test_imported_lesson_moves_draft_reviewed_published(client):
    owner = await signup(client, "review-admin@p2psofttek.com", name="Review Admin")
    owner_headers = {"Authorization": f"Bearer {owner['token']}"}
    created = await client.post("/v1/orgs", headers=owner_headers, json={"name": "Review Org", "slug": "review-org"})
    assert created.status_code == 201, created.text
    org_id = created.json()["id"]
    cohort = await client.post(f"/v1/orgs/{org_id}/cohorts", headers=owner_headers, json={"name": "Reviewers"})
    invite = await client.post(
        f"/v1/orgs/{org_id}/invites",
        headers=owner_headers,
        json={"cohort_id": cohort.json()["id"], "make_admin": True},
    )
    admin = await client.post(
        "/v1/auth/signup",
        json={
            "email": "review-owner@client.example",
            "password": "super-secret",
            "display_name": "Review Owner",
            "invite": invite.json()["token"],
        },
    )
    assert admin.status_code == 201, admin.text
    headers = {"Authorization": f"Bearer {admin.json()['token']}"}
    imported = await client.post(
        "/v1/admin/content/import",
        headers=headers,
        json={"format": "yaml", "document": _yaml().replace("harbor-orders", "review-orders")},
    )
    assert imported.status_code == 201, imported.text
    record_id = imported.json()["id"]
    assert imported.json()["status"] == "draft"

    queue = await client.get("/v1/admin/content/queue?status=draft", headers=headers)
    assert queue.status_code == 200
    assert {row["lessonId"] for row in queue.json()["lessons"]} == {"review-orders"}

    skipped = await client.post(
        f"/v1/admin/content/{record_id}/review",
        headers=headers,
        json={"status": "published"},
    )
    assert skipped.status_code == 422

    reviewed = await client.post(
        f"/v1/admin/content/{record_id}/review",
        headers=headers,
        json={"status": "reviewed"},
    )
    assert reviewed.status_code == 200, reviewed.text
    assert reviewed.json()["status"] == "reviewed"
    draft_queue = await client.get("/v1/admin/content/queue?status=draft", headers=headers)
    assert draft_queue.json()["lessons"] == []

    published = await client.post(
        f"/v1/admin/content/{record_id}/review",
        headers=headers,
        json={"status": "published"},
    )
    assert published.status_code == 200
    assert published.json()["status"] == "published"
    again = await client.post(
        f"/v1/admin/content/{record_id}/review",
        headers=headers,
        json={"status": "reviewed"},
    )
    assert again.status_code == 422

    learner = await signup(client, "review-learner@p2psofttek.com")
    forbidden = await client.get(
        "/v1/admin/content/queue",
        headers={"Authorization": f"Bearer {learner['token']}"},
    )
    assert forbidden.status_code == 403

    other = await signup(client, "review-other@p2psofttek.com", name="Other Admin")
    # other is not an admin
    hidden = await client.post(
        f"/v1/admin/content/{record_id}/review",
        headers={"Authorization": f"Bearer {other['token']}"},
        json={"status": "reviewed"},
    )
    assert hidden.status_code == 403
