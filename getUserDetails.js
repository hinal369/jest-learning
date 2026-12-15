async function getUserDetails(userId, userRepository) {
    const user = await userRepository.findById(userId);

    if (!user) {
        throw new Error("User not found");
    }

    return user;
}

module.exports = getUserDetails;