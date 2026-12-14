function calculateDiscount(price, discount) {
    if (price <= 0) {
        throw new Error("Invalid price");
    }

    if (discount < 0 || discount > 100) {
        throw new Error("Invalid discount");
    }

    return price - (price * discount / 100);
}

module.exports = calculateDiscount;