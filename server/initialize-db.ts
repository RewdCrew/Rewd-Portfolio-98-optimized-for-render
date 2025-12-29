import { sql } from 'drizzle-orm';
import { neon, neonConfig } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import { drizzle as drizzleNode } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';

export async function initializeDatabase() {
  if (!process.env.DATABASE_URL) {
    console.log('DATABASE_URL not found, using memory storage');
    return false;
  }

  // Store pool reference for cleanup
  let pool: Pool | null = null;

  try {
    console.log('Initializing database tables...');
    console.log('Using short-lived connection for initialization...');
    console.log('NODE_ENV:', process.env.NODE_ENV);
    
    // Log DATABASE_URL format (without exposing password)
    const url = process.env.DATABASE_URL;
    const maskedUrl = url.replace(/(:)[^:@]+(@)/, '$1****$2');
    console.log('Database URL format:', maskedUrl);
    
    // Detect database type and use appropriate client
    const databaseUrl = process.env.DATABASE_URL;
    const isRenderPostgres = databaseUrl.includes('render.com') || databaseUrl.includes('frankfurt-postgres');
    
    let db;
    if (isRenderPostgres) {
      // Use node-postgres for Render PostgreSQL with minimal settings
      console.log('Creating node-postgres client for Render PostgreSQL...');
      pool = new Pool({
        connectionString: databaseUrl,
        ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
        max: 1, // Minimal connection for initialization
        idleTimeoutMillis: 5000, // Close quickly after use
        connectionTimeoutMillis: 10000,
        allowExitOnIdle: true, // Allow pool to close when idle
      });
      
      pool.on('error', (err) => {
        console.error('Database pool error during initialization:', err);
      });
      
      db = drizzleNode(pool);
    } else {
      // Use Neon client with stateless HTTP connection
      console.log('Creating Neon client with stateless HTTP connection...');
      // Disable connection caching for stateless operation
      neonConfig.fetchConnectionCache = false;
      const sql_client = neon(databaseUrl, {
        fetchOptions: {
          cache: 'no-store',
        },
      });
      db = drizzle(sql_client);
    }
    
    // Test connection first
    console.log('Testing database connection...');
    const testResult = await db.execute(sql`SELECT 1 as test`);
    console.log('Database connection successful');
    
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

    // Create bookings table
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS bookings (
        id varchar(255) PRIMARY KEY DEFAULT gen_random_uuid(),
        name text NOT NULL,
        email text NOT NULL,
        phone text,
        event_type text NOT NULL,
        event_date timestamp NOT NULL,
        duration integer NOT NULL,
        location text NOT NULL,
        description text,
        budget decimal(10,2),
        status text NOT NULL DEFAULT 'pending',
        is_read boolean DEFAULT false NOT NULL,
        created_at timestamp DEFAULT now() NOT NULL
      )
    `);
    console.log('Bookings table created/verified');
    
    // Add is_read column if it doesn't exist (for existing databases)
    await db.execute(sql`
      DO $$ 
      BEGIN
        IF NOT EXISTS (
          SELECT 1 FROM information_schema.columns 
          WHERE table_name='bookings' AND column_name='is_read'
        ) THEN
          ALTER TABLE bookings ADD COLUMN is_read boolean DEFAULT false NOT NULL;
        END IF;
      END $$;
    `);
    console.log('Bookings is_read column verified');

    // Create videos table
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS videos (
        id varchar(255) PRIMARY KEY DEFAULT gen_random_uuid(),
        title text NOT NULL,
        description text,
        youtube_id text NOT NULL,
        category text NOT NULL,
        thumbnail_url text,
        duration text,
        featured boolean DEFAULT false NOT NULL,
        sort_order integer DEFAULT 0 NOT NULL,
        created_at timestamp DEFAULT now() NOT NULL
      )
    `);
    console.log('Videos table created/verified');

    // Create competitions table
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS competitions (
        id varchar(255) PRIMARY KEY DEFAULT gen_random_uuid(),
        title text NOT NULL,
        location text NOT NULL,
        date timestamp NOT NULL,
        result text NOT NULL,
        description text,
        video_url text,
        image_url text,
        category text NOT NULL,
        sort_order integer DEFAULT 0 NOT NULL,
        featured boolean DEFAULT false NOT NULL
      )
    `);
    console.log('Competitions table created/verified');
    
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

    // Create users table FIRST (before tables that reference it)
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS users (
        id varchar(255) PRIMARY KEY DEFAULT gen_random_uuid(),
        username text NOT NULL UNIQUE,
        password text NOT NULL,
        is_admin boolean DEFAULT false NOT NULL
      )
    `);
    console.log('Users table created/verified');

    // Create visits table for analytics
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS visits (
        id varchar(255) PRIMARY KEY DEFAULT gen_random_uuid(),
        ip_address text,
        country text,
        country_code text,
        city text,
        user_agent text,
        path text NOT NULL,
        created_at timestamp DEFAULT now() NOT NULL
      )
    `);
    console.log('Visits table created/verified');

    // Create cart_events table for shopping cart analytics
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS cart_events (
        id varchar(255) PRIMARY KEY DEFAULT gen_random_uuid(),
        product_id varchar(255) NOT NULL,
        session_id text NOT NULL,
        action text NOT NULL,
        quantity integer DEFAULT 1 NOT NULL,
        created_at timestamp DEFAULT now() NOT NULL
      )
    `);
    console.log('Cart events table created/verified');

    // Create daily_quests table for personal task tracker
    // Note: user_id is initially nullable, constraints added by migration below
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS daily_quests (
        id varchar(255) PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id varchar(255),
        parent_template_id varchar(255),
        title text NOT NULL,
        notes text,
        status text DEFAULT 'pending' NOT NULL,
        target_amount integer,
        current_progress integer DEFAULT 0,
        completed_at timestamp,
        recurrence_type text DEFAULT 'none',
        recurrence_day integer,
        timezone_offset integer DEFAULT 0,
        next_occurrence timestamp with time zone,
        is_template boolean DEFAULT false,
        created_at timestamp DEFAULT now() NOT NULL,
        updated_at timestamp DEFAULT now() NOT NULL
      )
    `);
    console.log('Daily quests table created/verified');
    
    // Add/fix user_id column for existing databases
    await db.execute(sql`
      DO $$ 
      DECLARE
        default_user_id varchar(255);
        column_exists boolean;
        is_nullable boolean;
        null_count integer;
      BEGIN
        -- Check if column exists
        SELECT EXISTS (
          SELECT 1 FROM information_schema.columns 
          WHERE table_name='daily_quests' AND column_name='user_id'
        ) INTO column_exists;
        
        -- Get the first user (prefer admin, but any user will do)
        SELECT id INTO default_user_id FROM users WHERE is_admin = true LIMIT 1;
        IF default_user_id IS NULL THEN
          SELECT id INTO default_user_id FROM users LIMIT 1;
        END IF;
        
        IF NOT column_exists THEN
          -- Column doesn't exist - add it
          ALTER TABLE daily_quests ADD COLUMN user_id varchar(255);
        END IF;
        
        -- Fix any NULL values if we have a user to assign them to
        IF default_user_id IS NOT NULL THEN
          UPDATE daily_quests SET user_id = default_user_id WHERE user_id IS NULL;
        ELSE
          -- No users exist - delete orphaned quests
          DELETE FROM daily_quests WHERE user_id IS NULL;
        END IF;
        
        -- Check if there are still any NULL values
        SELECT COUNT(*) INTO null_count FROM daily_quests WHERE user_id IS NULL;
        
        -- Only add constraints if no NULL values remain
        IF null_count = 0 THEN
          -- Check if column is nullable
          SELECT (c.is_nullable = 'YES') INTO is_nullable
          FROM information_schema.columns c
          WHERE c.table_name='daily_quests' AND c.column_name='user_id';
          
          -- Make it NOT NULL if it's currently nullable
          IF is_nullable THEN
            ALTER TABLE daily_quests ALTER COLUMN user_id SET NOT NULL;
          END IF;
          
          -- Add foreign key constraint if it doesn't exist
          IF NOT EXISTS (
            SELECT 1 FROM information_schema.table_constraints 
            WHERE constraint_name = 'fk_daily_quests_user'
          ) THEN
            ALTER TABLE daily_quests ADD CONSTRAINT fk_daily_quests_user 
              FOREIGN KEY (user_id) REFERENCES users(id);
          END IF;
        END IF;
      END $$;
    `);
    console.log('Daily quests user_id column verified');
    
    // Add recurrence columns to daily_quests (for existing databases)
    await db.execute(sql`
      DO $$ 
      BEGIN
        IF NOT EXISTS (
          SELECT 1 FROM information_schema.columns 
          WHERE table_name='daily_quests' AND column_name='recurrence_type'
        ) THEN
          ALTER TABLE daily_quests ADD COLUMN recurrence_type text DEFAULT 'none';
        END IF;
        
        IF NOT EXISTS (
          SELECT 1 FROM information_schema.columns 
          WHERE table_name='daily_quests' AND column_name='recurrence_day'
        ) THEN
          ALTER TABLE daily_quests ADD COLUMN recurrence_day integer;
        END IF;
        
        IF NOT EXISTS (
          SELECT 1 FROM information_schema.columns 
          WHERE table_name='daily_quests' AND column_name='next_occurrence'
        ) THEN
          ALTER TABLE daily_quests ADD COLUMN next_occurrence timestamp;
        END IF;
        
        IF NOT EXISTS (
          SELECT 1 FROM information_schema.columns 
          WHERE table_name='daily_quests' AND column_name='is_template'
        ) THEN
          ALTER TABLE daily_quests ADD COLUMN is_template boolean DEFAULT false;
        END IF;
        
        IF NOT EXISTS (
          SELECT 1 FROM information_schema.columns 
          WHERE table_name='daily_quests' AND column_name='timezone_offset'
        ) THEN
          ALTER TABLE daily_quests ADD COLUMN timezone_offset integer DEFAULT 0;
        END IF;
        
        IF NOT EXISTS (
          SELECT 1 FROM information_schema.columns 
          WHERE table_name='daily_quests' AND column_name='parent_template_id'
        ) THEN
          ALTER TABLE daily_quests ADD COLUMN parent_template_id varchar(255);
        END IF;
      END $$;
    `);
    console.log('Daily quests recurrence columns verified');

    // Create push_subscriptions table for web push notifications
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS push_subscriptions (
        id varchar(255) PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id varchar(255) REFERENCES users(id),
        endpoint text NOT NULL UNIQUE,
        p256dh text NOT NULL,
        auth text NOT NULL,
        user_agent text,
        notification_time text DEFAULT '09:00',
        timezone_offset integer DEFAULT 0,
        enabled boolean DEFAULT true NOT NULL,
        created_at timestamp DEFAULT now() NOT NULL
      )
    `);
    console.log('Push subscriptions table created/verified');
    
    // Add timezone_offset column if it doesn't exist (for existing databases)
    await db.execute(sql`
      DO $$ 
      BEGIN
        IF NOT EXISTS (
          SELECT 1 FROM information_schema.columns 
          WHERE table_name='push_subscriptions' AND column_name='timezone_offset'
        ) THEN
          ALTER TABLE push_subscriptions ADD COLUMN timezone_offset integer DEFAULT 0;
        END IF;
      END $$;
    `);
    console.log('Push subscriptions timezone_offset column verified');
    
    // Add user_id column if it doesn't exist (for existing databases)
    await db.execute(sql`
      DO $$ 
      BEGIN
        IF NOT EXISTS (
          SELECT 1 FROM information_schema.columns 
          WHERE table_name='push_subscriptions' AND column_name='user_id'
        ) THEN
          -- First, delete existing subscriptions without user_id (orphaned subscriptions)
          DELETE FROM push_subscriptions;
          
          -- Then add the column with NOT NULL constraint
          ALTER TABLE push_subscriptions ADD COLUMN user_id varchar(255) NOT NULL REFERENCES users(id);
        END IF;
      END $$;
    `);
    console.log('Push subscriptions user_id column verified');

    // Create admin_chat_messages table for team communication
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS admin_chat_messages (
        id varchar(255) PRIMARY KEY DEFAULT gen_random_uuid(),
        sender_id varchar(255) NOT NULL REFERENCES users(id),
        sender_username text NOT NULL,
        message text NOT NULL,
        created_at timestamp DEFAULT now() NOT NULL
      )
    `);
    console.log('Admin chat messages table created/verified');

    // Sample data removed - using real video data only
    console.log('Video table ready for real data');
    
    console.log('Database tables initialized successfully');
    
    // Close pool connection if using node-postgres (Render)
    // Neon HTTP connections are stateless and don't need cleanup
    if (pool) {
      console.log('Closing initialization pool connection...');
      await pool.end();
      console.log('Initialization pool closed');
    }
    
    return true;
  } catch (error) {
    console.error('Database initialization failed - Full error details:');
    console.error('Error type:', typeof error);
    console.error('Error constructor:', error?.constructor?.name);
    console.error('Error message:', error instanceof Error ? error.message : String(error));
    console.error('Error stack:', error instanceof Error ? error.stack : 'No stack trace');
    console.error('Full error object:', JSON.stringify(error, null, 2));
    console.log('Falling back to memory storage');
    
    // Clean up pool on error
    if (pool) {
      try {
        await pool.end();
      } catch (cleanupError) {
        console.error('Failed to close pool after error:', cleanupError);
      }
    }
    
    return false;
  }
}