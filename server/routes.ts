import type { Express } from "express";
import { createServer, type Server } from "http";
import session from "express-session";
import connectPgSimple from "connect-pg-simple";
import { Pool } from "pg";
import rateLimit from "express-rate-limit";
import { nanoid } from "nanoid";
import { storage, useDbStorage } from "./storage";
import { insertReviewSchema, insertMerchSignupSchema, insertProductSchema, insertBookingSchema, insertCompetitionSchema, insertVideoSchema, insertVisitSchema, insertCartEventSchema, insertDailyQuestSchema, updateDailyQuestSchema, insertPushSubscriptionSchema, insertUserSchema, insertOnlineLessonBookingSchema, promoCodes, onlineLessonBookings } from "@shared/schema";
import { db } from "./db";
import { eq, and, gt, or, isNull } from "drizzle-orm";
import { initializeDatabase } from "./initialize-db";
import { ObjectStorageService } from "./objectStorage";
import { sendTestNotification, sendDailyQuestReminder, sendBookingNotification } from "./push-notifications";
import bcrypt from "bcrypt";
import type { User } from "@shared/schema";

// Helper to detect Neon database compute limit errors
function isNeonComputeError(error: any): boolean {
  const errorMessage = error?.message?.toLowerCase() || '';
  const errorCode = error?.code || '';
  
  return (
    errorMessage.includes('compute time') ||
    errorMessage.includes('connection limit') ||
    errorMessage.includes('too many connections') ||
    errorMessage.includes('connection refused') ||
    errorMessage.includes('connection terminated') ||
    errorMessage.includes('endpoint is disabled') ||
    errorMessage.includes('project is suspended') ||
    errorMessage.includes('quota exceeded') ||
    errorCode === '53300' || // too_many_connections
    errorCode === '57P01' || // admin_shutdown
    errorCode === '57P02' || // crash_shutdown
    errorCode === '57P03'    // cannot_connect_now
  );
}

function getNeonErrorMessage(): string {
  return 'Database temporarily unavailable. The server may have run out of compute resources. Please try again in a few minutes or contact the site administrator.';
}

// Extend express-session types to include user in session
declare module "express-session" {
  interface SessionData {
    user: User;
  }
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Trust first proxy (required for rate limiting behind load balancers/CDN)
  app.set('trust proxy', 1);

  // Set up PostgreSQL session store with minimal connection settings
  // to reduce Neon compute usage
  const PgStore = connectPgSimple(session);
  const sessionPool = process.env.DATABASE_URL
    ? new Pool({
        connectionString: process.env.DATABASE_URL,
        ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
        max: 1, // Minimize connections - only 1 in pool
        idleTimeoutMillis: 10000, // Close idle connections after 10 seconds
        connectionTimeoutMillis: 5000, // 5 second connection timeout
        allowExitOnIdle: true, // Allow pool to close when idle
      })
    : undefined;
  
  const sessionStore = sessionPool
    ? new PgStore({
        pool: sessionPool,
        tableName: 'sessions',
        createTableIfMissing: false, // We already create it in initializeDatabase
        pruneSessionInterval: 60 * 15, // Prune expired sessions every 15 min (default is 15 min)
      })
    : undefined; // Fallback to MemoryStore only if no DATABASE_URL

  // Set up session middleware
  app.use(session({
    store: sessionStore,
    secret: process.env.SESSION_SECRET || 'rewd-beatbox-secret-key-change-in-production',
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: process.env.NODE_ENV === 'production',
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000 // 24 hours
    }
  }));

  // Rate limiting for login endpoint to prevent brute force attacks
  const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 5, // Limit each IP to 5 login requests per windowMs
    message: 'Too many login attempts from this IP, please try again after 15 minutes',
    standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
    legacyHeaders: false, // Disable the `X-RateLimit-*` headers
    skipSuccessfulRequests: false, // Count successful requests
  });

  // Initialize database tables on startup
  console.log('=== Starting database initialization ===');
  const dbConnected = await initializeDatabase();
  
  if (dbConnected) {
    console.log('✅ Database connected - using PostgreSQL storage');
    useDbStorage();
    
    // Auto-create admin user "Rewd" if no users exist, or reset password on startup
    try {
      const users = await storage.getAllUsers();
      
      // Generate a fresh random password on every startup (use env var if provided)
      const newPassword = process.env.INITIAL_ADMIN_PASSWORD || nanoid(16);
      const hashedPassword = await bcrypt.hash(newPassword, 10);
      
      if (users.length === 0) {
        // Create new Rewd user
        await storage.createUser({
          username: 'Rewd',
          password: hashedPassword,
        });
        
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('🔐 ADMIN USER CREATED - SAVE THESE CREDENTIALS NOW!');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('👤 Username: Rewd');
        console.log(`🔑 Password: ${newPassword}`);
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('⚠️  IMPORTANT: Save this password! It will change on next restart.');
        console.log('⚠️  Set INITIAL_ADMIN_PASSWORD env var to keep password stable.');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
      } else {
        console.log(`ℹ️ Found ${users.length} existing user(s)`);
        
        // Get or create Rewd user and reset password
        let rewdUser = await storage.getUserByUsername('Rewd');
        
        if (!rewdUser) {
          // Create Rewd user if doesn't exist
          rewdUser = await storage.createUser({
            username: 'Rewd',
            password: hashedPassword,
          });
          console.log('✅ Created Rewd admin user');
        } else {
          // Update existing Rewd user's password
          await storage.updateUserPassword(rewdUser.id, hashedPassword);
          console.log('🔄 Updated Rewd password');
        }
        
        // Ensure admin privileges
        if (!rewdUser.isAdmin) {
          await storage.updateUserAdmin(rewdUser.id, true);
          console.log('✅ Granted admin privileges to Rewd');
        }
        
        // Always log the current password
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('🔐 REWD ADMIN LOGIN CREDENTIALS (Fresh on every restart)');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('👤 Username: Rewd');
        console.log(`🔑 Password: ${newPassword}`);
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('💡 TIP: Set INITIAL_ADMIN_PASSWORD env var to use a fixed password');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
      }
    } catch (error) {
      console.error('Failed to initialize admin user:', error);
    }
    
    // Log quest count on startup for debugging production data loss
    try {
      const allQuests = await storage.getDailyQuests();
      const pendingQuests = allQuests.filter(q => q.status === 'pending');
      const completedQuests = allQuests.filter(q => q.status === 'completed');
      console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
      console.log('📊 STARTUP QUEST COUNT');
      console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
      console.log(`Total Quests: ${allQuests.length}`);
      console.log(`  - Pending: ${pendingQuests.length}`);
      console.log(`  - Completed: ${completedQuests.length}`);
      if (allQuests.length > 0) {
        console.log('Quest IDs:', allQuests.map(q => `${q.id.substring(0, 8)}...`).join(', '));
      }
      console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    } catch (error) {
      console.error('❌ Failed to log quest count on startup:', error);
    }
  } else {
    console.log('⚠️ Database failed - using memory storage fallback');
  }

  // SEO: Dynamic sitemap.xml
  app.get("/sitemap.xml", async (req, res) => {
    try {
      const baseUrl = "https://www.rewd.se";
      const today = new Date().toISOString().split('T')[0];
      
      // Get dynamic content for sitemap
      const products = await storage.getProducts();
      const videos = await storage.getVideos();
      const competitions = await storage.getCompetitions();
      
      let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${baseUrl}/#about</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${baseUrl}/#performances</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${baseUrl}/#portfolio</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${baseUrl}/#reviews</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>${baseUrl}/#contact</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>${baseUrl}/#merch</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>${baseUrl}/merch</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>${baseUrl}/booking</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>${baseUrl}/videos</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${baseUrl}/competitions</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${baseUrl}/press-kit</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>`;

      // Add product pages
      for (const product of products) {
        sitemap += `
  <url>
    <loc>${baseUrl}/product/${product.id}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.6</priority>
  </url>`;
      }

      // Add video pages if they have individual routes
      for (const video of videos) {
        sitemap += `
  <url>
    <loc>${baseUrl}/videos#video-${video.id}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
  </url>`;
      }

      // Add competition pages if they have individual routes
      for (const competition of competitions) {
        sitemap += `
  <url>
    <loc>${baseUrl}/competitions#competition-${competition.id}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
  </url>`;
      }

      sitemap += `
</urlset>`;

      res.set('Content-Type', 'application/xml');
      res.send(sitemap);
    } catch (error) {
      console.error('Error generating sitemap:', error);
      res.status(500).send('Error generating sitemap');
    }
  });

  // Authentication routes
  // Setup initial admin (only works when no users exist)
  app.post("/api/auth/setup", async (req, res) => {
    try {
      const users = await storage.getAllUsers();
      
      if (users.length > 0) {
        return res.status(400).json({ message: "Admin already exists" });
      }

      const { username, password } = insertUserSchema.parse(req.body);
      
      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10);
      
      const admin = await storage.createUser({
        username,
        password: hashedPassword,
      });

      // Auto-login the new admin
      req.session.user = admin;

      res.status(201).json({ 
        id: admin.id, 
        username: admin.username,
        isAdmin: admin.isAdmin
      });
    } catch (error: any) {
      if (error.name === "ZodError") {
        res.status(400).json({ message: "Invalid user data", errors: error.errors });
      } else if (isNeonComputeError(error)) {
        res.status(503).json({ message: getNeonErrorMessage() });
      } else {
        console.error('Setup error:', error);
        res.status(500).json({ message: "Failed to create admin" });
      }
    }
  });

  // Login (with rate limiting)
  app.post("/api/auth/login", loginLimiter, async (req, res) => {
    try {
      const { username, password } = req.body;
      
      console.log(`🔐 Login attempt for username: ${username}`);
      
      if (!username || !password) {
        console.log('❌ Missing username or password');
        return res.status(400).json({ message: "Username and password required" });
      }

      const user = await storage.getUserByUsername(username);
      
      if (!user) {
        console.log(`❌ User not found: ${username}`);
        return res.status(401).json({ message: "Invalid username or password" });
      }

      console.log(`✓ User found: ${username}, checking password...`);
      const passwordMatch = await bcrypt.compare(password, user.password);
      
      if (!passwordMatch) {
        console.log(`❌ Password mismatch for user: ${username}`);
        return res.status(401).json({ message: "Invalid username or password" });
      }

      console.log(`✅ Login successful for user: ${username}`);
      // Store full user object in session for permission checks
      req.session.user = user;
      
      res.json({ 
        id: user.id, 
        username: user.username,
        isAdmin: user.isAdmin
      });
    } catch (error) {
      console.error('Login error:', error);
      if (isNeonComputeError(error)) {
        res.status(503).json({ message: getNeonErrorMessage() });
      } else {
        res.status(500).json({ message: "Login failed" });
      }
    }
  });

  // Get current user info
  app.get("/api/auth/me", async (req, res) => {
    try {
      // Get user from session
      const user = req.session?.user;
      if (!user) {
        return res.status(401).json({ message: "Not authenticated" });
      }

      res.json({
        id: user.id,
        username: user.username,
        isAdmin: user.isAdmin
      });
    } catch (error) {
      console.error('Get current user error:', error);
      if (isNeonComputeError(error)) {
        res.status(503).json({ message: getNeonErrorMessage() });
      } else {
        res.status(500).json({ message: "Failed to get user info" });
      }
    }
  });

  // Register new user (admin only)
  app.post("/api/auth/register", async (req, res) => {
    try {
      // Check if user is logged in
      const currentUser = req.session?.user;
      if (!currentUser) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      // Check if user is admin
      if (!currentUser.isAdmin) {
        return res.status(403).json({ message: "Forbidden: Only administrators can create new users" });
      }

      const { username, password } = insertUserSchema.parse(req.body);
      
      // Check if username already exists
      const existingUser = await storage.getUserByUsername(username);
      if (existingUser) {
        return res.status(400).json({ message: "Username already exists" });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10);
      
      const newUser = await storage.createUser({
        username,
        password: hashedPassword,
      });

      res.status(201).json({ 
        id: newUser.id, 
        username: newUser.username 
      });
    } catch (error: any) {
      if (error.name === "ZodError") {
        res.status(400).json({ message: "Invalid user data", errors: error.errors });
      } else if (isNeonComputeError(error)) {
        res.status(503).json({ message: getNeonErrorMessage() });
      } else {
        console.error('Register error:', error);
        res.status(500).json({ message: "Failed to create user" });
      }
    }
  });


  // Logout
  app.post("/api/auth/logout", (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ message: "Logout failed" });
      }
      res.json({ message: "Logged out successfully" });
    });
  });

  // Get all users (admin only)
  app.get("/api/admin/users", async (req, res) => {
    try {
      const currentUser = req.session?.user;
      if (!currentUser) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      const users = await storage.getAllUsers();
      // Don't send passwords
      const safeUsers = users.map(u => ({ id: u.id, username: u.username }));
      res.json(safeUsers);
    } catch (error) {
      console.error('Get users error:', error);
      res.status(500).json({ message: "Failed to get users" });
    }
  });

  // Delete user (admin only)
  app.delete("/api/admin/users/:id", async (req, res) => {
    try {
      const currentUser = req.session?.user;
      if (!currentUser) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      const { id } = req.params;
      
      // Prevent deleting yourself
      if (id === currentUser.id) {
        return res.status(400).json({ message: "Cannot delete your own account" });
      }

      const deleted = await storage.deleteUser(id);
      if (deleted) {
        res.json({ message: "User deleted successfully" });
      } else {
        res.status(404).json({ message: "User not found" });
      }
    } catch (error) {
      console.error('Delete user error:', error);
      res.status(500).json({ message: "Failed to delete user" });
    }
  });

  // Get all reviews
  app.get("/api/reviews", async (req, res) => {
    try {
      // Prevent aggressive caching
      res.set('Cache-Control', 'no-cache, no-store, must-revalidate');
      res.set('Pragma', 'no-cache');
      res.set('Expires', '0');
      
      const reviews = await storage.getReviews();
      res.json(reviews);
    } catch (error) {
      console.error('Error fetching reviews:', error);
      res.status(500).json({ message: "Failed to fetch reviews" });
    }
  });

  // Create a new review
  app.post("/api/reviews", async (req, res) => {
    try {
      const reviewData = insertReviewSchema.parse(req.body);
      const review = await storage.createReview(reviewData);
      res.status(201).json(review);
    } catch (error: any) {
      if (error.name === "ZodError") {
        res.status(400).json({ message: "Invalid review data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create review" });
      }
    }
  });

  // Admin: Get pending reviews
  app.get("/api/admin/reviews/pending", async (req, res) => {
    try {
      const pendingReviews = await storage.getPendingReviews();
      res.json(pendingReviews);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch pending reviews" });
    }
  });

  // Admin: Approve a review
  app.post("/api/admin/reviews/:id/approve", async (req, res) => {
    try {
      const { id } = req.params;
      const approvedReview = await storage.approveReview(id);
      if (approvedReview) {
        res.json({ message: "Review approved successfully", review: approvedReview });
      } else {
        res.status(404).json({ message: "Review not found" });
      }
    } catch (error) {
      res.status(500).json({ message: "Failed to approve review" });
    }
  });

  // Admin: Unapprove a review (move back to pending)
  app.post("/api/admin/reviews/:id/unapprove", async (req, res) => {
    try {
      const { id } = req.params;
      const unapprovedReview = await storage.unapproveReview(id);
      if (unapprovedReview) {
        res.json({ message: "Review moved back to pending", review: unapprovedReview });
      } else {
        res.status(404).json({ message: "Review not found" });
      }
    } catch (error) {
      res.status(500).json({ message: "Failed to unapprove review" });
    }
  });

  // Admin: Delete a review
  app.delete("/api/admin/reviews/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await storage.deleteReview(id);
      if (deleted) {
        res.json({ message: "Review deleted successfully" });
      } else {
        res.status(404).json({ message: "Review not found" });
      }
    } catch (error) {
      res.status(500).json({ message: "Failed to delete review" });
    }
  });

  // Admin: Get all merch signups (email addresses)
  app.get("/api/admin/merch-signups", async (req, res) => {
    try {
      const signups = await storage.getMerchSignups();
      res.json(signups);
    } catch (error) {
      console.error('Error fetching merch signups:', error);
      res.status(500).json({ message: "Failed to fetch merch signups" });
    }
  });

  // Admin: Delete a merch signup
  app.delete("/api/admin/merch-signups/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await storage.deleteMerchSignup(id);
      if (deleted) {
        res.json({ message: "Email removed successfully" });
      } else {
        res.status(404).json({ message: "Email not found" });
      }
    } catch (error) {
      console.error('Error deleting merch signup:', error);
      res.status(500).json({ message: "Failed to delete email" });
    }
  });

  // Get all products
  app.get("/api/products", async (req, res) => {
    try {
      // Prevent aggressive caching
      res.set('Cache-Control', 'no-cache, no-store, must-revalidate');
      res.set('Pragma', 'no-cache');
      res.set('Expires', '0');
      
      const products = await storage.getProducts();
      res.json(products);
    } catch (error) {
      console.error('Error fetching products:', error);
      res.status(500).json({ message: "Failed to fetch products" });
    }
  });

  // Get individual product
  app.get("/api/products/:id", async (req, res) => {
    try {
      const product = await storage.getProduct(req.params.id);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      console.error('Error fetching product:', error);
      res.status(500).json({ message: "Failed to fetch product" });
    }
  });

  // Admin: Get upload URL for product images
  app.post("/api/admin/upload-url", async (req, res) => {
    try {
      console.log('📤 Generating upload URL for product image...');
      const objectStorageService = new ObjectStorageService();
      
      // Check if required environment variables are set
      const privateDir = process.env.PRIVATE_OBJECT_DIR || 
                        (process.env.DEFAULT_OBJECT_STORAGE_BUCKET_ID ? 
                         `/${process.env.DEFAULT_OBJECT_STORAGE_BUCKET_ID}/.private` : null);
      
      if (!privateDir) {
        console.error('❌ PRIVATE_OBJECT_DIR not configured');
        return res.status(500).json({ 
          message: "Object storage not configured. Please set up object storage first." 
        });
      }
      
      console.log('✅ Private directory:', privateDir);
      
      const uploadURL = await objectStorageService.getObjectEntityUploadURL();
      console.log('✅ Upload URL generated successfully');
      res.json({ uploadURL });
    } catch (error: any) {
      console.error('❌ Error getting upload URL:', error);
      console.error('Error details:', {
        message: error.message,
        stack: error.stack,
        name: error.name
      });
      res.status(500).json({ 
        message: "Failed to get upload URL",
        error: error.message 
      });
    }
  });

  // Admin: Serve uploaded images  
  app.get("/objects/:objectPath(*)", async (req, res) => {
    try {
      const objectPath = req.params.objectPath;
      console.log('🖼️ Serving image:', objectPath);
      
      // Get the private object directory from environment
      const privateDir = process.env.PRIVATE_OBJECT_DIR;
      if (!privateDir) {
        return res.status(500).json({ error: "Object storage not configured" });
      }
      
      // Construct full path: /bucket/.private/products/abc123
      const fullPath = `${privateDir}/${objectPath}`;
      console.log('🔍 Looking for image at:', fullPath);
      
      // Parse the object path to get bucket and object name
      const pathParts = fullPath.split('/');
      const bucketName = pathParts[1]; // bucket name
      const objectName = pathParts.slice(2).join('/'); // everything after bucket
      
      console.log('📦 Bucket:', bucketName, 'Object:', objectName);
      
      // Import the object storage client
      const { objectStorageClient } = await import('./objectStorage');
      const bucket = objectStorageClient.bucket(bucketName);
      const file = bucket.file(objectName);
      
      const [exists] = await file.exists();
      if (!exists) {
        console.log('❌ File does not exist');
        return res.status(404).json({ error: "File not found" });
      }
      
      console.log('✅ Found image, serving:', objectName);
      
      // Get file metadata and stream it
      const [metadata] = await file.getMetadata();
      res.set({
        "Content-Type": metadata.contentType || "application/octet-stream",
        "Content-Length": metadata.size,
        "Cache-Control": "public, max-age=3600",
      });

      const stream = file.createReadStream();
      stream.on("error", (err) => {
        console.error("Stream error:", err);
        if (!res.headersSent) {
          res.status(500).json({ error: "Error streaming file" });
        }
      });
      stream.pipe(res);
      
    } catch (error: any) {
      console.error("❌ Error serving image:", error.message || error);
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  // Admin: Create product
  app.post("/api/admin/products", async (req, res) => {
    try {
      const productData = insertProductSchema.parse(req.body);
      const product = await storage.createProduct(productData);
      res.status(201).json(product);
    } catch (error: any) {
      console.error('Error creating product:', error);
      if (error.name === "ZodError") {
        res.status(400).json({ message: "Invalid product data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create product" });
      }
    }
  });

  // Admin: Update product
  app.put("/api/admin/products/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const updateData = insertProductSchema.partial().parse(req.body);
      const product = await storage.updateProduct(id, updateData);
      if (product) {
        res.json(product);
      } else {
        res.status(404).json({ message: "Product not found" });
      }
    } catch (error: any) {
      console.error('Error updating product:', error);
      if (error.name === "ZodError") {
        res.status(400).json({ message: "Invalid product data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to update product" });
      }
    }
  });

  // Admin: Delete product
  app.delete("/api/admin/products/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await storage.deleteProduct(id);
      if (deleted) {
        res.json({ message: "Product deleted successfully" });
      } else {
        res.status(404).json({ message: "Product not found" });
      }
    } catch (error) {
      console.error('Error deleting product:', error);
      res.status(500).json({ message: "Failed to delete product" });
    }
  });

  // Create merch signup
  app.post("/api/merch-signup", async (req, res) => {
    try {
      const signupData = insertMerchSignupSchema.parse(req.body);
      const signup = await storage.createMerchSignup(signupData);
      res.status(201).json({ message: "Successfully signed up for merch notifications" });
    } catch (error: any) {
      console.error('Error creating merch signup:', error);
      if (error.message === "Email already signed up") {
        res.status(400).json({ message: "This email is already signed up for notifications" });
      } else if (error.name === "ZodError") {
        res.status(400).json({ message: "Invalid email format", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to sign up for merch notifications" });
      }
    }
  });

  // Get all bookings
  app.get("/api/bookings", async (req, res) => {
    try {
      const bookings = await storage.getBookings();
      res.json(bookings);
    } catch (error) {
      console.error('Error fetching bookings:', error);
      res.status(500).json({ message: "Failed to fetch bookings" });
    }
  });

  // Create a new booking
  app.post("/api/bookings", async (req, res) => {
    try {
      // Convert eventDate string to Date object before validation
      const requestData = {
        ...req.body,
        eventDate: req.body.eventDate ? new Date(req.body.eventDate) : undefined,
        duration: req.body.duration ? parseInt(req.body.duration) : undefined,
        budget: req.body.budget ? req.body.budget : undefined,
      };
      
      const bookingData = insertBookingSchema.parse(requestData);
      const booking = await storage.createBooking(bookingData);
      
      // Send push notification to admin about new booking (async, don't wait)
      sendBookingNotification({
        name: booking.name,
        email: booking.email,
        eventType: booking.eventType,
        eventDate: booking.eventDate,
      }).catch(err => console.error('Failed to send booking notification:', err));
      
      res.status(201).json(booking);
    } catch (error: any) {
      console.error('Error creating booking:', error);
      if (error.name === "ZodError") {
        res.status(400).json({ message: "Invalid booking data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create booking" });
      }
    }
  });

  // Update booking status
  app.patch("/api/bookings/:id/status", async (req, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;
      const updatedBooking = await storage.updateBookingStatus(id, status);
      if (updatedBooking) {
        res.json(updatedBooking);
      } else {
        res.status(404).json({ message: "Booking not found" });
      }
    } catch (error) {
      console.error('Error updating booking status:', error);
      res.status(500).json({ message: "Failed to update booking status" });
    }
  });

  // Mark bookings as read
  app.post("/api/bookings/mark-read", async (req, res) => {
    try {
      const { ids } = req.body;
      if (!Array.isArray(ids)) {
        return res.status(400).json({ message: "ids must be an array" });
      }
      const success = await storage.markBookingsAsRead(ids);
      res.json({ success });
    } catch (error) {
      console.error('Error marking bookings as read:', error);
      res.status(500).json({ message: "Failed to mark bookings as read" });
    }
  });

  // Delete a booking
  app.delete("/api/bookings/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const success = await storage.deleteBooking(id);
      if (success) {
        res.json({ message: "Booking deleted successfully" });
      } else {
        res.status(404).json({ message: "Booking not found" });
      }
    } catch (error) {
      console.error('Error deleting booking:', error);
      res.status(500).json({ message: "Failed to delete booking" });
    }
  });

  // ============ PROMO CODES ============
  
  // Validate a promo code
  app.post("/api/promo-codes/validate", async (req, res) => {
    try {
      const { code } = req.body;
      if (!code) {
        return res.status(400).json({ valid: false, message: "Promo code is required" });
      }
      
      const promoCode = await db.query.promoCodes.findFirst({
        where: and(
          eq(promoCodes.code, code.toUpperCase()),
          eq(promoCodes.active, true),
          or(
            isNull(promoCodes.maxUses),
            gt(promoCodes.maxUses, promoCodes.currentUses)
          ),
          or(
            isNull(promoCodes.expiresAt),
            gt(promoCodes.expiresAt, new Date())
          )
        ),
      });
      
      if (promoCode) {
        res.json({ 
          valid: true, 
          discountPercent: promoCode.discountPercent,
          message: `${promoCode.discountPercent}% discount applied!`
        });
      } else {
        res.json({ valid: false, message: "Invalid or expired promo code" });
      }
    } catch (error) {
      console.error('Error validating promo code:', error);
      res.status(500).json({ valid: false, message: "Failed to validate promo code" });
    }
  });

  // ============ ONLINE LESSON BOOKINGS ============
  
  // Get all online lesson bookings (admin)
  app.get("/api/online-lessons", async (req, res) => {
    try {
      const lessons = await db.query.onlineLessonBookings.findMany({
        orderBy: (bookings, { desc }) => [desc(bookings.createdAt)],
      });
      res.json(lessons);
    } catch (error) {
      console.error('Error fetching online lessons:', error);
      res.status(500).json({ message: "Failed to fetch online lessons" });
    }
  });
  
  // Create online lesson booking
  app.post("/api/online-lessons", async (req, res) => {
    try {
      const { promoCode, ...bookingData } = req.body;
      
      // Base price for online lesson: 25 EUR
      const ONLINE_LESSON_PRICE = 25;
      let discountPercent = 0;
      let finalPrice = ONLINE_LESSON_PRICE;
      
      // Validate promo code if provided
      if (promoCode) {
        const validPromo = await db.query.promoCodes.findFirst({
          where: and(
            eq(promoCodes.code, promoCode.toUpperCase()),
            eq(promoCodes.active, true),
            or(
              isNull(promoCodes.maxUses),
              gt(promoCodes.maxUses, promoCodes.currentUses)
            ),
            or(
              isNull(promoCodes.expiresAt),
              gt(promoCodes.expiresAt, new Date())
            )
          ),
        });
        
        if (validPromo) {
          discountPercent = validPromo.discountPercent;
          finalPrice = ONLINE_LESSON_PRICE * (1 - discountPercent / 100);
          
          // Increment promo code usage
          await db.update(promoCodes)
            .set({ currentUses: validPromo.currentUses + 1 })
            .where(eq(promoCodes.id, validPromo.id));
        }
      }
      
      const lessonData = {
        name: bookingData.name,
        email: bookingData.email,
        phone: bookingData.phone || null,
        preferredDate: new Date(bookingData.preferredDate),
        message: bookingData.message || null,
        promoCode: promoCode?.toUpperCase() || null,
        originalPrice: ONLINE_LESSON_PRICE.toFixed(2),
        finalPrice: finalPrice.toFixed(2),
        discountApplied: discountPercent,
      };
      
      const [lesson] = await db.insert(onlineLessonBookings).values(lessonData).returning();
      
      res.status(201).json(lesson);
    } catch (error: any) {
      console.error('Error creating online lesson booking:', error);
      res.status(500).json({ message: "Failed to create booking" });
    }
  });
  
  // Update online lesson status (admin)
  app.patch("/api/online-lessons/:id/status", async (req, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;
      
      const [updated] = await db.update(onlineLessonBookings)
        .set({ status })
        .where(eq(onlineLessonBookings.id, id))
        .returning();
      
      if (updated) {
        res.json(updated);
      } else {
        res.status(404).json({ message: "Online lesson booking not found" });
      }
    } catch (error) {
      console.error('Error updating online lesson status:', error);
      res.status(500).json({ message: "Failed to update status" });
    }
  });
  
  // Delete online lesson booking (admin)
  app.delete("/api/online-lessons/:id", async (req, res) => {
    try {
      const { id } = req.params;
      
      const [deleted] = await db.delete(onlineLessonBookings)
        .where(eq(onlineLessonBookings.id, id))
        .returning();
      
      if (deleted) {
        res.json({ message: "Online lesson booking deleted successfully" });
      } else {
        res.status(404).json({ message: "Online lesson booking not found" });
      }
    } catch (error) {
      console.error('Error deleting online lesson:', error);
      res.status(500).json({ message: "Failed to delete online lesson booking" });
    }
  });

  // Get all competitions
  app.get("/api/competitions", async (req, res) => {
    try {
      const competitions = await storage.getCompetitions();
      res.json(competitions);
    } catch (error) {
      console.error('Error fetching competitions:', error);
      res.status(500).json({ message: "Failed to fetch competitions" });
    }
  });

  // Create a new competition (admin)
  app.post("/api/admin/competitions", async (req, res) => {
    try {
      const competitionData = insertCompetitionSchema.parse(req.body);
      const competition = await storage.createCompetition(competitionData);
      res.status(201).json(competition);
    } catch (error: any) {
      console.error('Error creating competition:', error);
      if (error.name === "ZodError") {
        res.status(400).json({ message: "Invalid competition data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create competition" });
      }
    }
  });

  // Update competition (admin)
  app.put("/api/admin/competitions/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const competitionData = insertCompetitionSchema.partial().parse(req.body);
      const updatedCompetition = await storage.updateCompetition(id, competitionData);
      if (updatedCompetition) {
        res.json(updatedCompetition);
      } else {
        res.status(404).json({ message: "Competition not found" });
      }
    } catch (error: any) {
      console.error('Error updating competition:', error);
      if (error.name === "ZodError") {
        res.status(400).json({ message: "Invalid competition data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to update competition" });
      }
    }
  });

  // Delete competition (admin)
  app.delete("/api/admin/competitions/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await storage.deleteCompetition(id);
      if (deleted) {
        res.json({ message: "Competition deleted successfully" });
      } else {
        res.status(404).json({ message: "Competition not found" });
      }
    } catch (error) {
      console.error('Error deleting competition:', error);
      res.status(500).json({ message: "Failed to delete competition" });
    }
  });

  // ORIGINAL videos endpoint (kept for compatibility)
  app.get("/api/videos", async (req, res) => {
    try {
      // Force no caching with aggressive headers
      res.set('Cache-Control', 'no-cache, no-store, must-revalidate, max-age=0');
      res.set('Pragma', 'no-cache');
      res.set('Expires', '0');
      res.set('Last-Modified', new Date().toUTCString());
      
      console.log('🎥 API /videos called - storage type:', storage.constructor.name);
      const videos = await storage.getVideos();
      console.log('🎥 API /videos - fetched', videos.length, 'videos');
      console.log('🎥 API /videos - first video YouTube ID:', videos[0]?.youtubeId);
      res.json(videos);
    } catch (error) {
      console.error('Error fetching videos:', error);
      res.status(500).json({ message: "Failed to fetch videos" });
    }
  });

  // NUCLEAR CACHE BUSTING - Completely different endpoint
  app.get("/api/fresh-videos", async (req, res) => {
    try {
      // Extreme anti-cache headers
      res.set('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0');
      res.set('Pragma', 'no-cache');
      res.set('Expires', 'Thu, 01 Jan 1970 00:00:00 GMT');
      res.set('Surrogate-Control', 'no-store');
      res.set('X-Cache-Control', 'no-cache');
      res.set('ETag', Math.random().toString());
      res.set('Last-Modified', new Date().toUTCString());
      
      console.log('🚀 FRESH VIDEOS API called - storage type:', storage.constructor.name);
      const videos = await storage.getVideos();
      console.log('🚀 FRESH VIDEOS - fetched', videos.length, 'videos');
      console.log('🚀 FRESH VIDEOS - first video YouTube ID:', videos[0]?.youtubeId);
      console.log('🚀 FRESH VIDEOS - returning:', videos.map(v => ({id: v.id, title: v.title, youtubeId: v.youtubeId})));
      res.json(videos);
    } catch (error) {
      console.error('Error fetching fresh videos:', error);
      res.status(500).json({ message: "Failed to fetch fresh videos" });
    }
  });

  // Create a new video (admin)
  app.post("/api/admin/videos", async (req, res) => {
    try {
      const videoData = insertVideoSchema.parse(req.body);
      const video = await storage.createVideo(videoData);
      res.status(201).json(video);
    } catch (error: any) {
      console.error('Error creating video:', error);
      if (error.name === "ZodError") {
        res.status(400).json({ message: "Invalid video data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create video" });
      }
    }
  });

  // Update video (admin)
  app.put("/api/admin/videos/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const videoData = insertVideoSchema.partial().parse(req.body);
      const updatedVideo = await storage.updateVideo(id, videoData);
      if (updatedVideo) {
        res.json(updatedVideo);
      } else {
        res.status(404).json({ message: "Video not found" });
      }
    } catch (error: any) {
      console.error('Error updating video:', error);
      if (error.name === "ZodError") {
        res.status(400).json({ message: "Invalid video data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to update video" });
      }
    }
  });

  // Delete video (admin)
  app.delete("/api/admin/videos/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await storage.deleteVideo(id);
      if (deleted) {
        res.json({ message: "Video deleted successfully" });
      } else {
        res.status(404).json({ message: "Video not found" });
      }
    } catch (error) {
      console.error('Error deleting video:', error);
      res.status(500).json({ message: "Failed to delete video" });
    }
  });

  // Track visitor (public endpoint)
  app.post("/api/track-visit", async (req, res) => {
    try {
      const visitData = insertVisitSchema.parse(req.body);
      const visit = await storage.createVisit(visitData);
      res.status(201).json({ message: "Visit tracked" });
    } catch (error: any) {
      if (error.name === "ZodError") {
        res.status(400).json({ message: "Invalid visit data", errors: error.errors });
      } else {
        console.error('Error tracking visit:', error);
        res.status(500).json({ message: "Failed to track visit" });
      }
    }
  });

  // Get visitor statistics (admin endpoint)
  app.get("/api/admin/visit-stats", async (req, res) => {
    try {
      const stats = await storage.getVisitStats();
      res.json(stats);
    } catch (error) {
      console.error('Error fetching visit stats:', error);
      res.status(500).json({ message: "Failed to fetch visit statistics" });
    }
  });

  // Track cart event (public endpoint)
  app.post("/api/cart/track", async (req, res) => {
    try {
      const cartEventData = insertCartEventSchema.parse(req.body);
      const cartEvent = await storage.createCartEvent(cartEventData);
      res.status(201).json({ message: "Cart event tracked" });
    } catch (error: any) {
      if (error.name === "ZodError") {
        res.status(400).json({ message: "Invalid cart event data", errors: error.errors });
      } else {
        console.error('Error tracking cart event:', error);
        res.status(500).json({ message: "Failed to track cart event" });
      }
    }
  });

  // Get cart analytics (admin endpoint)
  app.get("/api/admin/cart-analytics", async (req, res) => {
    try {
      const analytics = await storage.getCartAnalytics();
      res.json(analytics);
    } catch (error) {
      console.error('Error fetching cart analytics:', error);
      res.status(500).json({ message: "Failed to fetch cart analytics" });
    }
  });

  // Download fixed project archive (rebuilds on-demand)
  app.get("/download-fixed", async (req, res) => {
    try {
      const { execSync } = await import('child_process');
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);
      const filename = `rewd-portfolio-${timestamp}.tar.gz`;
      const filePath = `/tmp/${filename}`;
      
      console.log('Building fresh deployment package...');
      
      execSync(
        `cd /home/runner/\${REPL_SLUG} && tar -czf ${filePath} --exclude='node_modules' --exclude='.git' --exclude='dist' --exclude='.replit' --exclude='.config' --exclude='replit.nix' --exclude='.upm' --exclude='attached_assets' --exclude='/tmp' .`,
        { shell: '/bin/bash' }
      );
      
      console.log(`Package created: ${filename}`);
      
      res.set({
        'Cache-Control': 'no-store, no-cache, must-revalidate, private',
        'Pragma': 'no-cache',
        'Expires': '0'
      });
      
      res.download(filePath, filename, (err) => {
        if (err) {
          console.error('Error downloading file:', err);
          res.status(500).send('Error downloading file');
        }
        execSync(`rm -f ${filePath}`);
      });
    } catch (error) {
      console.error('Error building package:', error);
      res.status(500).send('Error building deployment package');
    }
  });

  // Daily Quests API routes
  app.get("/api/admin/daily-quests", async (req, res) => {
    try {
      // Check if user is logged in
      if (!req.session?.user) {
        return res.status(401).json({ message: "Authentication required" });
      }

      const currentUser = req.session.user;
      const { userId } = req.query;
      
      console.log(`🔍 QUEST FETCH - User: ${currentUser.username}, Admin: ${currentUser.isAdmin}, UserIdFilter: ${userId || 'none'}`);
      
      let quests;
      
      // Permission check: regular users can only view their own quests
      // Admin can view all quests or filter by specific user
      if (!currentUser.isAdmin) {
        // Regular user - only show their own quests
        quests = await storage.getDailyQuestsByUser(currentUser.id);
        console.log(`📦 QUEST FETCH - Regular user fetched ${quests.length} quests`);
      } else if (userId && typeof userId === 'string') {
        // Admin filtering by specific user
        quests = await storage.getDailyQuestsByUser(userId);
        console.log(`📦 QUEST FETCH - Admin filtered to user ${userId}: ${quests.length} quests`);
      } else {
        // Admin viewing all quests
        quests = await storage.getDailyQuests();
        console.log(`📦 QUEST FETCH - Admin fetched ALL ${quests.length} quests`);
      }
      
      // Filter out templates (hidden from users, only used for scheduling)
      const visibleQuests = quests.filter(q => !q.isTemplate);
      console.log(`👁️ QUEST FETCH - Filtered to ${visibleQuests.length} visible quests (excluded ${quests.length - visibleQuests.length} templates)`);
      
      res.json(visibleQuests);
    } catch (error) {
      console.error('Error fetching daily quests:', error);
      res.status(500).json({ message: "Failed to fetch daily quests" });
    }
  });

  app.post("/api/admin/daily-quests", async (req, res) => {
    try {
      // Check if user is logged in
      if (!req.session?.user) {
        return res.status(401).json({ message: "Authentication required" });
      }

      const currentUser = req.session.user;
      console.log(`✨ QUEST CREATE - Request from ${currentUser.username} (Admin: ${currentUser.isAdmin})`);
      console.log(`✨ QUEST CREATE - Raw body:`, JSON.stringify(req.body));
      
      const questData = insertDailyQuestSchema.parse(req.body);
      console.log(`✨ QUEST CREATE - Parsed data:`, JSON.stringify(questData));
      
      // Permission check: only admin can assign quests to other users
      // Regular users can only create quests for themselves
      if (!currentUser.isAdmin && questData.userId !== currentUser.id) {
        console.log(`❌ QUEST CREATE - Permission denied: non-admin trying to create for another user`);
        return res.status(403).json({ 
          message: "You can only create quests for yourself. Only admin can assign quests to others." 
        });
      }
      
      // Check if this is a recurring quest
      let quest;
      if (questData.recurrenceType && questData.recurrenceType !== 'none') {
        console.log(`🔄 QUEST CREATE - Creating recurring quest with type: ${questData.recurrenceType}`);
        quest = await storage.createRecurringQuest(questData);
        console.log(`✅ QUEST CREATE - Success! Created recurring quest template and first instance ${quest.id}`);
      } else {
        console.log(`📝 QUEST CREATE - Creating regular quest`);
        quest = await storage.createDailyQuest(questData);
        console.log(`✅ QUEST CREATE - Success! Created quest ${quest.id} for user ${quest.userId}`);
      }
      
      res.status(201).json(quest);
    } catch (error: any) {
      if (error.name === "ZodError") {
        console.log(`❌ QUEST CREATE - Validation error:`, error.errors);
        res.status(400).json({ message: "Invalid quest data", errors: error.errors });
      } else {
        console.error('❌ QUEST CREATE - Error creating daily quest:', error);
        res.status(500).json({ message: "Failed to create daily quest" });
      }
    }
  });

  app.patch("/api/admin/daily-quests/:id", async (req, res) => {
    try {
      // Check if user is logged in
      if (!req.session?.user) {
        return res.status(401).json({ message: "Authentication required" });
      }

      const currentUser = req.session.user;
      const { id } = req.params;
      
      // Check quest ownership if not admin
      if (!currentUser.isAdmin) {
        const existingQuest = await storage.getDailyQuestById(id);
        if (!existingQuest) {
          return res.status(404).json({ message: "Quest not found" });
        }
        if (existingQuest.userId !== currentUser.id) {
          return res.status(403).json({ 
            message: "You can only update your own quests" 
          });
        }
      }
      
      // Validate request body
      const validationResult = updateDailyQuestSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({ 
          message: "Invalid quest update data", 
          errors: validationResult.error.errors 
        });
      }
      
      // Prepare update data with proper types for storage
      const updateData: Partial<any> = { ...validationResult.data };
      
      // Convert completedAt from ISO string to Date object for Drizzle
      if (updateData.completedAt !== undefined) {
        updateData.completedAt = updateData.completedAt ? new Date(updateData.completedAt as string) : null;
      }
      
      const quest = await storage.updateDailyQuest(id, updateData);
      if (quest) {
        res.json(quest);
      } else {
        res.status(404).json({ message: "Quest not found" });
      }
    } catch (error) {
      console.error('Error updating daily quest:', error);
      res.status(500).json({ message: "Failed to update daily quest" });
    }
  });

  app.delete("/api/admin/daily-quests/:id", async (req, res) => {
    try {
      // Check if user is logged in
      if (!req.session?.user) {
        return res.status(401).json({ message: "Authentication required" });
      }

      const currentUser = req.session.user;
      const { id } = req.params;
      
      console.log(`🗑️ QUEST DELETE - Request from ${currentUser.username} (Admin: ${currentUser.isAdmin}) to delete quest ${id}`);
      
      // Get the quest to check ownership and if it's part of a recurring series
      const existingQuest = await storage.getDailyQuestById(id);
      if (!existingQuest) {
        console.log(`🗑️ QUEST DELETE - Quest ${id} not found`);
        return res.status(404).json({ message: "Quest not found" });
      }
      
      // Check quest ownership if not admin
      if (!currentUser.isAdmin && existingQuest.userId !== currentUser.id) {
        console.log(`🗑️ QUEST DELETE - Permission denied: user ${currentUser.id} tried to delete quest owned by ${existingQuest.userId}`);
        return res.status(403).json({ 
          message: "You can only delete your own quests" 
        });
      }
      
      // Check if this is part of a recurring quest series
      let deleted = false;
      if (existingQuest.parentTemplateId) {
        // This is an instance of a recurring quest - delete the template and all instances
        console.log(`🔄 QUEST DELETE - Deleting recurring quest template ${existingQuest.parentTemplateId} and all its instances`);
        deleted = await storage.deleteRecurringQuestTemplate(existingQuest.parentTemplateId);
        if (deleted) {
          console.log(`✅ QUEST DELETE - Successfully deleted recurring quest template and all instances`);
        }
      } else if (existingQuest.isTemplate) {
        // This is a template (shouldn't normally be visible to users, but handle it)
        console.log(`🔄 QUEST DELETE - Deleting template ${id} and all its instances`);
        deleted = await storage.deleteRecurringQuestTemplate(id);
        if (deleted) {
          console.log(`✅ QUEST DELETE - Successfully deleted template and all instances`);
        }
      } else {
        // Regular quest - just delete it
        console.log(`📝 QUEST DELETE - Deleting regular quest ${id}`);
        deleted = await storage.deleteDailyQuest(id);
        if (deleted) {
          console.log(`✅ QUEST DELETE - Successfully deleted quest ${id}`);
        }
      }
      
      if (deleted) {
        res.json({ message: "Quest deleted successfully" });
      } else {
        console.log(`❌ QUEST DELETE - Quest ${id} not found or failed to delete`);
        res.status(404).json({ message: "Quest not found" });
      }
    } catch (error) {
      console.error('❌ QUEST DELETE - Error:', error);
      res.status(500).json({ message: "Failed to delete daily quest" });
    }
  });

  // Push notification routes
  // Get VAPID public key for frontend
  app.get("/api/push/vapid-public-key", async (req, res) => {
    try {
      const publicKey = process.env.VAPID_PUBLIC_KEY;
      if (!publicKey) {
        return res.status(500).json({ message: "VAPID public key not configured" });
      }
      res.json({ publicKey });
    } catch (error) {
      console.error('Error getting VAPID public key:', error);
      res.status(500).json({ message: "Failed to get VAPID public key" });
    }
  });

  // Get all subscriptions (for debugging)
  app.get("/api/admin/push/subscriptions", async (req, res) => {
    try {
      const subs = await storage.getAllPushSubscriptions();
      res.json(subs);
    } catch (error) {
      console.error('Error getting subscriptions:', error);
      res.status(500).json({ message: "Failed to get subscriptions" });
    }
  });

  // Get subscription by endpoint
  app.get("/api/push/subscription/:endpoint", async (req, res) => {
    try {
      const endpoint = decodeURIComponent(req.params.endpoint);
      const sub = await storage.getPushSubscriptionByEndpoint(endpoint);
      if (sub) {
        res.json(sub);
      } else {
        res.status(404).json({ message: "Subscription not found" });
      }
    } catch (error) {
      console.error('Error getting subscription:', error);
      res.status(500).json({ message: "Failed to get subscription" });
    }
  });

  // Update subscription (notification time or enabled status)
  app.patch("/api/push/subscription/:endpoint", async (req, res) => {
    try {
      const endpoint = decodeURIComponent(req.params.endpoint);
      const updates = req.body;
      const updated = await storage.updatePushSubscription(endpoint, updates);
      if (updated) {
        res.json(updated);
      } else {
        res.status(404).json({ message: "Subscription not found" });
      }
    } catch (error) {
      console.error('Error updating subscription:', error);
      res.status(500).json({ message: "Failed to update subscription" });
    }
  });

  app.post("/api/push/subscribe", async (req, res) => {
    try {
      // Require authentication for push subscriptions
      if (!req.session.user) {
        return res.status(401).json({ message: "Authentication required" });
      }
      
      const subscriptionData = insertPushSubscriptionSchema.parse({
        ...req.body,
        userId: req.session.user.id, // Link subscription to authenticated user
      });
      const subscription = await storage.createPushSubscription(subscriptionData);
      res.status(201).json(subscription);
    } catch (error: any) {
      if (error.name === "ZodError") {
        res.status(400).json({ message: "Invalid subscription data", errors: error.errors });
      } else {
        console.error('Error creating push subscription:', error);
        res.status(500).json({ message: "Failed to create push subscription" });
      }
    }
  });

  app.post("/api/push/unsubscribe", async (req, res) => {
    try {
      const { endpoint } = req.body;
      if (!endpoint) {
        return res.status(400).json({ message: "Endpoint is required" });
      }
      const deleted = await storage.deletePushSubscriptionByEndpoint(endpoint);
      if (deleted) {
        res.json({ message: "Subscription removed successfully" });
      } else {
        res.status(404).json({ message: "Subscription not found" });
      }
    } catch (error) {
      console.error('Error deleting push subscription:', error);
      res.status(500).json({ message: "Failed to delete push subscription" });
    }
  });

  app.post("/api/push/test/:id", async (req, res) => {
    try {
      const { id } = req.params;
      await sendTestNotification(id);
      res.json({ message: "Test notification sent" });
    } catch (error) {
      console.error('Error sending test notification:', error);
      res.status(500).json({ message: "Failed to send test notification" });
    }
  });

  app.post("/api/admin/push/send-reminders", async (req, res) => {
    try {
      await sendDailyQuestReminder();
      res.json({ message: "Reminders sent successfully" });
    } catch (error) {
      console.error('Error sending reminders:', error);
      res.status(500).json({ message: "Failed to send reminders" });
    }
  });

  app.get("/api/push/vapid-public-key", async (req, res) => {
    res.json({ publicKey: process.env.VAPID_PUBLIC_KEY || '' });
  });

  // Admin Chat routes
  app.get("/api/admin/chat", async (req, res) => {
    try {
      if (!req.session.user) {
        return res.status(401).json({ message: "Authentication required" });
      }
      const messages = await storage.getAdminChatMessages(50);
      res.json(messages);
    } catch (error) {
      console.error('Error getting chat messages:', error);
      res.status(500).json({ message: "Failed to get chat messages" });
    }
  });

  app.post("/api/admin/chat", async (req, res) => {
    try {
      if (!req.session.user) {
        return res.status(401).json({ message: "Authentication required" });
      }
      const { message } = req.body;
      if (!message || typeof message !== 'string' || message.trim().length === 0) {
        return res.status(400).json({ message: "Message is required" });
      }
      const newMessage = await storage.createAdminChatMessage({
        senderId: req.session.user.id,
        senderUsername: req.session.user.username,
        message: message.trim(),
      });
      res.status(201).json(newMessage);
    } catch (error) {
      console.error('Error creating chat message:', error);
      res.status(500).json({ message: "Failed to create chat message" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
