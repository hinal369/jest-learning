function checkEligibility(age) {
  if (age >= 18) {
    return "Eligible";
  }

  return "Not eligible";
}

module.exports = checkEligibility;