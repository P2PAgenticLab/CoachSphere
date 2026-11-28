from app.export import learners_to_csv
from tests.conftest import signup


def test_csv_includes_a_header_and_blanks_a_missing_certificate():
    text = learners_to_csv(
        [
            {
                "email": "ada@p2psofttek.com",
                "displayName": "Ada",
                "percentComplete": 0.5,
                "streak": 2,
                "hoursSpent": 1.5,
                "certificate": None,
            }
        ]
    )
    assert text.splitlines()[0] == "email,displayName,percentComplete,streak,hoursSpent,certificate"
    assert "ada@p2psofttek.com,Ada,0.5,2,1.5," in text


async def test_only_admins_can_download_the_cohort_csv(client):
    admin = await signup(client, "csv-admin@p2psofttek.com", name="CSV Admin")
    learner = await signup(client, "learner-csv@p2psofttek.com", name="Learner")
    forbidden = await client.get(
        "/v1/admin/learners.csv",
        headers={"Authorization": f"Bearer {learner['token']}"},
    )
    assert forbidden.status_code == 403
    allowed = await client.get(
        "/v1/admin/learners.csv",
        headers={"Authorization": f"Bearer {admin['token']}"},
    )
    assert allowed.status_code == 200
    assert allowed.headers["content-type"].startswith("text/csv")
    assert "learner-csv@p2psofttek.com" in allowed.text
    assert allowed.text.startswith("email,")
