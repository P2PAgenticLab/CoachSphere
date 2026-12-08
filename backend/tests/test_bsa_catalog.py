from app.content import load_catalog


def test_bsa_module_has_ten_question_banks():
    catalog = load_catalog()
    pega = next(subject for subject in catalog.subjects if subject.id == "pega")
    module = next(item for item in pega.modules if item.id == "bsa")
    assert [lesson.id for lesson in module.lessons] == [
        "bsa-case-and-dco",
        "checkpoint-bsa",
        "app-studio-for-bsa",
        "user-stories-for-bsa",
        "constellation-for-bsa",
        "cpba-prep",
        "requirements-workshop",
        "dco-practice",
        "bsa-interview-case",
        "bsa-interview-scope",
        "bsa-working-with-lsa",
        "bsa-interview-defense",
        "bsa-dco-standard",
        "bsa-drill-case-design",
        "bsa-drill-requirements",
        "bsa-data-requirements",
        "bsa-microjourneys",
    ]
    for lesson in module.lessons:
        assert lesson.status == "published"
        assert len(lesson.questions) == 10
        kinds = {question.type for question in lesson.questions}
        assert "multiple_choice" in kinds
        assert "short_answer" in kinds
