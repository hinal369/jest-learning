async function deleteUser(userId, userRepository) {
    return await userRepository.deleteById(userId);
}

module.exports = deleteUser;