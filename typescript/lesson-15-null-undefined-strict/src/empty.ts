function length(text: string | null): number {
  if (text === null) {
    return 0;
  }
  return text.length;
}

console.log(length("hello"), length(null));
