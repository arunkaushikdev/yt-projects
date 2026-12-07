def grade(marks):
    """Return a grade for the marks."""
    if marks >= 60:
        return "Pass"
    return "Fail"

print(grade(75))
print(grade(30))
