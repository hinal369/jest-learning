function getUser(user) {
    if (!user) {
        throw new Error("User not found");
    }

    if (!user.name) {
        throw new Error("User name is required");
    }

    return {
        name: user.name,
        role: user.role || "user"
    };
}

module.exports = getUser;