const getUserProfile = require("./getUserProfile");

describe("getUserProfile", () => {
  test("Should return user profile successfully", async () => {
    const mockFetchProfile = jest.fn();

    mockFetchProfile.mockResolvedValue({
      id: 1,
      name: "Hinal",
      email: "khalasi@gmail.com",
    });

    const userRespository = {
      fetchProfile: mockFetchProfile,
    }

    const result = await getUserProfile(1, userRespository);

    expect(mockFetchProfile).toHaveBeenCalledTimes(1);
    expect(result).toEqual({
      id: 1,
      name: "Hinal",
      email: "khalasi@gmail.com"
    })

    expect(mockFetchProfile).toHaveBeenCalledWith(1);
  });

  test("Should return error message when API returns null", async () => {
    const mockFetchProfile = jest.fn();
    mockFetchProfile.mockResolvedValue(null);

    const userRespository = {
      fetchProfile: mockFetchProfile,
    }

    await expect(getUserProfile(1, userRespository)).rejects.toThrow("Profile not found");
  });

  test("Should return error message when API failed", async () => {
    const mockFetchProfile = jest.fn();
    mockFetchProfile.mockRejectedValue(new Error("External API failed"));

    const userRespository = {
      fetchProfile: mockFetchProfile,
    }

    await expect(getUserProfile(1, userRespository)).rejects.toThrow("External API failed");
  });
})