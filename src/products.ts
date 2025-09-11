export type Product = {
  name: string;
  price: number;
};

export const products: Record<string, Product> = {
  ipd: { name: "Super iPad", price: 549.99 },
  mbp: { name: "MacBook Pro", price: 1399.99 },
  atv: { name: "Apple TV", price: 109.50 },
  vga: { name: "VGA Adapter", price: 30.00 },
};
