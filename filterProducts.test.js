const filterProducts = require("./filterProducts")

describe("filterProducts", () => {

  test("Should return products whose price is greater than or equal to 500", () => {
    // Arrange
    const products = [
      { id: 1, price: 300 },
      { id: 2, price: 600 },
      { id: 3, price: 1000 },
      { id: 4, price: 500 },
      { id: 5, price: 200 },
    ];

    const minPrice = 500;

    // Act
    const result = filterProducts(products, minPrice);

    // Assert
    expect(result).toEqual([
      { id: 2, price: 600 },
      { id: 3, price: 1000 },
      { id: 4, price: 500 },
    ]);
  });


   test("Should return emty array when no products match", () => {
    // Arrange
    const products = [
      { id: 1, price: 300 },
      { id: 2, price: 100 },
    ];

    const minPrice = 500;

    // Act
    const result = filterProducts(products, minPrice);

    // Assert
    expect(result).toEqual([]);
  });


  test("Should throw error when passing a string", () => {
    expect(() => filterProducts("abc", 500)).toThrow("Products must be an array");
  });

  test("Should not modify the original products array", () => {
    const products = [
        { id: 1, price: 300 },
        { id: 2, price: 600 }
    ];

    const originalProducts = structuredClone(products);

    filterProducts(products, 500);

    expect(products).toEqual(originalProducts);
  });
})