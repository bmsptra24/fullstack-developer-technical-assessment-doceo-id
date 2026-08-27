import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { env } from "../config/env.ts";
import * as schema from "./schema.ts";

export const queryClient = postgres(env.DATABASE_URL, { ssl: "require" });

export const db = drizzle(queryClient, { schema });

export async function closeDb() {
  await queryClient.end({ timeout: 5 });
}
