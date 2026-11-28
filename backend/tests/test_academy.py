from app.academy import courses_for_role, load_academy
from app.config import get_settings


def test_pega_academy_catalog_covers_bsa_and_architect_roles():
    courses = load_academy(get_settings().content_path())
    assert len(courses) >= 4
    bsa = courses_for_role(courses, "pega-bsa")
    assert any(course["name"] == "Business Architect" and course["durationHours"] >= 1 for course in bsa)
    assert any(course["level"] == "beginner" for course in bsa)
    assert courses_for_role(courses, "pega-csa")
    assert courses_for_role(courses, "pega-lsa")
