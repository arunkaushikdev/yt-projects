class Product {
  constructor(
    readonly title: string,
    private price: number,
  ) {}

  label(): string {
    return `${this.title}: ${this.price}`;
  }
}

console.log(new Product("Pen", 20).label());
