"""RAG from scratch with a local model (Ollama): load PDF -> chunk -> embed -> retrieve -> answer."""
import json
import sys

import numpy as np
import ollama
from pypdf import PdfReader

EMBED_MODEL = "nomic-embed-text"
CHAT_MODEL = "llama3.2:3b"


# 1. Load: PDF -> plain text
def load_pdf(path):
    reader = PdfReader(path)
    text = "\n".join(page.extract_text() for page in reader.pages)
    return " ".join(text.split())  # collapse stray line breaks


# 2. Chunk: split text into small overlapping pieces
def chunk_text(text, size=400, overlap=80):
    chunks, start = [], 0
    while start < len(text):
        chunks.append(text[start:start + size].strip())
        start += size - overlap
    return [c for c in chunks if c]


# 3. Embed: turn text into a list of numbers (a vector)
def embed(texts):
    response = ollama.embed(model=EMBED_MODEL, input=texts)
    return np.array(response.embeddings)


def build_index(pdf_path, index_path="index.json"):
    chunks = chunk_text(load_pdf(pdf_path))
    vectors = embed(["search_document: " + c for c in chunks])
    with open(index_path, "w") as f:
        json.dump({"chunks": chunks, "vectors": vectors.tolist()}, f)
    return chunks, vectors


def load_index(index_path="index.json"):
    with open(index_path) as f:
        data = json.load(f)
    return data["chunks"], np.array(data["vectors"])


# 4. Retrieve: find the chunks closest in meaning to the question
def retrieve(question, chunks, vectors, k=3):
    q = embed(["search_query: " + question])[0]
    norms = np.linalg.norm(vectors, axis=1) * np.linalg.norm(q)
    scores = vectors @ q / norms  # cosine similarity
    best = np.argsort(scores)[::-1][:k]
    return [(chunks[i], float(scores[i])) for i in best]


# 5. Answer: give the model ONLY the retrieved context
def answer(question, hits):
    context = "\n---\n".join(chunk for chunk, _ in hits)
    prompt = (
        "Answer the question using ONLY the context below. "
        "If the answer is not in the context, say \"I don't know\".\n\n"
        f"Context:\n{context}\n\nQuestion: {question}"
    )
    response = ollama.chat(
        model=CHAT_MODEL,
        messages=[{"role": "user", "content": prompt}],
        options={"temperature": 0},  # same question, same answer
    )
    return response.message.content.strip()


if __name__ == "__main__":
    pdf = sys.argv[1] if len(sys.argv) > 1 else "docs/handbook.pdf"
    chunks, vectors = build_index(pdf)
    print(f"Indexed {len(chunks)} chunks, each with {vectors.shape[1]} numbers")
