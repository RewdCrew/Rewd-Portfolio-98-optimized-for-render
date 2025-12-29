import { neon, neonConfig } from '@neondatabase/serverless';
import { drizzle, NeonHttpDatabase } from 'drizzle-orm/neon-http';
import * as schema from "@shared/schema";

// Use HTTP-based connection for better production compatibility
if (!process.env.DATABASE_URL) {
  throw new Error(
    "DATABASE_URL must be set. Did you forget to provision a database?",
  );
}

// Configure for minimal compute usage - fully stateless HTTP connections
neonConfig.fetchConnectionCache = false; // Disable connection caching

// Factory function to create a fresh database client per request
// This ensures connections are not kept open between requests
export function createDb(): NeonHttpDatabase<typeof schema> {
  const sql = neon(process.env.DATABASE_URL!, {
    fetchOptions: {
      cache: 'no-store',
    },
  });
  return drizzle(sql, { schema });
}

// For backwards compatibility - creates a new connection for each use
// Note: Each query using this will create a fresh HTTP request (stateless)
const sql = neon(process.env.DATABASE_URL, {
  fetchOptions: {
    cache: 'no-store',
  },
});

export const db = drizzle(sql, { schema });
