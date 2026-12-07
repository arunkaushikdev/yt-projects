try:
    with open("data.txt") as file:
        print(file.read())
except FileNotFoundError:
    print("No file yet")
