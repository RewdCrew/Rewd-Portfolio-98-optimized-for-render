import { sql } from 'drizzle-orm';
import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';

export async function initializeDatabase() {
  if (!process.env.DATABASE_URL) {
    console.log('DATABASE_URL not found, using memory storage');
    return false;
  }

  try {
    console.log('Initializing database tables...');
    console.log('Using HTTP-based connection for production...');
    console.log('NODE_ENV:', process.env.NODE_ENV);
    
    // Log DATABASE_URL format (without exposing password)
    const url = process.env.DATABASE_URL;
    const maskedUrl = url.replace(/(:)[^:@]+(@)/, '$1****$2');
    console.log('Database URL format:', maskedUrl);
    console.log('URL starts with postgresql:', url.startsWith('postgresql://'));
    console.log('URL contains frankfurt:', url.includes('frankfurt'));
    
    // Use HTTP-based connection which is more reliable in serverless environments
    console.log('Creating Neon client...');
    const sql_client = neon(process.env.DATABASE_URL, {
      fetchOptions: {
        cache: 'no-store',
        timeout: 30000, // 30 second timeout
      },
    });
    
    console.log('Creating Drizzle instance...');
    const db = drizzle(sql_client);
    
    // Test connection first with timeout
    console.log('Testing database connection...');
    const testResult = await db.execute(sql`SELECT 1 as test`);
    console.log('Database connection successful, test result:', testResult);
    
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
    console.log('Reviews table created/verified');
    
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS merch_signups (
        id varchar(255) PRIMARY KEY DEFAULT gen_random_uuid(),
        email varchar(255) NOT NULL,
        name varchar(255),
        created_at timestamp DEFAULT now(),
        updated_at timestamp DEFAULT now()
      )
    `);
    console.log('Merch signups table created/verified');

    // Create products table
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS products (
        id varchar(255) PRIMARY KEY DEFAULT gen_random_uuid(),
        name text NOT NULL,
        description text NOT NULL,
        price decimal(10,2) NOT NULL,
        currency text NOT NULL DEFAULT 'SEK',
        image_url text,
        available boolean DEFAULT true NOT NULL,
        sort_order integer DEFAULT 0 NOT NULL,
        created_at timestamp DEFAULT now() NOT NULL,
        updated_at timestamp DEFAULT now() NOT NULL
      )
    `);
    console.log('Products table created/verified');
    
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS sessions (
        sid varchar(255) PRIMARY KEY,
        sess jsonb NOT NULL,
        expire timestamp NOT NULL
      )
    `);
    console.log('Sessions table created/verified');
    
    await db.execute(sql`
      CREATE INDEX IF NOT EXISTS IDX_session_expire ON sessions(expire)
    `);
    console.log('Session index created/verified');
    
    console.log('Database tables initialized successfully');
    return true;
  } catch (error) {
    console.error('Database initialization failed - Full error details:');
    console.error('Error type:', typeof error);
    console.error('Error constructor:', error?.constructor?.name);
    console.error('Error message:', error instanceof Error ? error.message : String(error));
    console.error('Error stack:', error instanceof Error ? error.stack : 'No stack trace');
    console.error('Full error object:', JSON.stringify(error, null, 2));
    console.log('Falling back to memory storage');
    return false;
  }
}