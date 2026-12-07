class Shape:
    def area(self):
        return 0

class Square(Shape):
    def area(self):
        return 16

class Circle(Shape):
    def area(self):
        return 28

for shape in [Square(), Circle()]:
    print(shape.area(), isinstance(shape, Shape))
