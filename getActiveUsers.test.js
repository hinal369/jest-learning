const getActiveUsers = require('./getActiveUsers')

describe("getActiveUsers", () => {
  test("Should contains excatly 2 users", () => {
    const users =  [
      { "id": 1, name: "Hinal", isActive: true },
      { "id": 2, name: "Pruthvi", isActive: false },
      { "id": 3, name: "Rahul", isActive: true },
      { "id": 4, name: "Sahaj", isActive: false }
    ]

    const result = getActiveUsers(users);

    expect(result).toHaveLength(2);
  })

  test("First user should be Hinal", () => {
    const users =  [
      { "id": 1, name: "Hinal", isActive: true },
      { "id": 2, name: "Pruthvi", isActive: false },
      { "id": 3, name: "Rahul", isActive: true },
      { "id": 4, name: "Sahaj", isActive: false }
    ]

    const result = getActiveUsers(users);

    expect(result[0].name).toBe("Hinal");
  })

  test("Every users has isActive equal to true", () => {
    const users =  [
      { "id": 1, name: "Hinal", isActive: true },
      { "id": 2, name: "Pruthvi", isActive: false },
      { "id": 3, name: "Rahul", isActive: true },
      { "id": 4, name: "Sahaj", isActive: false }
    ]

    const result = getActiveUsers(users);

    result.forEach(users => {
      expect(users.isActive).toBe(true);
    })
  })

  test("Passing a string should throw error", () => {
    const users = "Hinal";
    expect(() => getActiveUsers(users)).toThrow("Input must be an array");
  })
})