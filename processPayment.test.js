const processPayment = require("./processPayment");

describe("processPayment", () => {
  test("Should process payment successfully", async () => {
    const mockCharge = jest.fn();

    mockCharge.mockResolvedValue({
      success: true,
      transactionId: "456",
    });

    const paymentGateway = {
      charge: mockCharge,
    };

    const result = await processPayment(1000, paymentGateway);

    expect(result).toEqual({
      transactionId: "456",
      status: "completed",
    });
    expect(mockCharge).toHaveBeenCalledTimes(1);
    expect(mockCharge).toHaveBeenCalledWith(1000);
  });

  test("Should return error message when passing zero or negative amount", async () => {
    const mockCharge = jest.fn();

    mockCharge.mockResolvedValue({
      success: false,
    });

    const paymentGateway = {
      charge: mockCharge,
    };

    await expect(processPayment(0, paymentGateway)).rejects.toThrow(
      "Invalid payment amount",
    );
    expect(mockCharge).not.toHaveBeenCalled();
  });

  test("Should return error message when payment failed", async () => {
    const mockCharge = jest.fn();

    mockCharge.mockResolvedValue(false);

    const paymentGateway = {
      charge: mockCharge,
    };

    await expect(processPayment(100, paymentGateway)).rejects.toThrow(
      "Payment failed",
    );
  });

  test("Should return error message when payment gateway is invalid", async () => {
    const mockCharge = jest.fn();

    mockCharge.mockRejectedValue(new Error("Payment gateway unavailable"));

    const paymentGateway = {
      charge: mockCharge,
    };

    await expect(processPayment(100, paymentGateway)).rejects.toThrow(
      "Payment gateway unavailable",
    );
  });

  test("Should retry the payment process once it failed", async () => {
    const mockCharge = jest.fn();

    mockCharge
    .mockRejectedValueOnce(
      new Error("Payment gateway unavailable")
    )
    .mockResolvedValueOnce({
      success: true,
      transactionId: "456",
    });

    const paymentGateway = {
      charge: mockCharge,
    };

    const result = await processPayment(1000, paymentGateway);

    expect(result).toEqual({
      transactionId: "456",
      status: "completed",
    });

    expect(mockCharge).toHaveBeenCalledTimes(2);
    expect(mockCharge).toHaveBeenNthCalledWith(1, 1000);
    expect(mockCharge).toHaveBeenNthCalledWith(2, 1000);

  });
});
