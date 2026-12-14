function filterProducts(products, minPrice) {
    if (!Array.isArray(products)) {
        throw new Error("Products must be an array");
    }

    return products.filter(product => product.price >= minPrice);
}

module.exports = filterProducts;