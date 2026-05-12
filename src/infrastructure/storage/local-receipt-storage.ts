import * as fs from "fs/promises";
import * as path from "path";
import type { ReceiptStorage } from "../../application/port/receipt-storage";
import { Transaction } from "../../domain/entity/transaction";

export class LocalReceiptStorage implements ReceiptStorage {
  private readonly storagePath = path.join(process.cwd(), "receipts");

  async store(transaction: Transaction): Promise<void> {
    // Asegurarse de que el directorio existe
    await fs.mkdir(this.storagePath, { recursive: true });

    const receipt = {
      transactionId: transaction.id,
      userId: transaction.userId,
      amount: transaction.amount,
      description: transaction.description,
      status: transaction.status,
      timestamp: new Date().toISOString(),
    };

    const filePath = path.join(
      this.storagePath,
      `receipt-${transaction.id}.json`,
    );
    await fs.writeFile(filePath, JSON.stringify(receipt, null, 2));
  }
}
