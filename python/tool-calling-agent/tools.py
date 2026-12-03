"""The tools our agent can call: plain Python functions + a JSON description each."""
import ast
import csv
import operator
from pathlib import Path

DATA = Path(__file__).parent / "data" / "expenses.csv"
WORKING = Path(__file__).parent / "data" / "expenses.working.csv"


def _rows():
    path = WORKING if WORKING.exists() else DATA
    with open(path, newline="") as f:
        return list(csv.DictReader(f))


# ---- the real functions ----------------------------------------------------
def total_spent(category=None):
    rows = [r for r in _rows() if category in (None, "", r["category"])]
    total = sum(float(r["amount"]) for r in rows)
    return f"{total:.2f} across {len(rows)} expenses"


def list_expenses(category=None, limit=5):
    rows = [r for r in _rows() if category in (None, "", r["category"])]
    lines = [f'{r["date"]} {r["category"]} {r["amount"]} {r["note"]}'
             for r in rows[-int(limit):]]
    return "\n".join(lines) or "no expenses found"


def add_expense(amount, category, note):
    row = {"date": "2026-11-26", "category": category,
           "amount": f"{float(amount):.2f}", "note": note}
    with open(WORKING, "w", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=list(row))
        writer.writeheader()
        writer.writerows(_rows())
        writer.writerow(row)
    return f"added {row['amount']} to {category}"


_OPS = {ast.Add: operator.add, ast.Sub: operator.sub, ast.Mult: operator.mul,
        ast.Div: operator.truediv, ast.USub: operator.neg}


def calculate(expression):
    """Safe calculator: only numbers and + - * / (never eval() model output!)."""
    def walk(node):
        if isinstance(node, ast.Constant) and isinstance(node.value, (int, float)):
            return node.value
        if isinstance(node, ast.BinOp) and type(node.op) in _OPS:
            return _OPS[type(node.op)](walk(node.left), walk(node.right))
        if isinstance(node, ast.UnaryOp) and type(node.op) in _OPS:
            return _OPS[type(node.op)](walk(node.operand))
        raise ValueError("only numbers and + - * / are allowed")
    return str(round(walk(ast.parse(expression, mode="eval").body), 2))


# ---- what the model sees: name, description, parameters --------------------
CATEGORY = {"type": "string", "enum": ["food", "transport", "fun", "books"]}

TOOLS = [
    {"type": "function", "function": {
        "name": "total_spent",
        "description": ("Total money spent. Pass a category to get the total for just "
                        "that category, or leave it out for everything."),
        "parameters": {"type": "object", "properties": {
            "category": CATEGORY}}}},
    {"type": "function", "function": {
        "name": "list_expenses",
        "description": "Show the most recent expenses, optionally only one category.",
        "parameters": {"type": "object", "properties": {
            "category": CATEGORY,
            "limit": {"type": "integer", "description": "how many rows to show"}}}}},
    {"type": "function", "function": {
        "name": "add_expense",
        "description": "Record a new expense.",
        "parameters": {"type": "object", "properties": {
            "amount": {"type": "number"},
            "category": CATEGORY,
            "note": {"type": "string"}},
            "required": ["amount", "category", "note"]}}},
    {"type": "function", "function": {
        "name": "calculate",
        "description": "Do arithmetic exactly. Use it for any maths instead of guessing.",
        "parameters": {"type": "object", "properties": {
            "expression": {"type": "string", "description": "e.g. 120 / 4"}},
            "required": ["expression"]}}},
]

REGISTRY = {t["function"]["name"]: globals()[t["function"]["name"]] for t in TOOLS}
