import { drizzle } from "drizzle-orm/neon-serverless";
import { schema } from "./schema";

export const db = drizzle(process.env.DATABASE_URL!, { schema });
