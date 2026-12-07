import json

bad = "{'name': 'Asha'}"
try:
    json.loads(bad)
except json.JSONDecodeError:
    print("Invalid JSON")
