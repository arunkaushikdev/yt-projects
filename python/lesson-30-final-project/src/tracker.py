import json

class Tracker:
    def __init__(self, path="data.json"):
        self.path = path
        try:
            with open(path) as file:
                self.items = json.load(file)
        except FileNotFoundError:
            self.items = []

    def add(self, name, amount):
        if amount <= 0:
            raise ValueError("amount must be positive")
        self.items.append({"name": name, "amount": amount})
        with open(self.path, "w") as file:
            json.dump(self.items, file)

    def total(self):
        return sum(item["amount"] for item in self.items)
