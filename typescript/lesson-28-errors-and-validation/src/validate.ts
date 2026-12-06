class ValidationError extends Error {
  constructor(public field: string) {
    super(`Invalid ${field}`);
    this.name = "ValidationError";
  }
}

function requireName(name: string): string {
  if (name.trim() === "") throw new ValidationError("name");
  return name;
}

try {
  requireName("  ");
} catch (e) {
  if (e instanceof ValidationError) {
    console.log(e.message, e.field);
  }
}
