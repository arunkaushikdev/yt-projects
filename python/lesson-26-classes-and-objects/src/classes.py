class Student:
    def __init__(self):
        self.subjects = []

a = Student()
b = Student()
a.subjects.append("Maths")
print(a.subjects, b.subjects)
