# Chat with your PDF: RAG from scratch (Python, 100% local)

Ask questions about a PDF and get answers grounded in it. No API key, no credit card:
everything runs on your own computer with [Ollama](https://ollama.com).
Part of the **AI Projects in Python** series on [Happy Learning HQ](https://www.youtube.com/@happylearninghq).

## Setup
```bash
ollama pull nomic-embed-text      # turns text into numbers (embeddings)
ollama pull llama3.2:3b           # writes the answers
pip install -r requirements.txt   # ollama, numpy, pypdf
```
Python 3.12 or newer.

## Run
```bash
python rag.py        # build the index from docs/handbook.pdf (once)
python chat.py       # ask questions
python eval.py       # score the pipeline on questions.json (takes a few minutes on a CPU)
```
`docs/handbook.pdf` is a fictional handbook, so the model cannot already know the answers.
Use your own PDF: `python rag.py path/to/file.pdf`.

## How it works
1. `load_pdf`: PDF to clean text
2. `chunk_text`: small overlapping pieces
3. `embed`: each piece becomes 768 numbers
4. `retrieve`: cosine similarity picks the closest chunks to the question
5. `answer`: the model sees ONLY those chunks (or says "I don't know")

## Eval results (17 questions, temperature 0)
| chunk size | top k | retrieval | answers |
|---|---|---|---|
| 100 | 1 | 12/15 | 10/17 |
| 200 | 2 | 15/15 | 15/17 |
| **400** | **3** | 15/15 | **16/17** |
| 1500 | 1 | 11/15 | 12/17 |

## Challenge
One question still fails ("What is the re-evaluation fee per paper?") even though retrieval found the right chunk.
Try a bigger model or a better prompt and push the score to 17/17.
