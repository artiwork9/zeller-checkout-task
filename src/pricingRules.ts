import { products } from "./products.js";

type PricingRuleFn = (items: string[]) => number;

export const pricingRules: PricingRuleFn[] = [
  // Apple TV "3 for 2" deal
  (items) => {
    const qty = items.filter(sku => sku === "atv").length;
    const price = products["atv"].price;
    const free = Math.floor(qty / 3);
    return price * (qty - free);
  },
  // Super iPad bulk discount
  (items) => {
    const qty = items.filter(sku => sku === "ipd").length;
    const price = qty > 4 ? 499.99 : products["ipd"].price;
    return qty * price;
  },
  // MacBook Pro base price
  (items) => {
    const qty = items.filter(sku => sku === "mbp").length;
    return qty * products["mbp"].price;
  },
  // VGA Adapter base price
  (items) => {
    const qty = items.filter(sku => sku === "vga").length;
    return qty * products["vga"].price;
  },
];
