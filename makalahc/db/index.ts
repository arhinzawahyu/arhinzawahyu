import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

// ponytail: placeholder keeps `next build` importable without a real DATABASE_URL.
// Missing env fails loudly on the first query instead of at module load.
export const db = drizzle(
  neon(process.env.DATABASE_URL ?? "postgresql://scaffold:scaffold@localhost:5432/scaffold"),
  { schema },
);
