const getUsers = require("./getUsers");

describe("getUsers", () => {
  test("Should return users successfully", async () => {
    const mockFindById = jest.fn();

    mockFindById
      .mockResolvedValueOnce({ id: 1, name: "Hinal" })
      .mockResolvedValueOnce({ id: 2, name: "Pruthvi" })
      .mockResolvedValueOnce({ id: 3, name: "Sahaj" });

    const userRepository = {
      findById: mockFindById,
    };

    const ids = [1, 2, 3];

    const result = await getUsers(ids, userRepository);

    expect(result).toHaveLength(3);

    expect(mockFindById).toHaveBeenCalledTimes(3);

    expect(mockFindById).toHaveBeenNthCalledWith(1, 1);
    expect(mockFindById).toHaveBeenNthCalledWith(2, 2);
    expect(mockFindById).toHaveBeenNthCalledWith(3, 3);

    expect(result[0].id).toBe(1);
    expect(result[1].id).toBe(2);
    expect(result[2].id).toBe(3);
  });
});