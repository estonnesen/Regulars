import { schema } from "../db/schema";
import { Pool } from "@neondatabase/serverless";
import { ZenStackClient } from "@zenstackhq/orm";
import { PostgresDialect } from "@zenstackhq/orm/dialects/postgres";

function createDbClient() {
  return new ZenStackClient(schema, {
    dialect: new PostgresDialect({
      pool: new Pool({
        connectionString: process.env.DATABASE_URL,
      }),
    }),
  });
}

export type DbClient = ReturnType<typeof createDbClient>;

const globalForDb = globalThis as unknown as { db: DbClient };

export const db = globalForDb.db ?? createDbClient();

if (process.env.NODE_ENV !== "production") globalForDb.db = db;

export default db;
