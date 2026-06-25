import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import * as schema from './schemas';

const DATABASE_URL = process.env.DATABASE_URL;

// Only create the database connection if DATABASE_URL is configured
export const db = DATABASE_URL
  ? drizzle(neon(DATABASE_URL), { schema })
  : null;

export type Database = NonNullable<typeof db>;

export function isDatabaseConfigured(): boolean {
  return db !== null;
}
