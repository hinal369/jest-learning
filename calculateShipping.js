function calculateShipping(isPremiumUser, orderAmount) {
  if (isPremiumUser) {
    return 0;
  }

  if (orderAmount >= 1000) {
    return 0;
  }

  return 100;
}

module.exports = calculateShipping;