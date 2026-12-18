function checkDiscount(isPremiumUser) {
  if (isPremiumUser) {
    return 20;
  } else {
    return 10;
  }
}

module.exports = checkDiscount;