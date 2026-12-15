async function processPayment(amount, paymentGateway) {
  if (amount <= 0) {
    throw new Error("Invalid payment amount");
  }

  let payment;

  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      payment = await paymentGateway.charge(amount);
      break;
    } catch (error) {
      if (attempt === 2) {
        throw error;
      }
    }
  }

  if (!payment.success) {
    throw new Error("Payment failed");
  }

  return {
    transactionId: payment.transactionId,
    status: "completed",
  };
}

module.exports = processPayment;