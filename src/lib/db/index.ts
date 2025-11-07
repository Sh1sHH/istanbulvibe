import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';

let db: ReturnType<typeof drizzle> | null = null;

// Lazy initialization of database connection
export function getDb() {
  if (!db) {
    const connectionString = process.env.DATABASE_URL;

    if (!connectionString || connectionString === 'your_supabase_database_url') {
      throw new Error('DATABASE_URL environment variable is not set or contains placeholder value');
    }

    // Create postgres client
    const client = postgres(connectionString, {
      prepare: false,
    });

    // Create drizzle instance
    db = drizzle(client, { schema });
  }

  return db;
}

// Export schema for use in other files
export * from './schema';