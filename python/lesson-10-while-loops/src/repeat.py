text = input("Age: ")
while not text.isdigit():
    print("Digits only")
    text = input("Age: ")
print("Saved", int(text))
