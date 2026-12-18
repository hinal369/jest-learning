const userService = {
  getUsers: async () => {
    return [
      { id: 1, name: "John" },
      { id: 2, name: "David" }
    ];
  }
};


module.exports = userService.getUsers;