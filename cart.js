const MASTER_CATALOG = Object.freeze([
  { id: 101, title: "Studio Headphones", price: 250, inStock: true },
  { id: 102, title: "Mechanical Keyboard", price: 140, inStock: true },
  { id: 103, title: "USB-C Charging Hub", price: 50, inStock: true },
  { id: 104, title: "Wireless Gaming Mouse", price: 80, inStock: false }
]);

const cart = [];

for (const product of MASTER_CATALOG) {
  if (product.id === 101) {
    cart.push({ ...product, quantity: 2 });
  } else if (product.id === 103) {
    cart.push({ ...product, quantity: 1 });
  }
}

let subtotal = 0;

for (const item of cart) {
  subtotal += item.price * item.quantity;
}

const couponCode = "SAVE10";
const isVipMember = true;

let discountAmount = 0;

if (couponCode === "SAVE10") {
  discountAmount = subtotal * 0.10;
} else if (couponCode === "VIP20" && isVipMember) {
  discountAmount = subtotal * 0.20;
} else {
  discountAmount = 0;
}

const shippingFee = isVipMember ? 0 : 15;

const finalTotal = subtotal - discountAmount + shippingFee;

console.log("=== CHECKOUT RECEIPT ===");
console.log("Subtotal: $" + subtotal);
console.log("Discount: -$" + discountAmount);
console.log("Shipping: $" + shippingFee);
console.log("Final Total: $" + finalTotal);

console.log("Running Verification Tests...");

const originalPrice = MASTER_CATALOG[0].price;

if (cart.length > 0) {
  cart[0].price = 1;
}

const catalogUnmutated = MASTER_CATALOG[0].price === originalPrice;

console.log(
  catalogUnmutated
    ? "Test 1 Passed: Master catalog is safe."
    : "Test 1 FAILED: Master catalog was mutated!"
);

console.log(
  subtotal === 550
    ? "Test 2 Passed: Subtotal is correct."
    : "Test 2 FAILED: Subtotal is incorrect."
);

console.log(
  discountAmount === 55 && shippingFee === 0 && finalTotal === 495
    ? "Test 3 Passed: Discount and shipping are correct."
    : "Test 3 FAILED: Final total is incorrect."
);

console.log("Verification complete!");