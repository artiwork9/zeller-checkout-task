import { Checkout } from "./checkout.js";
import { pricingRules } from "./pricingRules.js";

function runSample() {
  const co = new Checkout(pricingRules);

  // Example scan sequence
  const skus = ["atv", "atv", "atv", "vga"];
  skus.forEach((sku) => co.scan(sku));

  const total = co.total();
  console.log(`Total price for [${skus.join(", ")}]: $${total.toFixed(2)}`);
}

runSample();
