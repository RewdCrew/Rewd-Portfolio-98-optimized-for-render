import { neon, neonConfig } from '@neondatabase/serverless';
import { drizzle, NeonHttpDatabase } from 'drizzle-orm/neon-http';
import * as schema from "@shared/schema";

// Use HTTP-based connection for better production compatibility
if (!process.env.DATABASE_URL) {
  throw new Error(
    "DATABASE_URL must be set. Did you forget to provision a database?",
  );
}

// Note: With Neon's HTTP driver, each query is an independent HTTP request.
// There are no persistent TCP connections. The driver is inherently stateless.
// The `fetchConnectionCache` option is deprecated (now always true).

// Factory function to create a fresh database client
// With Neon HTTP, this creates a configuration object for making HTTP requests
// Each query made through this client is an independent HTTP call
export function createDb(): NeonHttpDatabase<typeof schema> {
  const sql = neon(process.env.DATABASE_URL!, {
    fetchOptions: {
      cache: 'no-store', // Prevent fetch caching
    },
  });
  return drizzle(sql, { schema });
}

// Legacy export for backwards compatibility with push-notifications.ts
// Note: With Neon HTTP driver, this is just configuration - each query
// is still an independent stateless HTTP request
const sql = neon(process.env.DATABASE_URL, {
  fetchOptions: {
    cache: 'no-store',
  },
});

export const db = drizzle(sql, { schema });
