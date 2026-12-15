async function getUsers(ids, userRepository) {
    const users = [];

    for (const id of ids) {
        const user = await userRepository.findById(id);
        users.push(user);
    }

    return users;
}

module.exports = getUsers;