import { drizzle } from 'drizzle-orm/neon-http';
import { neon } from '@neondatabase/serverless';
import { migrate } from 'drizzle-orm/neon-http/migrator';

async function runMigrations() {
  if (!process.env.DATABASE_URL) {
    console.log('DATABASE_URL not found, skipping migrations');
    return;
  }

  console.log('Running database migrations...');
  
  try {
    const sql = neon(process.env.DATABASE_URL);
    const db = drizzle(sql);
    
    await migrate(db, { migrationsFolder: './migrations' });
    console.log('Migrations completed successfully');
  } catch (error) {
    console.error('Migration failed:', error);
    console.log('App will start with memory storage as fallback');
    // Don't exit - let the app start with memory storage
  }
}

runMigrations();