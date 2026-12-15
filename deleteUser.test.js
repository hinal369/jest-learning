const deleteUser = require("./deleteUser");

describe("deleteUser", () => {
  test("Should delete user successfully", async () => {
    const mockDeleteById = jest.fn();

    mockDeleteById.mockResolvedValue(true);

    const userRepository = {
      deleteById: mockDeleteById,
    };

    const result = await deleteUser(10, userRepository);

    expect(result).toBe(true);
    expect(mockDeleteById).toHaveBeenCalledTimes(1);
    expect(mockDeleteById).toHaveBeenCalledWith(10);

  });
});
