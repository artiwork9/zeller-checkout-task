import { Checkout } from './checkout.js';
import { pricingRules } from './pricingRules.js';

function runTest(name: string, skus: string[], expected: number) {
  const co = new Checkout(pricingRules);
  skus.forEach((sku) => co.scan(sku));
  const total = co.total();
  const passed = Math.abs(total - expected) < 0.001;
  console.log(
    `${name}: Expected $${expected.toFixed(2)}, Got $${total.toFixed(2)} ${
      passed ? 'Pass' : 'Fail'
    }`
  );
  if (!passed) {
    throw new Error(`Test failed: ${name}`);
  }
}

// Scenario 1: 3 Apple TVs + 1 VGA
runTest('Scenario 1', ['atv', 'atv', 'atv', 'vga'], 249.0);

// Scenario 2: 5 Super iPads + 2 Apple TVs
runTest(
  'Scenario 2',
  ['atv', 'ipd', 'ipd', 'atv', 'ipd', 'ipd', 'ipd'],
  2718.95
);

// Scenario 3: 1 MacBook Pro + 1 VGA Adapter
runTest('Scenario 3', ['mbp', 'vga'], 1429.99);

console.log('All test cases passed!');
