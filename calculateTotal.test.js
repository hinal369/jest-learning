const calculateTotal = require("./calculateTotal");

// test("should calculate total correctly", () => {
//     // Arrange
//     const price = 100;
//     const quantity = 5;

//     // Act
//     const result = calculateTotal(price, quantity);

//     // Assert
//     expect(result).toBe(500);
// });

describe("calculateTotal", () => {
    test("should calculate total correctly", () => {
        expect(calculateTotal(100, 5)).toBe(500);
    })

    test("should return zero when price is zero", () => {
        expect(calculateTotal(0, 5)).toBe(0);
    })

    test("should calculate total for quantity one", () => {
        expect(calculateTotal(100, 1)).toBe(100);
    })
    
    test("should calculate total for decimal price", () => {
        expect(calculateTotal(10.5, 2)).toBe(21);
    })
});