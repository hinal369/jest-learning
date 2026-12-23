const userService = require("./userServiceSpy");

describe("userService", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });
  
  test("Should successfully return user", () => {
    const spy = jest.spyOn(userService, "getUser");
    const result = userService.getUser(1);

    expect(result.name).toBe("John");
    expect(spy).toHaveBeenCalledTimes(1);
    expect(spy).toHaveBeenCalledWith(1);
  });

  test("Should return mock value", () => {
    const spy = jest.spyOn(userService, "getUser").mockReturnValue({
      id: 5,
      name: "Alex",
    });
    const result = userService.getUser(1);

    expect(result.name).toBe("Alex");
    expect(spy).toHaveBeenCalledWith(1);
  });

  test("Should return John for ID 1 and David for ID 2", () => {
    const spy = jest
      .spyOn(userService, "getUser")
      .mockImplementationOnce(() => ({
        id: 1,
        name: "John",
      }))
      .mockImplementationOnce(() => ({
        id: 2,
        name: "David",
      }));

    const result = userService.getUser(1);
    expect(result).toEqual({
      id: 1,
      name: "John",
    });

    const result1 = userService.getUser(2);
    expect(result1).toEqual({
      id: 2,
      name: "David",
    });

    expect(spy).toHaveBeenNthCalledWith(1, 1);
    expect(spy).toHaveBeenNthCalledWith(2, 2);
    expect(spy).toHaveBeenCalledTimes(2);
  });
});
