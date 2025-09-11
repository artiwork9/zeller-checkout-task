import { scanItems, calculateTotal } from "./checkout.js";

type Scenario = {
  name: string;
  skus: string[];
  expected: number;
};

const scenarios: Scenario[] = [
  {
    name: "Scenario 1: 3 Apple TVs + 1 VGA",
    skus: ["atv", "atv", "atv", "vga"],
    expected: 249.0,
  },
  {
    name: "Scenario 2: 5 Super iPads + 2 Apple TVs",
    skus: ["atv", "ipd", "ipd", "atv", "ipd", "ipd", "ipd"],
    expected: 2718.95,
  },
  {
    name: "Scenario 3: 1 MacBook Pro + 1 VGA Adapter",
    skus: ["mbp", "vga"],
    expected: 1399.99, 
  },
];

// Run all scenarios
scenarios.forEach(({ name, skus, expected }) => {
  let items: string[] = [];
  for (const sku of skus) {
    items = scanItems(items, sku);
  }
  const total = calculateTotal(items);

  console.log(
    `${name} -> Expected: $${expected.toFixed(2)}, Got: $${total.toFixed(2)}`
  );
});
