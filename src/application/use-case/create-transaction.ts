import type { TransactionProps } from "../../domain/entity/transaction";
import { Transaction } from "../../domain/entity/transaction";
import type { TransactionRepository } from "../../domain/repository/transaction-repository";

export class CreateTransactionUseCase {
  constructor(
    private readonly transactionRepository: TransactionRepository,
    private readonly onTransactionCreated: (transaction: Transaction) => void,
  ) {}

  async execute(
    data: Omit<TransactionProps, "id" | "status">,
  ): Promise<string> {
    const transaction = Transaction.create(data);
    const id = await this.transactionRepository.save(transaction);

    // Disparar proceso asíncrono sin esperar a que termine
    setImmediate(() => this.onTransactionCreated(transaction));

    return id;
  }
}
