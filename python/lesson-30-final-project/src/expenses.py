from tracker import Tracker

tracker = Tracker()
while True:
    choice = input("add / total / quit: ")
    if choice == "quit":
        break
    elif choice == "add":
        name = input("Name: ")
        try:
            tracker.add(name, float(input("Amount: ")))
        except ValueError as error:
            print("Not saved:", error)
    elif choice == "total":
        print(f"Total: {tracker.total():.2f}")
