import { Transaction } from "../domain/entity/transaction";
import { TransactionStatus } from "../domain/enum/transaction-status";

jest.mock("uuid", () => ({
  v4: () => "mocked-uuid",
}));

describe("Transaction Entity", () => {
  const transactionData = {
    amount: 8000,
    userId: "user-123",
    description: "Test transaction",
  };

  it("should create a transaction with pending status by default", () => {
    const transaction = Transaction.create(transactionData);

    expect(transaction.status).toBe(TransactionStatus.PENDING);
    expect(transaction.id).toBeDefined();
  });

  it("should allow approving a pending transaction", () => {
    const transaction = Transaction.create(transactionData);
    transaction.approve();
    expect(transaction.status).toBe(TransactionStatus.APPROVED);
  });

  it("should allow rejecting a pending transaction", () => {
    const transaction = Transaction.create(transactionData);
    transaction.reject();
    expect(transaction.status).toBe(TransactionStatus.REJECTED);
  });

  it("should throw an error when approving a non-pending transaction", () => {
    const transaction = Transaction.create(transactionData);
    transaction.approve();
    expect(() => transaction.approve()).toThrow(
      "Only pending transactions can be approved",
    );
  });

  it("should throw an error when rejecting a non-pending transaction", () => {
    const transaction = Transaction.create(transactionData);
    transaction.reject();
    expect(() => transaction.reject()).toThrow(
      "Only pending transactions can be rejected",
    );
  });
});
