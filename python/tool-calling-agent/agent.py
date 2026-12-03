"""A tool-calling agent from scratch: ask the model, run its tool calls, repeat."""
import ollama

from tools import REGISTRY, TOOLS

MODEL = "qwen3:4b"
MAX_STEPS = 6  # guardrail: an agent must never loop forever

SYSTEM = (
    "You are a helpful expense assistant. Use the tools to look up or change data. "
    "Never guess numbers: use total_spent, list_expenses or calculate. "
    "When you have what you need, answer in one short sentence."
)


def run_tool(call):
    """Run one tool call. Errors go back to the model as text, never crash."""
    name, args = call.function.name, call.function.arguments
    try:
        return str(REGISTRY[name](**args))
    except Exception as error:
        return f"error: {error}"


def run_agent(question, verbose=True):
    messages = [{"role": "system", "content": SYSTEM}, {"role": "user", "content": question}]
    calls_made = []
    for step in range(MAX_STEPS):
        # qwen3 "thinks" first, which is slow, so we switch that off
        think = {"think": False} if "qwen3" in MODEL else {}
        reply = ollama.chat(
            model=MODEL, messages=messages, tools=TOOLS,
            options={"temperature": 0}, **think,
        )
        messages.append(reply.message)
        if not reply.message.tool_calls:  # no tool wanted: this is the final answer
            text = reply.message.content.split("</think>")[-1]  # drop any leaked reasoning
            return text.strip(), calls_made
        for call in reply.message.tool_calls:
            result = run_tool(call)
            name, args = call.function.name, dict(call.function.arguments)
            calls_made.append((name, args))
            if verbose:
                print(f"  tool: {name}({args}) -> {result}")
            messages.append({"role": "tool", "tool_name": name, "content": result})
    return "Sorry, I could not finish in time.", calls_made
