function show(when: Date | string): string {
  if (when instanceof Date) {
    return when.toISOString().slice(0, 10);
  }
  return when;
}

console.log(show(new Date("2027-01-15")));
console.log(show("tomorrow"));
