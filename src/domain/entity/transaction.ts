import { TransactionStatus } from "../enum/transaction-status";

export interface TransactionProps {
  id?: string;
  amount: number;
  userId: string;
  description: string;
  status?: TransactionStatus;
}

export class Transaction {
  public readonly id: string;
  public readonly amount: number;
  public readonly userId: string;
  public readonly description: string;
  private _status: TransactionStatus;

  constructor(props: TransactionProps) {
    this.amount = props.amount;
    this.userId = props.userId;
    this.description = props.description;
    this._status = props.status || TransactionStatus.PENDING;
  }

  get status(): TransactionStatus {
    return this._status;
  }

  public approve(): void {
    if (this._status !== TransactionStatus.PENDING) {
      throw new Error("Only pending transactions can be approved");
    }
    this._status = TransactionStatus.APPROVED;
  }

  public reject(): void {
    if (this._status !== TransactionStatus.PENDING) {
      throw new Error("Only pending transactions can be rejected");
    }
    this._status = TransactionStatus.REJECTED;
  }

  public static create(
    data: Omit<TransactionProps, "status" | "id">,
  ): Transaction {
    return new Transaction({
      ...data,
      status: TransactionStatus.PENDING,
    });
  }
}
