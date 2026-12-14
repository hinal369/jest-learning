const calculateDiscount = require("./calculateDiscount")

describe("calculateDiscount", () => {
  test("Should return expected result for valid input", () => {
    // Arrange
    const price = 1000;
    const discount = 10;

    // Act
    const result = calculateDiscount(price, discount);

    // Assert
    expect(result).toBe(900);
  });

  test("Should throw error when price is Zero", () => {
    const price = 0;
    const discount = 10;

    expect(() => calculateDiscount(price, discount)).toThrow("Invalid price");
  });

  test("Should throw error when discount exceeds than 100", () => {
    const price = 100;
    const discount = 110;

    expect(() => calculateDiscount(price, discount)).toThrow("Invalid discount")
  });

  test("Should return full price when discount is zero", () => {
    // Arrange
    const price = 1000;
    const discount = 0;

    // Act
    const result = calculateDiscount(price, discount);

    // Assert
    expect(result).toBe(1000);
  })
})