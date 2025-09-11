import { products } from "./products.js";

export class Checkout {
  private items: string[] = [];
  private rules: ((items: string[]) => number)[];
  
  constructor(rules: ((items: string[]) => number)[]) {
    this.rules = rules;
  }

  scan(sku: string): void {
    if (!products[sku]) {
      throw new Error(`Unknown SKU: ${sku}`);
    }
    this.items.push(sku);
  }

  total(): number {
    // Sum using pricing rules
    const subtotal = this.rules
      .map(rule => rule(this.items))
      .reduce((sum, val) => sum + val, 0);
    return Number(subtotal.toFixed(2));
  }
}
