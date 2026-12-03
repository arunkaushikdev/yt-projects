from agent import run_agent

print("Expense assistant (Ctrl+C to quit)\n")
while True:
    answer, _ = run_agent(input("You: "))
    print("Bot:", answer, "\n")
