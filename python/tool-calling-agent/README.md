# Tool-calling AI agent from scratch (Python, 100% local)

An expense assistant that decides **by itself** which tool to call (look up totals, list expenses,
add an expense, do exact maths), runs it, reads the result and answers. No framework, no API key:
everything runs on your computer with [Ollama](https://ollama.com).
Part of the **AI Projects in Python** series on [Happy Learning HQ](https://www.youtube.com/@happylearninghq).

## Setup
```bash
ollama pull qwen3:4b          # the model (about 2.5 GB)
pip install -r requirements.txt
```
Python 3.12 or newer.

## Run
```bash
python chat.py     # talk to the agent
python eval.py qwen3:4b llama3.2:3b   # score models on cases.json (slow on a CPU; pull llama3.2:3b too)
```

## How it works
1. `tools.py`: plain Python functions + a JSON description of each (name, what it does, parameters)
2. `agent.py`: the loop. Ask the model, run the tools it requests, give it the results, repeat
3. Guardrails: `MAX_STEPS` stops endless loops, tool errors go back to the model as text, `calculate` never uses `eval()`

## Eval results (10 cases: right tools AND right answer)
| model | score |
|---|---|
| llama3.2:3b | 4/10 (calls calculate for everything, even "capital of France") |
| **qwen3:4b** | **9/10 and 10/10** (two runs: small models are not fully repeatable even at temperature 0) |

## Challenge
In one run "How much more did I spend on food than on fun?" failed: the model did the subtraction in its head instead of calling `calculate`. Make the agent do it every time (better prompt or tool description). Careful: one stricter prompt made it loop forever, which is exactly why `MAX_STEPS` exists.
