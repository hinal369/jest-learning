const getUserDetails = require("./getUserDetails");

describe("getUserDetails", () => {
  test("Should return user succesfully", async () => {
    const mockFindById = jest.fn();
    mockFindById.mockResolvedValue({
      id: 1,
      name: "Hinal",
    });

    const userRepository = {
      findById: mockFindById,
    };

    const result = await getUserDetails(1, userRepository);

    expect(result).toEqual({
      id: 1,
      name: "Hinal",
    });
  });

  test("Should throw error when passing null", async () => {
    const mockFindById = jest.fn();
    mockFindById.mockResolvedValue(null);

    const userRepository = {
      findById: mockFindById,
    };

    await expect(getUserDetails(1, userRepository)).rejects.toThrow(
      "User not found",
    );
  });

  test("Should throw error when database connection failed", async () => {
    const mockFindById = jest.fn();
    mockFindById.mockRejectedValue(new Error("Database connection failed"));

    const userRepository = {
      findById: mockFindById,
    };

    await expect(getUserDetails(1, userRepository)).rejects.toThrow(
      "Database connection failed",
    );
  });
});
