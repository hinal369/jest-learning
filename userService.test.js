const getUsers = require("./userService");

describe("userService", () => {
  let databaseConnected;
  let userId;

  beforeAll(() => {
    databaseConnected = true;
  });

  afterAll(() => {
    databaseConnected = false;
  });

  beforeEach(() => {
    userId = 1;
  });

  afterEach(() => {
    userId = null;
  })

  test("Should return database connection true", () => {
    expect(databaseConnected).toBe(true);
  });

  test("Should return two users", async () => {
    const result = await getUsers();
    // expect(result).toHaveLength(2);
    expect(result).toEqual( [
      { id: 1, name: "John" },
      { id: 2, name: "David" }
    ]);
  })

})