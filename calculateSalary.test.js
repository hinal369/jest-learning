const checkDiscount = require("./calculateSalary");

describe("calculateSalary", () => {
  test("Should return 20 for premium user", () => {
    expect(checkDiscount(true)).toBe(20);
  });
});
