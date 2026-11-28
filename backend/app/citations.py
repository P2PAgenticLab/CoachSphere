import re


def lesson_citations(lesson, message: str, limit: int = 2) -> list[dict]:
    paragraphs = []
    for block in re.split(r"\n\s*\n", lesson.body):
        text = block.strip()
        if not text or text.startswith("#"):
            continue
        paragraphs.append(re.sub(r"\s+", " ", text))
    words = [word.lower() for word in re.findall(r"[A-Za-z]{4,}", message)]
    matched = [paragraph for paragraph in paragraphs if any(word in paragraph.lower() for word in words)]
    chosen = (matched or paragraphs)[:limit]
    return [
        {"lessonId": lesson.id, "title": lesson.title, "excerpt": paragraph[:240]}
        for paragraph in chosen
    ]
