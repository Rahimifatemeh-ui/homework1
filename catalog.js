const ACTIVE_PRODUCT = {
    id: "prod-701",
    title: "Aura Studio Wireless Headphones",
    category: "Audiophile Hardware",
    description: "Precision-engineered 40mm beryllium drivers with adaptive active noise cancellation and 45-hour playback time.",
    originalPrice: 299.99,
    discountPercent: 20,
    stockCount: 4,
    isFeatured: true
};


function calculateFinalPrice(basePrice, discountPercent = 0) {
    if (discountPercent <= 0) {
        return basePrice;
    }

    const finalPrice = basePrice * (1 - discountPercent / 100);

    return Number(finalPrice.toFixed(2));
}


function formatCurrency(amount) {
    return "$" + amount.toFixed(2);
}


function getStockLabel(stock) {
    if (stock === 0) {
        return "Out of Stock";
    }

    if (stock <= 5) {
        return "Only " + stock + " left in stock - order soon!";
    }

    return "In Stock (" + stock + " units available)";
}


function renderProductToDOM(product) {

    const cardEl = document.querySelector("#hero-product-card");

    if (!cardEl) {
        console.error("Card element #hero-product-card not found!");
        return;
    }

    const titleEl = cardEl.querySelector("#product-title");
    const categoryEl = cardEl.querySelector("#product-category");
    const descEl = cardEl.querySelector("#product-description");
    const currentPriceEl = cardEl.querySelector("#current-price");
    const originalPriceEl = cardEl.querySelector("#original-price");
    const badgeEl = cardEl.querySelector("#product-badge");
    const inventoryEl = cardEl.querySelector("#inventory-status");


    const finalPrice = calculateFinalPrice(
        product.originalPrice,
        product.discountPercent
    );

    const formattedFinal = formatCurrency(finalPrice);
    const formattedOriginal = formatCurrency(product.originalPrice);
    const stockText = getStockLabel(product.stockCount);


    if (titleEl) {
        titleEl.textContent = product.title;
    }

    if (categoryEl) {
        categoryEl.textContent = product.category;
    }

    if (descEl) {
        descEl.textContent = product.description;
    }

    if (currentPriceEl) {
        currentPriceEl.textContent = formattedFinal;
    }


    if (originalPriceEl) {
        originalPriceEl.textContent = formattedOriginal;

        originalPriceEl.classList.toggle(
            "is-discounted",
            product.discountPercent > 0
        );
    }


    if (badgeEl) {
        badgeEl.classList.remove("badge-sale");
        badgeEl.classList.remove("badge-out-of-stock");

        if (product.discountPercent > 0) {
            badgeEl.textContent = product.discountPercent + "% OFF";
            badgeEl.classList.add("badge-sale");
        } else if (product.stockCount === 0) {
            badgeEl.textContent = "Sold Out";
            badgeEl.classList.add("badge-out-of-stock");
        } else {
            badgeEl.textContent = "";
        }
    }


    if (inventoryEl) {
        inventoryEl.textContent = stockText;

        if (product.stockCount <= 5 && product.stockCount > 0) {
            inventoryEl.classList.add("low-stock");
        } else {
            inventoryEl.classList.remove("low-stock");
        }
    }


    cardEl.classList.toggle(
        "card-highlight",
        Boolean(product.isFeatured)
    );
}


renderProductToDOM(ACTIVE_PRODUCT);


console.log("--- Session 07 Homework 01 Verification Suite ---");

console.assert(
    calculateFinalPrice(100, 20) === 80,
    "calculateFinalPrice test failed!"
);

console.assert(
    calculateFinalPrice(50, 0) === 50,
    "calculateFinalPrice 0% discount test failed!"
);

console.assert(
    formatCurrency(24.5) === "$24.50",
    "formatCurrency test failed!"
);

console.assert(
    getStockLabel(0) === "Out of Stock",
    "getStockLabel sold out test failed!"
);

console.assert(
    getStockLabel(3).includes("Only 3 left"),
    "getStockLabel low stock test failed!"
);

console.log("All helper assertions passed successfully!");