const checkEligibility = require("./checkEligibility");

describe("checkEligibility", () => {
  test("Should return eligible when age greater than 18", () => {
    const age = 25;

    const result = checkEligibility(age);

    expect(result).toBe("Eligible");
  });

  test("Should return not eligible when age less than 18", () => {
    const age = 16;

    const result = checkEligibility(age);

    expect(result).toBe("Not eligible");
  });
});
