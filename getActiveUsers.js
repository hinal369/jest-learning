function getActiveUsers(users) {
  if (!Array.isArray(users)) {
    throw new Error("Input must be an array");
  }

  return users.filter((user) => user.isActive);
}

module.exports = getActiveUsers;
