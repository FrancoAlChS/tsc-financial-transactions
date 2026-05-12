import { Transaction } from "../../domain/entity/transaction";
import type { TransactionRepository } from "../../domain/repository/transaction-repository";
import type { ReceiptStorage } from "../port/receipt-storage";

export class ProcessTransactionUseCase {
  constructor(
    private readonly transactionRepository: TransactionRepository,
    private readonly receiptStorage: ReceiptStorage,
  ) {}

  async execute(transaction: Transaction): Promise<void> {
    console.log(`[Processor] Processing transaction ${transaction.id}...`);

    // Simular análisis de fraude de 2 segundos
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Si el monto es > 5000 se rechaza (simulación)
    if (transaction.amount > 5000) {
      transaction.reject();
      console.log(
        `[Processor] Transaction ${transaction.id} REJECTED (Amount > 5000).`,
      );
    } else {
      transaction.approve();
      console.log(`[Processor] Transaction ${transaction.id} APPROVED.`);

      // Si es aprobada, almacenar recibo
      await this.receiptStorage.store(transaction);
      console.log(
        `[Processor] Receipt stored for transaction ${transaction.id}.`,
      );
    }

    await this.transactionRepository.update(transaction);
  }
}
