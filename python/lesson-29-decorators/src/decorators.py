from functools import wraps

def log(func):
    @wraps(func)
    def wrapper(*args):
        return func(*args)
    return wrapper

@log
def add(a, b):
    return a + b

print(add.__name__)
