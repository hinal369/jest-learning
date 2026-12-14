const getUser = require("./getUser");

describe("getUser", () => {
  test("Should return expected result for valid input", () => {
    const user = {
      name: "Hinal",
      role: "Admin",
    };

    const result = getUser(user);

    expect(result).toEqual({
      name: "Hinal",
      role: "Admin",
    });
  });

  test("Should throw error when passing null", () => {
    expect(() => getUser(null)).toThrow("User not found");
  });

  test("Should throw error when passing {}", () => {
    expect(() => getUser({})).toThrow("User name is required");
  });
});
