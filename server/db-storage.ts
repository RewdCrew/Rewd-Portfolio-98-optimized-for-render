import { drizzle } from 'drizzle-orm/neon-http';
import { drizzle as drizzleNode } from 'drizzle-orm/node-postgres';
import { neon } from '@neondatabase/serverless';
import { eq, asc, desc, inArray, sql } from 'drizzle-orm';
import { randomUUID } from 'crypto';
import { Pool } from 'pg';
import { 
  users, reviews, merchSignups, products, bookings, competitions, videos, visits, cartEvents, dailyQuests, pushSubscriptions, adminChatMessages,
  type User, type InsertUser, 
  type Review, type InsertReview, 
  type MerchSignup, type InsertMerchSignup, 
  type Product, type InsertProduct,
  type Booking, type InsertBooking,
  type Competition, type InsertCompetition,
  type Video, type InsertVideo,
  type Visit, type InsertVisit,
  type CartEvent, type InsertCartEvent,
  type DailyQuest, type InsertDailyQuest,
  type PushSubscription, type InsertPushSubscription,
  type AdminChatMessage, type InsertAdminChatMessage
} from "@shared/schema";
import { IStorage } from './storage';

// In-memory cache for read-heavy data
// TTL: 5 minutes for products/videos/competitions
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

interface CacheEntry<T> {
  data: T;
  expiry: number;
}

class MemoryCache<T> {
  private cache: Map<string, CacheEntry<T>> = new Map();

  get(key: string): T | null {
    const entry = this.cache.get(key);
    if (!entry) return null;
    if (Date.now() > entry.expiry) {
      this.cache.delete(key);
      return null;
    }
    return entry.data;
  }

  set(key: string, data: T, ttl: number = CACHE_TTL): void {
    this.cache.set(key, { data, expiry: Date.now() + ttl });
  }

  invalidate(key: string): void {
    this.cache.delete(key);
  }

  invalidateAll(): void {
    this.cache.clear();
  }
}

// Global caches for read-heavy data
const productsCache = new MemoryCache<Product[]>();
const videosCache = new MemoryCache<Video[]>();
const competitionsCache = new MemoryCache<Competition[]>();

export class DbStorage implements IStorage {
  private db;

  constructor() {
    if (!process.env.DATABASE_URL) {
      throw new Error("DATABASE_URL environment variable is required");
    }
    
    // Detect database type and use appropriate client
    const databaseUrl = process.env.DATABASE_URL;
    const isRenderPostgres = databaseUrl.includes('render.com') || databaseUrl.includes('frankfurt-postgres');
    const isNeonPostgres = databaseUrl.includes('neon.tech') || databaseUrl.includes('neon.') || process.env.NODE_ENV === 'development';
    
    if (isRenderPostgres) {
      // Use node-postgres for Render PostgreSQL
      console.log('🔗 Using node-postgres client for Render PostgreSQL');
      const pool = new Pool({
        connectionString: databaseUrl,
        ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
        max: 2, // Minimize connections
        idleTimeoutMillis: 10000, // Close idle clients after 10 seconds
        connectionTimeoutMillis: 5000, // 5 second timeout
        allowExitOnIdle: true, // Allow pool to close when idle
      });
      
      // Handle pool errors
      pool.on('error', (err) => {
        console.error('Unexpected database pool error:', err);
      });
      
      this.db = drizzleNode(pool);
    } else if (isNeonPostgres) {
      // Use Neon client with stateless HTTP connections
      // Each query is an independent HTTP request - no persistent connections
      console.log('🔗 Using Neon client with stateless HTTP connections');
      const sqlClient = neon(databaseUrl, {
        fetchOptions: {
          cache: 'no-store',
        },
      });
      this.db = drizzle(sqlClient);
    } else {
      // Default to Neon client with stateless connections
      console.log('🔗 Using default Neon client with stateless connections');
      const sqlClient = neon(databaseUrl, {
        fetchOptions: {
          cache: 'no-store',
        },
      });
      this.db = drizzle(sqlClient);
    }
    
    // Initialize with sample data if empty
    this.initializeSampleData();
  }

  private async initializeSampleData() {
    try {
      // Check if we already have data
      const existingReviews = await this.db.select().from(reviews).limit(1);
      
      // Only add sample data if database is empty
      if (existingReviews.length === 0) {
        const sampleReviews = [
          {
            id: randomUUID(),
            name: "Marcus Andersson",
            rating: 5,
            comment: "REWD is absolutely incredible! His beatbox skills are out of this world. Watching him perform live was an unforgettable experience.",
            approved: true,
            createdAt: new Date('2023-12-01'),
            updatedAt: new Date('2023-12-01')
          },
          {
            id: randomUUID(),
            name: "Sofia Johansson", 
            rating: 5,
            comment: "Best beatboxer in Sweden, hands down! REWD's performances always leave the crowd speechless. Pure talent and dedication.",
            approved: true,
            createdAt: new Date('2023-11-28'),
            updatedAt: new Date('2023-11-28')
          },
          {
            id: randomUUID(),
            name: "Erik Lindström",
            rating: 4,
            comment: "Amazing skills and stage presence. REWD knows how to work the crowd and deliver an unforgettable show every time.",
            approved: true,
            createdAt: new Date('2023-11-25'),
            updatedAt: new Date('2023-11-25')
          }
        ];
        
        await this.db.insert(reviews).values(sampleReviews);
      }

      // Product seeding removed - admin can add products manually via admin panel
    } catch (error) {
      console.log('Note: Could not initialize sample data (this is normal if data already exists)');
    }
  }

  async getUserById(id: string): Promise<User | undefined> {
    const result = await this.db.select().from(users).where(eq(users.id, id)).limit(1);
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    // Case-insensitive username lookup
    const result = await this.db.select().from(users)
      .where(sql`LOWER(${users.username}) = LOWER(${username})`)
      .limit(1);
    return result[0];
  }

  async createUser(user: InsertUser): Promise<User> {
    const result = await this.db.insert(users).values(user).returning();
    return result[0];
  }

  async getAllUsers(): Promise<User[]> {
    const result = await this.db.select().from(users);
    return result;
  }

  async deleteUser(id: string): Promise<boolean> {
    const result = await this.db.delete(users).where(eq(users.id, id));
    return result.rowCount !== null && result.rowCount > 0;
  }

  async updateUserAdmin(id: string, isAdmin: boolean): Promise<boolean> {
    const result = await this.db.update(users)
      .set({ isAdmin })
      .where(eq(users.id, id));
    return result.rowCount !== null && result.rowCount > 0;
  }

  async updateUserPassword(id: string, hashedPassword: string): Promise<boolean> {
    const result = await this.db.update(users)
      .set({ password: hashedPassword })
      .where(eq(users.id, id));
    return result.rowCount !== null && result.rowCount > 0;
  }

  async getReviews(): Promise<Review[]> {
    return await this.db.select().from(reviews)
      .where(eq(reviews.approved, true))
      .orderBy(reviews.createdAt);
  }

  async getPendingReviews(): Promise<Review[]> {
    return await this.db.select().from(reviews)
      .where(eq(reviews.approved, false))
      .orderBy(reviews.createdAt);
  }

  async createReview(review: InsertReview): Promise<Review> {
    const result = await this.db.insert(reviews).values(review).returning();
    return result[0];
  }

  async approveReview(id: string): Promise<Review | undefined> {
    const result = await this.db.update(reviews)
      .set({ approved: true })
      .where(eq(reviews.id, id))
      .returning();
    return result[0];
  }

  async unapproveReview(id: string): Promise<Review | undefined> {
    const result = await this.db.update(reviews)
      .set({ approved: false })
      .where(eq(reviews.id, id))
      .returning();
    return result[0];
  }

  async deleteReview(id: string): Promise<boolean> {
    const result = await this.db.delete(reviews)
      .where(eq(reviews.id, id))
      .returning();
    return result.length > 0;
  }

  async getMerchSignups(): Promise<MerchSignup[]> {
    return await this.db.select().from(merchSignups).orderBy(merchSignups.createdAt);
  }

  async createMerchSignup(signup: InsertMerchSignup): Promise<MerchSignup> {
    try {
      const result = await this.db.insert(merchSignups).values(signup).returning();
      return result[0];
    } catch (error: any) {
      if (error.code === '23505') { // PostgreSQL unique violation
        throw new Error("Email already signed up");
      }
      throw error;
    }
  }

  async deleteMerchSignup(id: string): Promise<boolean> {
    const result = await this.db.delete(merchSignups)
      .where(eq(merchSignups.id, id))
      .returning();
    return result.length > 0;
  }

  async getProducts(): Promise<Product[]> {
    // Check cache first
    const cached = productsCache.get('products');
    if (cached) {
      return cached;
    }
    
    const result = await this.db.select().from(products)
      .where(eq(products.available, true))
      .orderBy(asc(products.sortOrder));
    
    // Cache the result
    productsCache.set('products', result);
    return result;
  }

  async getProduct(id: string): Promise<Product | undefined> {
    const result = await this.db.select().from(products).where(eq(products.id, id)).limit(1);
    return result[0];
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const [product] = await this.db
      .insert(products)
      .values(insertProduct)
      .returning();
    // Invalidate cache
    productsCache.invalidate('products');
    return product;
  }

  async updateProduct(id: string, updateData: Partial<InsertProduct>): Promise<Product | undefined> {
    const [updated] = await this.db
      .update(products)
      .set({ ...updateData, updatedAt: new Date() })
      .where(eq(products.id, id))
      .returning();
    // Invalidate cache
    productsCache.invalidate('products');
    return updated;
  }

  async deleteProduct(id: string): Promise<boolean> {
    const result = await this.db.delete(products).where(eq(products.id, id));
    // Invalidate cache
    productsCache.invalidate('products');
    return result.rowCount !== null && result.rowCount > 0;
  }

  // Booking methods
  async getBookings(): Promise<Booking[]> {
    return await this.db.select().from(bookings).orderBy(bookings.createdAt);
  }

  async createBooking(booking: InsertBooking): Promise<Booking> {
    const result = await this.db.insert(bookings).values(booking).returning();
    return result[0];
  }

  async updateBookingStatus(id: string, status: string): Promise<Booking | undefined> {
    const result = await this.db.update(bookings)
      .set({ status })
      .where(eq(bookings.id, id))
      .returning();
    return result[0];
  }

  async markBookingsAsRead(ids: string[]): Promise<boolean> {
    if (ids.length === 0) return true;
    await this.db.update(bookings)
      .set({ isRead: true })
      .where(inArray(bookings.id, ids));
    return true;
  }

  async deleteBooking(id: string): Promise<boolean> {
    const result = await this.db.delete(bookings).where(eq(bookings.id, id));
    return result.rowCount !== null && result.rowCount > 0;
  }

  // Competition methods
  async getCompetitions(): Promise<Competition[]> {
    // Check cache first
    const cached = competitionsCache.get('competitions');
    if (cached) {
      return cached;
    }
    
    const result = await this.db.select().from(competitions).orderBy(asc(competitions.sortOrder));
    
    // Cache the result
    competitionsCache.set('competitions', result);
    return result;
  }

  async createCompetition(competition: InsertCompetition): Promise<Competition> {
    const result = await this.db.insert(competitions).values(competition).returning();
    // Invalidate cache
    competitionsCache.invalidate('competitions');
    return result[0];
  }

  async updateCompetition(id: string, updateData: Partial<InsertCompetition>): Promise<Competition | undefined> {
    const result = await this.db.update(competitions)
      .set(updateData)
      .where(eq(competitions.id, id))
      .returning();
    // Invalidate cache
    competitionsCache.invalidate('competitions');
    return result[0];
  }

  async deleteCompetition(id: string): Promise<boolean> {
    const result = await this.db.delete(competitions).where(eq(competitions.id, id));
    // Invalidate cache
    competitionsCache.invalidate('competitions');
    return result.rowCount !== null && result.rowCount > 0;
  }

  // Video methods
  async getVideos(): Promise<Video[]> {
    // Check cache first
    const cached = videosCache.get('videos');
    if (cached) {
      return cached;
    }
    
    const result = await this.db.select().from(videos).orderBy(asc(videos.sortOrder));
    
    // Cache the result
    videosCache.set('videos', result);
    return result;
  }

  async createVideo(video: InsertVideo): Promise<Video> {
    const result = await this.db.insert(videos).values(video).returning();
    // Invalidate cache
    videosCache.invalidate('videos');
    return result[0];
  }

  async updateVideo(id: string, updateData: Partial<InsertVideo>): Promise<Video | undefined> {
    const result = await this.db.update(videos)
      .set(updateData)
      .where(eq(videos.id, id))
      .returning();
    // Invalidate cache
    videosCache.invalidate('videos');
    return result[0];
  }

  async deleteVideo(id: string): Promise<boolean> {
    const result = await this.db.delete(videos).where(eq(videos.id, id));
    // Invalidate cache
    videosCache.invalidate('videos');
    return result.rowCount !== null && result.rowCount > 0;
  }

  // Visit tracking methods
  async createVisit(visit: InsertVisit): Promise<Visit> {
    const result = await this.db.insert(visits).values(visit).returning();
    return result[0];
  }

  async getVisitStats(): Promise<{
    totalVisits: number;
    uniqueVisitors: number;
    visitsByCountry: { country: string; count: number; countryCode: string | null }[];
    visitsByCity: { city: string; country: string; count: number }[];
    recentVisits: Visit[];
  }> {
    // Get all visits
    const allVisits = await this.db.select().from(visits);
    
    // Count unique IPs
    const uniqueIPs = new Set(allVisits.filter(v => v.ipAddress).map(v => v.ipAddress));
    
    // Group by country manually
    const countryMap = new Map<string, { count: number; countryCode: string | null }>();
    allVisits.forEach(visit => {
      const country = visit.country || 'Unknown';
      const existing = countryMap.get(country) || { count: 0, countryCode: visit.countryCode };
      countryMap.set(country, { count: existing.count + 1, countryCode: existing.countryCode });
    });
    
    const visitsByCountry = Array.from(countryMap.entries())
      .map(([country, data]) => ({ country, count: data.count, countryCode: data.countryCode }))
      .sort((a, b) => b.count - a.count);
    
    // Group by city
    const cityMap = new Map<string, { country: string; count: number }>();
    allVisits.forEach(visit => {
      if (visit.city) {
        const key = `${visit.city}, ${visit.country || 'Unknown'}`;
        const existing = cityMap.get(key) || { country: visit.country || 'Unknown', count: 0 };
        cityMap.set(key, { country: existing.country, count: existing.count + 1 });
      }
    });
    
    const visitsByCity = Array.from(cityMap.entries())
      .map(([city, data]) => ({ city, country: data.country, count: data.count }))
      .sort((a, b) => b.count - a.count);
    
    // Get recent visits
    const recentVisits = allVisits
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 50);
    
    return {
      totalVisits: allVisits.length,
      uniqueVisitors: uniqueIPs.size,
      visitsByCountry,
      visitsByCity,
      recentVisits,
    };
  }

  async createCartEvent(event: InsertCartEvent): Promise<CartEvent> {
    const result = await this.db.insert(cartEvents).values(event).returning();
    return result[0];
  }

  async getCartAnalytics(): Promise<{
    totalAddedToCart: number;
    uniqueSessions: number;
    popularProducts: { productId: string; productName: string; timesAdded: number }[];
    recentCartEvents: CartEvent[];
  }> {
    // Get all cart events
    const allEvents = await this.db.select().from(cartEvents);
    const addedEvents = allEvents.filter(e => e.action === 'added');
    
    // Count unique sessions
    const uniqueSessions = new Set(addedEvents.map(e => e.sessionId));
    
    // Count total items added
    const totalAddedToCart = addedEvents.reduce((sum, event) => sum + event.quantity, 0);
    
    // Group by product
    const productMap = new Map<string, number>();
    addedEvents.forEach(event => {
      const current = productMap.get(event.productId) || 0;
      productMap.set(event.productId, current + event.quantity);
    });
    
    // Get product names and sort by popularity
    const productsList = await this.db.select().from(products);
    const popularProducts = Array.from(productMap.entries()).map(([productId, timesAdded]) => {
      const product = productsList.find(p => p.id === productId);
      return {
        productId,
        productName: product?.name || 'Unknown Product',
        timesAdded,
      };
    });
    popularProducts.sort((a, b) => b.timesAdded - a.timesAdded);
    
    // Get recent events
    const recentCartEvents = allEvents
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 50);
    
    return {
      totalAddedToCart,
      uniqueSessions: uniqueSessions.size,
      popularProducts: popularProducts.slice(0, 10),
      recentCartEvents,
    };
  }

  // Daily quest methods
  async getDailyQuests(): Promise<DailyQuest[]> {
    console.log('🗂️ DB: Fetching all daily quests');
    const quests = await this.db.select().from(dailyQuests).orderBy(asc(dailyQuests.createdAt));
    console.log(`🗂️ DB: Found ${quests.length} total quests`);
    return quests;
  }

  async getDailyQuestsByUser(userId: string): Promise<DailyQuest[]> {
    console.log(`🗂️ DB: Fetching quests for user ${userId}`);
    const quests = await this.db
      .select()
      .from(dailyQuests)
      .where(eq(dailyQuests.userId, userId))
      .orderBy(asc(dailyQuests.createdAt));
    console.log(`🗂️ DB: Found ${quests.length} quests for user ${userId}`);
    return quests;
  }

  async getDailyQuestById(id: string): Promise<DailyQuest | undefined> {
    console.log(`🗂️ DB: Fetching quest ${id}`);
    const [quest] = await this.db
      .select()
      .from(dailyQuests)
      .where(eq(dailyQuests.id, id));
    console.log(`🗂️ DB: Quest ${id} ${quest ? 'found' : 'not found'}`);
    return quest;
  }

  async createDailyQuest(quest: InsertDailyQuest): Promise<DailyQuest> {
    console.log(`💾 DB: Creating quest "${quest.title}" for user ${quest.userId}`);
    const [newQuest] = await this.db.insert(dailyQuests).values(quest).returning();
    console.log(`💾 DB: Quest created with ID ${newQuest.id}`);
    return newQuest;
  }

  async updateDailyQuest(id: string, questUpdate: Partial<DailyQuest>): Promise<DailyQuest | undefined> {
    console.log(`📝 DB: Updating quest ${id}`, questUpdate);
    const [updated] = await this.db
      .update(dailyQuests)
      .set({ ...questUpdate, updatedAt: new Date() })
      .where(eq(dailyQuests.id, id))
      .returning();
    console.log(`📝 DB: Quest ${id} ${updated ? 'updated successfully' : 'not found'}`);
    return updated;
  }

  async deleteDailyQuest(id: string): Promise<boolean> {
    console.log(`🗑️ DB: Deleting quest ${id}`);
    const result = await this.db.delete(dailyQuests).where(eq(dailyQuests.id, id));
    const deleted = result.rowCount !== null && result.rowCount > 0;
    console.log(`🗑️ DB: Quest ${id} ${deleted ? 'deleted' : 'not found'}`);
    return deleted;
  }

  async createRecurringQuest(quest: InsertDailyQuest): Promise<DailyQuest> {
    console.log(`🔄 DB: Creating recurring quest template and first instance for "${quest.title}"`);
    
    const { calculateNextOccurrence } = await import('./recurrence-utils');
    
    // Calculate next occurrence
    const nextOccurrence = calculateNextOccurrence(
      quest.recurrenceType || 'none',
      quest.recurrenceDay || null,
      quest.timezoneOffset || 0
    );
    
    // Note: Neon HTTP driver doesn't support transactions, so we use sequential operations
    // Create template
    const [template] = await this.db.insert(dailyQuests).values({
      ...quest,
      status: 'template',
      isTemplate: true,
      nextOccurrence,
    }).returning();
    
    console.log(`📝 DB: Created template with ID ${template.id}, next occurrence: ${nextOccurrence.toISOString()}`);
    
    // Create first instance
    const [firstInstance] = await this.db.insert(dailyQuests).values({
      ...quest,
      parentTemplateId: template.id,
      status: 'pending',
      isTemplate: false,
      recurrenceType: 'none',
      nextOccurrence: null,
      currentProgress: 0,
    }).returning();
    
    console.log(`✅ DB: Created first instance with ID ${firstInstance.id}`);
    
    return firstInstance;
  }

  async deleteRecurringQuestTemplate(templateId: string): Promise<boolean> {
    console.log(`🗑️ DB: Deleting recurring quest template ${templateId} and all pending instances`);
    
    // Note: Neon HTTP driver doesn't support transactions, so we use sequential operations
    // Delete all pending instances
    const instancesResult = await this.db
      .delete(dailyQuests)
      .where(eq(dailyQuests.parentTemplateId, templateId));
    
    console.log(`🗑️ DB: Deleted ${instancesResult.rowCount || 0} pending instances`);
    
    // Delete the template
    const templateResult = await this.db
      .delete(dailyQuests)
      .where(eq(dailyQuests.id, templateId));
    
    const deleted = templateResult.rowCount !== null && templateResult.rowCount > 0;
    console.log(`🗑️ DB: Template ${templateId} ${deleted ? 'deleted' : 'not found'}`);
    
    return deleted;
  }

  async deleteQuestInstancesByTemplateId(templateId: string): Promise<number> {
    console.log(`🗑️ DB: Deleting pending instances for template ${templateId}`);
    
    const result = await this.db
      .delete(dailyQuests)
      .where(eq(dailyQuests.parentTemplateId, templateId));
    
    const count = result.rowCount || 0;
    console.log(`🗑️ DB: Deleted ${count} pending instances`);
    
    return count;
  }

  async createPushSubscription(subscription: InsertPushSubscription): Promise<PushSubscription> {
    const [newSubscription] = await this.db.insert(pushSubscriptions).values(subscription).returning();
    return newSubscription!;
  }

  async deletePushSubscriptionByEndpoint(endpoint: string): Promise<boolean> {
    const result = await this.db.delete(pushSubscriptions).where(eq(pushSubscriptions.endpoint, endpoint));
    return result.rowCount !== null && result.rowCount > 0;
  }

  async getAllPushSubscriptions(): Promise<PushSubscription[]> {
    const subs = await this.db.select().from(pushSubscriptions);
    return subs;
  }

  async getPushSubscriptionByEndpoint(endpoint: string): Promise<PushSubscription | null> {
    const [sub] = await this.db.select().from(pushSubscriptions).where(eq(pushSubscriptions.endpoint, endpoint));
    return sub || null;
  }

  async updatePushSubscription(endpoint: string, updates: Partial<PushSubscription>): Promise<PushSubscription | null> {
    const [updated] = await this.db
      .update(pushSubscriptions)
      .set(updates)
      .where(eq(pushSubscriptions.endpoint, endpoint))
      .returning();
    return updated || null;
  }

  async getAdminChatMessages(limit: number = 50): Promise<AdminChatMessage[]> {
    const messages = await this.db
      .select()
      .from(adminChatMessages)
      .orderBy(desc(adminChatMessages.createdAt))
      .limit(limit);
    return messages.reverse();
  }

  async createAdminChatMessage(message: InsertAdminChatMessage): Promise<AdminChatMessage> {
    const [newMessage] = await this.db
      .insert(adminChatMessages)
      .values(message)
      .returning();
    return newMessage!;
  }
}