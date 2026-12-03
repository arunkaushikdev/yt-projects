interface Product {
  title: string;
  price: number;
}

interface Cart {
  items: Product[];
  total(): number;
}

const cart: Cart = {
  items: [{ title: "Pen", price: 20 }],
  total() {
    return this.items.reduce((sum, p) => sum + p.price, 0);
  },
};
console.log(cart.total());
