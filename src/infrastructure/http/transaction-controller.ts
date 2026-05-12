import type { Request, Response } from "express";
import { CreateTransactionUseCase } from "../../application/use-case/create-transaction";

export class TransactionController {
  constructor(private createTransactionUseCase: CreateTransactionUseCase) {}

  async create(req: Request, res: Response): Promise<void> {
    try {
      const { amount, description, userId } = req.body;

      if (!amount || !description || !userId) {
        res.status(400).json({ error: "Missing required fields" });
        return;
      }

      const transactionId = await this.createTransactionUseCase.execute({
        amount,
        description,
        userId,
      });

      res.status(201).json({
        id: transactionId,
        status: "PENDING",
        message: "Transaction registered successfully and is being processed.",
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Internal server error" });
    }
  }
}
