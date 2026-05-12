import { Collection, Db } from "mongodb";
import { v4 as uuidv4 } from "uuid";
import { Transaction } from "../../domain/entity/transaction";
import { TransactionStatus } from "../../domain/enum/transaction-status";
import type { TransactionRepository } from "../../domain/repository/transaction-repository";

export class MongoTransactionRepository implements TransactionRepository {
  private collection: Collection;

  constructor(db: Db) {
    this.collection = db.collection("transactions");
  }

  async save(transaction: Transaction): Promise<string> {
    const id = uuidv4();
    await this.collection.insertOne({
      _id: id as any, // Using transaction id as MongoDB _id
      userId: transaction.userId,
      amount: transaction.amount,
      description: transaction.description,
      status: transaction.status,
    });

    return id;
  }

  async update(transaction: Transaction): Promise<void> {
    await this.collection.updateOne(
      { _id: transaction.id as any },
      { $set: { status: transaction.status } },
    );
  }

  async findById(id: string): Promise<Transaction | null> {
    const doc = await this.collection.findOne({ _id: id as any });
    if (!doc) return null;

    return new Transaction({
      id: doc._id.toString(),
      userId: doc.userId,
      amount: doc.amount,
      description: doc.description,
      status: doc.status as TransactionStatus,
    });
  }
}
