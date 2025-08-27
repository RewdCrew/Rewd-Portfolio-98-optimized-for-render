import { sql } from 'drizzle-orm';
import { db } from './db';

export async function initializeDatabase() {
  try {
    console.log('Initializing database tables...');
    
    // Create tables if they don't exist
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS reviews (
        id varchar(255) PRIMARY KEY DEFAULT gen_random_uuid(),
        name varchar(255) NOT NULL,
        rating integer NOT NULL,
        comment text NOT NULL,
        approved boolean DEFAULT false,
        created_at timestamp DEFAULT now(),
        updated_at timestamp DEFAULT now()
      )
    `);
    
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS merch_signups (
        id varchar(255) PRIMARY KEY DEFAULT gen_random_uuid(),
        email varchar(255) NOT NULL,
        name varchar(255),
        created_at timestamp DEFAULT now(),
        updated_at timestamp DEFAULT now()
      )
    `);
    
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS sessions (
        sid varchar(255) PRIMARY KEY,
        sess jsonb NOT NULL,
        expire timestamp NOT NULL
      )
    `);
    
    await db.execute(sql`
      CREATE INDEX IF NOT EXISTS IDX_session_expire ON sessions(expire)
    `);
    
    console.log('Database tables initialized successfully');
    return true;
  } catch (error) {
    console.log('Database initialization failed, using memory storage:', error instanceof Error ? error.message : 'Unknown error');
    return false;
  }
}