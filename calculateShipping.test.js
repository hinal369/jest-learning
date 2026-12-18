const calculateShipping = require("./calculateShipping");

describe("calculateShipping", () => {
  let isPremiumUser;
  let orderAmount;

  beforeEach(() => {
    isPremiumUser = false;
    orderAmount = 500;
  })

  test("Should provide free shipping to premium user", () => {
    isPremiumUser = true;
    const result = calculateShipping(isPremiumUser, orderAmount);
    expect(result).toBe(0);
  });

  test("- Should provide free shipping when order amount is at least 1000", () => {
    orderAmount = 1500;
    const result = calculateShipping(isPremiumUser, orderAmount);
    expect(result).toBe(0);
  });

   test("Should charge 100 shipping for non-premium users with orders below 1000.", () => {
    const result = calculateShipping(isPremiumUser, orderAmount);
    expect(result).toBe(100);
  });
})