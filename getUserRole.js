function getUserRole(user) {
    if (!user) {
        throw new Error("User not found");
    }

    return user.role ?? "guest";
}

module.exports = getUserRole;