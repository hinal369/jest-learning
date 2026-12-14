const getUserRole = require("./getUserRole")

describe("getUserRole", () => {
  test("Should return admin when role is admin", () => {

    const user = {
      id: 1,
      role: "admin",
    }

    const result = getUserRole(user);

    expect(result).toBe("admin");
  });

  test("Should return guest when role is not define", () => {

    const user = {
      id: 1,
    }

    const result = getUserRole(user);

    expect(result).toBe("guest");
  });

  test("Should return guest when role is null", () => {

    const user = {
      id: 1,
      role: null
    }

    const result = getUserRole(user);

    expect(result).toBe("guest");
  });

  test("Should throw error when passing null", () => {

    const user = null;

    expect(() =>  getUserRole(user)).toThrow("User not found");
  });
})