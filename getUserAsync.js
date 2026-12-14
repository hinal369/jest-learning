async function getUser(userId, userRepository) {
    return await userRepository.findById(userId);
}

module.exports = getUser;