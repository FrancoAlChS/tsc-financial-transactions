import { Transaction } from "../entity/transaction";

export interface TransactionRepository {
  save(transaction: Transaction): Promise<string>;
  update(transaction: Transaction): Promise<void>;
  findById(id: string): Promise<Transaction | null>;
}
