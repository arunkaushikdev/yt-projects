def add_item(item, box=None):
    if box is None:
        box = []
    box.append(item)
    return box

print(add_item("pen"))
print(add_item("book"))
