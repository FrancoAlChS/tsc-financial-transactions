import { Transaction } from "../../domain/entity/transaction";

export interface ReceiptStorage {
  store(transaction: Transaction): Promise<void>;
}
