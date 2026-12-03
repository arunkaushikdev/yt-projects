"""Score the RAG pipeline: does it FIND the right chunk, and does it ANSWER correctly?"""
import json

from rag import answer, chunk_text, embed, load_pdf, retrieve


def evaluate(chunk_size, k):
    text = load_pdf("docs/handbook.pdf")
    chunks = chunk_text(text, size=chunk_size, overlap=chunk_size // 5)
    vectors = embed(["search_document: " + c for c in chunks])
    questions = json.load(open("questions.json"))

    found = correct = 0
    answerable = [x for x in questions if x["gold"]]
    for item in questions:
        hits = retrieve(item["q"], chunks, vectors, k=k)
        reply = answer(item["q"], hits)
        if item["gold"]:
            found += any(item["gold"] in chunk for chunk, _ in hits)  # retrieved?
            correct += item["gold"] in reply                           # correct?
        else:
            correct += "don't know" in reply.lower()                   # must refuse
    print(f"chunk={chunk_size:<4} k={k}  "
          f"retrieval {found}/{len(answerable)}  answers {correct}/{len(questions)}")


for size, k in [(100, 1), (200, 2), (400, 3), (1500, 1)]:
    evaluate(size, k)
