const getUser = require("./getUserAsync");

describe("getUser", () => {
  test("Should return Hinal when user id is 1", async () => {
    const mockFindById = jest.fn();

    mockFindById.mockResolvedValue({
      id: 1,
      name: "Hinal",
    });

    const userRepository = {
      findById: mockFindById,
    };

    const result = await getUser(1, userRepository);

    expect(result.name).toBe("Hinal");
  });

  test("Should call mock function with user id is 1", async () => {
    const mockFindById = jest.fn();

    mockFindById.mockResolvedValue({
      id: 1,
      name: "Hinal",
    });

    const userRepository = {
      findById: mockFindById,
    };

    await getUser(1, userRepository);

    expect(mockFindById).toHaveBeenCalledWith(1);
  });

  test("Should throw an error when findById rejected", async () => {
    const mockFindById = jest.fn();

    mockFindById.mockRejectedValue(new Error("Database connection failed"));

    const userRepository = {
      findById: mockFindById,
    };

    await expect(getUser(1, userRepository)).rejects.toThrow("Database connection failed")
  });
});
