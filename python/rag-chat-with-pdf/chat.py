from rag import load_index, retrieve, answer

chunks, vectors = load_index()
print("Ask anything about the handbook (Ctrl+C to quit)\n")
while True:
    question = input("You: ")
    hits = retrieve(question, chunks, vectors)
    print("Bot:", answer(question, hits), "\n")
