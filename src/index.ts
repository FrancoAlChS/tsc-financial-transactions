import express from "express";
import { CreateTransactionUseCase } from "./application/use-case/create-transaction";
import { ProcessTransactionUseCase } from "./application/use-case/process-transaction";
import { initDatabase } from "./infrastructure/db-config";
import { TransactionController } from "./infrastructure/http/transaction-controller";
import { MongoTransactionRepository } from "./infrastructure/repository/mongo-transaction-repository";
import { LocalReceiptStorage } from "./infrastructure/storage/local-receipt-storage";

async function bootstrap() {
  const app = express();
  app.use(express.json());

  // 1. Inicializar Infraestructura
  const db = await initDatabase();
  const transactionRepository = new MongoTransactionRepository(db);
  const receiptStorage = new LocalReceiptStorage();

  // 2. Inicializar Casos de Uso
  const processTransactionUseCase = new ProcessTransactionUseCase(
    transactionRepository,
    receiptStorage,
  );

  const createTransactionUseCase = new CreateTransactionUseCase(
    transactionRepository,
    (transaction) => processTransactionUseCase.execute(transaction),
  );

  // 3. Inicializar Adaptador HTTP (Controlador)
  const transactionController = new TransactionController(
    createTransactionUseCase,
  );

  // 4. Definir Rutas
  app.post("/transactions", (req, res) =>
    transactionController.create(req, res),
  );

  // Health check o ruta base
  app.get("/", (req, res) => {
    res.send("Financial Transactions Microservice is running!");
  });

  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

bootstrap().catch((err) => {
  console.error("Failed to start server:", err);
});
