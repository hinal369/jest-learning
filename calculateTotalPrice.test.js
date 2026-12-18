const calculateTotalPrice = require("./calculateTotalPrice");

describe("calculateTotalPrice", () => {
  let price;
  let discount;
  let mockFunction;

  beforeEach(() => {
    price = 1000;
    discount = 10;
    mockFunction = jest.fn();
  });


  afterEach(() => {
    jest.clearAllMocks();
  });

  test("Should return 10% discount correctly", () => {
    const result = calculateTotalPrice(price, discount);

    expect(result).toBe(900);
  });

  test("Should throw an error when price is 0", () => {
    price = 0;

    expect(() => calculateTotalPrice(price, discount)).toThrow("Invalid input");
  });

  test("Should throw an error when discount is greater than 100", () => {
    discount = 110;

    expect(() => calculateTotalPrice(price, discount)).toThrow("Invalid input");
  });

  test("Should verifies that mock function called exactly once", () => {
    mockFunction(price, discount);
    expect(mockFunction).toHaveBeenCalledTimes(1);
  });
})