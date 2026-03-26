import { schema } from "../db/schema";
import { Pool } from "pg";
import { ZenStackClient } from "@zenstackhq/orm";
import { PostgresDialect } from "@zenstackhq/orm/dialects/postgres";

export type DbClient = InstanceType<typeof ZenStackClient>;

const globalForDb = globalThis as unknown as { db: DbClient };

export const db =
  globalForDb.db ??
  new ZenStackClient(schema, {
    dialect: new PostgresDialect({
      pool: new Pool({
        connectionString: process.env.DATABASE_URL,
      }),
    }),
  });

if (process.env.NODE_ENV !== "production") globalForDb.db = db;

export default db;
