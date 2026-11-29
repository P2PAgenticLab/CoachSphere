from app.content import load_catalog


def test_python_backend_lessons_have_ten_question_banks():
    catalog = load_catalog()
    python = next(subject for subject in catalog.subjects if subject.id == "python")
    module = next(item for item in python.modules if item.id == "backend")
    assert [lesson.id for lesson in module.lessons] == [
        "sql-from-python",
        "fastapi-service",
        "fastapi-capstone",
    ]
    for lesson in module.lessons:
        assert len(lesson.questions) == 10
