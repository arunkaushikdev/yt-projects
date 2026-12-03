const book: {
  readonly id: number;
  title: string;
  discount?: number;
} = { id: 101, title: "TypeScript Notes" };

const off = book.discount ?? 0;

book.title = "TypeScript Handbook";
console.log(book.id, book.title, off);
