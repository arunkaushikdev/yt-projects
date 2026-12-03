"""Score the agent: did it pick the RIGHT tools, and is the final answer correct?"""
import json
import sys
from pathlib import Path

import agent
from tools import WORKING

MODELS = sys.argv[1:] or ["llama3.2:3b"]
cases = json.load(open("cases.json"))

for model in MODELS:
    agent.MODEL = model
    right_tools = right_answer = 0
    for case in cases:
        WORKING.unlink(missing_ok=True)                      # fresh data for every case
        answer, calls = agent.run_agent(case["q"], verbose=False)
        used = {name for name, _ in calls}
        tools_ok = used == set(case["tools"])
        answer_ok = case["gold"].lower() in answer.replace(",", "").replace("$", "").lower()
        right_tools += tools_ok
        right_answer += tools_ok and answer_ok               # a right answer from wrong tools is luck
        print(f'{"PASS" if tools_ok and answer_ok else "FAIL"}  {case["q"]}  tools={sorted(used)}')
    WORKING.unlink(missing_ok=True)
    print(f"\n{model}: right tools {right_tools}/{len(cases)}   fully correct {right_answer}/{len(cases)}\n")
