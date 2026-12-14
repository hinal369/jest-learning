const divide = require("./divide")

describe("divide", () => {
  test("Valid input should return expected result", () => {
    const result = divide(10, 2);
    expect(result).toBe(5);
  }) 

  it("Should throw error when there is Zero ", () => {
    expect(() => divide(10, 0)).toThrow("Cannot divide by zero");
  })
})