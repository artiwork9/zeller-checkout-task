import { products } from "./products.js";
/**
 * Scan items: return new array with added SKU
 */
export const scanItems = (items, sku) => {
    if (!products[sku]) {
        throw new Error(`Unknown SKU: ${sku}`);
    }
    return [...items, sku];
};
/**
 * Apply discount rules based on SKU
 */
const applyDiscountRule = (sku, qty, price) => {
    switch (sku) {
        case "atv":
            // Buy 3, pay for 2
            const freeItems = Math.floor(qty / 3);
            return price * (qty - freeItems);
        case "ipd":
            // Price drops to $499.99 if qty > 4
            const discountedPrice = qty > 4 ? 499.99 : price;
            return qty * discountedPrice;
        default:
            // Standard pricing
            return qty * price;
    }
};
/**
 * Calculate cart total
 */
export const calculateTotal = (items) => {
    // Count items by SKU
    const counts = {};
    for (const sku of items) {
        counts[sku] = (counts[sku] || 0) + 1;
    }
    // Sum total using discount rules
    let total = 0;
    for (const [sku, qty] of Object.entries(counts)) {
        const product = products[sku];
        if (!product)
            continue;
        total += applyDiscountRule(sku, qty, product.price);
    }
    return Number(total.toFixed(2));
};
