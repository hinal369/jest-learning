async function getUserProfile(userId, userApi) {
  const response = await userApi.fetchProfile(userId);

  if (!response) {
    throw new Error("Profile not found");
  }

  return {
    id: response.id,
    name: response.name,
    email: response.email,
  };
}

module.exports = getUserProfile;