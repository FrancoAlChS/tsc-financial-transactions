import { MongoClient, Db } from "mongodb";

export async function initDatabase(): Promise<Db> {
  const mongoUrl = process.env.MONGO_URL || "mongodb://localhost:27017";
  const dbName = process.env.DB_NAME || "tsc_transactions";

  const client = new MongoClient(mongoUrl);

  try {
    await client.connect();
    console.log("Connected successfully to MongoDB");
    return client.db(dbName);
  } catch (error) {
    console.error("Failed to connect to MongoDB", error);
    throw error;
  }
}
