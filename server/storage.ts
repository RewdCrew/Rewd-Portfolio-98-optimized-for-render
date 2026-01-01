import { 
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
import { randomUUID } from "crypto";

// Internal type for creating daily quests with system-managed fields
type RecurringQuestCreate = InsertDailyQuest & Partial<Pick<DailyQuest, 
  'status' | 'parentTemplateId' | 'currentProgress' | 'nextOccurrence' | 'isTemplate'
>>;

export interface IStorage {
  getUserById(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getAllUsers(): Promise<User[]>;
  deleteUser(id: string): Promise<boolean>;
  updateUserAdmin(id: string, isAdmin: boolean): Promise<boolean>;
  updateUserPassword(id: string, hashedPassword: string): Promise<boolean>;
  
  // Review methods
  getReviews(): Promise<Review[]>;
  getPendingReviews(): Promise<Review[]>;
  createReview(review: InsertReview): Promise<Review>;
  approveReview(id: string): Promise<Review | undefined>;
  unapproveReview(id: string): Promise<Review | undefined>;
  deleteReview(id: string): Promise<boolean>;
  
  // Merch signup methods
  getMerchSignups(): Promise<MerchSignup[]>;
  createMerchSignup(signup: InsertMerchSignup): Promise<MerchSignup>;
  deleteMerchSignup(id: string): Promise<boolean>;
  
  // Product methods
  getProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product | undefined>;
  deleteProduct(id: string): Promise<boolean>;

  // Booking methods
  getBookings(): Promise<Booking[]>;
  createBooking(booking: InsertBooking): Promise<Booking>;
  updateBookingStatus(id: string, status: string): Promise<Booking | undefined>;
  markBookingsAsRead(ids: string[]): Promise<boolean>;
  deleteBooking(id: string): Promise<boolean>;

  // Competition methods
  getCompetitions(): Promise<Competition[]>;
  createCompetition(competition: InsertCompetition): Promise<Competition>;
  updateCompetition(id: string, competition: Partial<InsertCompetition>): Promise<Competition | undefined>;
  deleteCompetition(id: string): Promise<boolean>;

  // Video methods
  getVideos(): Promise<Video[]>;
  createVideo(video: InsertVideo): Promise<Video>;
  updateVideo(id: string, video: Partial<InsertVideo>): Promise<Video | undefined>;
  deleteVideo(id: string): Promise<boolean>;

  // Visit tracking methods
  createVisit(visit: InsertVisit): Promise<Visit>;
  getVisitStats(): Promise<{
    totalVisits: number;
    uniqueVisitors: number;
    visitsByCountry: { country: string; count: number; countryCode: string | null }[];
    visitsByCity: { city: string; country: string; count: number }[];
    recentVisits: Visit[];
  }>;

  // Cart tracking methods
  createCartEvent(event: InsertCartEvent): Promise<CartEvent>;
  getCartAnalytics(): Promise<{
    totalAddedToCart: number;
    uniqueSessions: number;
    popularProducts: { productId: string; productName: string; timesAdded: number }[];
    recentCartEvents: CartEvent[];
  }>;

  // Daily quest methods
  getDailyQuests(): Promise<DailyQuest[]>;
  getDailyQuestsByUser(userId: string): Promise<DailyQuest[]>;
  getDailyQuestById(id: string): Promise<DailyQuest | undefined>;
  createDailyQuest(quest: InsertDailyQuest): Promise<DailyQuest>;
  updateDailyQuest(id: string, quest: Partial<DailyQuest>): Promise<DailyQuest | undefined>;
  deleteDailyQuest(id: string): Promise<boolean>;
  
  // Recurring quest template methods
  createRecurringQuest(quest: InsertDailyQuest): Promise<DailyQuest>;
  deleteRecurringQuestTemplate(templateId: string): Promise<boolean>;
  deleteQuestInstancesByTemplateId(templateId: string): Promise<number>;

  // Push subscription methods
  createPushSubscription(subscription: InsertPushSubscription): Promise<PushSubscription>;
  deletePushSubscriptionByEndpoint(endpoint: string): Promise<boolean>;
  getAllPushSubscriptions(): Promise<PushSubscription[]>;
  getPushSubscriptionByEndpoint(endpoint: string): Promise<PushSubscription | null>;
  updatePushSubscription(endpoint: string, updates: Partial<PushSubscription>): Promise<PushSubscription | null>;

  // Admin chat methods
  getAdminChatMessages(limit?: number): Promise<AdminChatMessage[]>;
  createAdminChatMessage(message: InsertAdminChatMessage): Promise<AdminChatMessage>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private reviews: Map<string, Review>;
  private merchSignups: Map<string, MerchSignup>;
  private products: Map<string, Product>;
  private bookings: Map<string, Booking>;
  private competitions: Map<string, Competition>;
  private videos: Map<string, Video>;
  private visits: Map<string, Visit>;
  private cartEvents: Map<string, CartEvent>;
  private dailyQuests: Map<string, DailyQuest>;

  constructor() {
    this.users = new Map();
    this.reviews = new Map();
    this.merchSignups = new Map();
    this.products = new Map();
    this.bookings = new Map();
    this.competitions = new Map();
    this.videos = new Map();
    this.visits = new Map();
    this.cartEvents = new Map();
    this.dailyQuests = new Map();
    console.log('📦 Memory storage initialized - data will persist during app runtime');
    this.initializeSampleData();
  }

  private initializeSampleData() {
    // Add sample competitions
    const sampleCompetitions: Competition[] = [
      {
        id: randomUUID(),
        title: 'Swedish Beatbox Championship 2023',
        location: 'Stockholm, Sweden',
        date: new Date('2023-06-15'),
        result: 'Winner',
        description: 'The pinnacle of Swedish beatboxing talent, where REWD claimed the national title with an innovative performance blending traditional techniques with modern hip-hop elements.',
        videoUrl: 'https://youtube.com/watch?v=dQw4w9WgXcQ',
        imageUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=600&fit=crop',
        category: 'national',
        sortOrder: 1,
        featured: true,
      },
      {
        id: randomUUID(),
        title: 'Grand Beatbox Battle 2022',
        location: 'Basel, Switzerland',
        date: new Date('2022-08-20'),
        result: 'Semifinalist',
        description: 'Competing against the world\'s elite beatboxers, REWD reached the semifinals with remarkable performances that showcased technical mastery and creative innovation.',
        videoUrl: 'https://youtube.com/watch?v=dQw4w9WgXcQ',
        imageUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=600&fit=crop&sat=-20',
        category: 'international',
        sortOrder: 2,
        featured: true,
      },
      {
        id: randomUUID(),
        title: 'Beatbox Battle World Championship 2021',
        location: 'Berlin, Germany',
        date: new Date('2021-10-10'),
        result: 'World Champion',
        description: 'A historic victory that put REWD on the global beatbox map, demonstrating exceptional skill and stage presence in the most prestigious competition.',
        videoUrl: null,
        imageUrl: null,
        category: 'international',
        sortOrder: 3,
        featured: true,
      },
      {
        id: randomUUID(),
        title: 'Nordic Beatbox Battle 2022',
        location: 'Oslo, Norway',
        date: new Date('2022-03-12'),
        result: 'Runner-up',
        description: 'A strong showing against Nordic competitors.',
        videoUrl: null,
        imageUrl: null,
        category: 'national',
        sortOrder: 4,
        featured: false,
      },
    ];

    sampleCompetitions.forEach(comp => this.competitions.set(comp.id, comp));

    // Add sample videos
    const sampleVideos: Video[] = [
      {
        id: randomUUID(),
        title: 'World Championship Performance',
        description: 'REWD\'s incredible performance showcasing technical mastery and innovative beatbox techniques.',
        youtubeId: 'mcz21B1MCrw',
        category: 'performance',
        thumbnailUrl: null,
        duration: null,
        featured: true,
        sortOrder: 1,
        createdAt: new Date('2023-06-16'),
      },
      {
        id: randomUUID(),
        title: 'Epic Beatbox Battle',
        description: 'An intense beatbox battle featuring REWD\'s signature style and crowd-pleasing performances.',
        youtubeId: '_9OOHZP5kTk',
        category: 'performance',
        thumbnailUrl: null,
        duration: null,
        featured: true,
        sortOrder: 2,
        createdAt: new Date('2023-05-10'),
      },
      {
        id: randomUUID(),
        title: 'Championship Final Showcase',
        description: 'REWD\'s championship-winning performance demonstrating world-class beatbox skills.',
        youtubeId: 'pH_QeAJb2kc',
        category: 'performance',
        thumbnailUrl: null,
        duration: null,
        featured: true,
        sortOrder: 3,
        createdAt: new Date('2023-04-22'),
      },
      {
        id: randomUUID(),
        title: 'Professional Competition Performance',
        description: 'A masterful display of beatbox artistry and technical innovation in professional competition.',
        youtubeId: '8OXwmfHjGqM',
        category: 'performance',
        thumbnailUrl: null,
        duration: null,
        featured: true,
        sortOrder: 4,
        createdAt: new Date('2023-03-15'),
      },
      {
        id: randomUUID(),
        title: 'International Battle Highlight',
        description: 'Highlights from REWD\'s international beatbox battle performances.',
        youtubeId: 'DD56wfAnMx8',
        category: 'performance',
        thumbnailUrl: null,
        duration: null,
        featured: true,
        sortOrder: 5,
        createdAt: new Date('2023-02-10'),
      },
    ];

    sampleVideos.forEach(video => this.videos.set(video.id, video));
  }

  async getUserById(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id,
      isAdmin: false
    };
    this.users.set(id, user);
    return user;
  }

  async getAllUsers(): Promise<User[]> {
    return Array.from(this.users.values());
  }

  async deleteUser(id: string): Promise<boolean> {
    return this.users.delete(id);
  }

  async updateUserAdmin(id: string, isAdmin: boolean): Promise<boolean> {
    const user = this.users.get(id);
    if (!user) return false;
    user.isAdmin = isAdmin;
    this.users.set(id, user);
    return true;
  }

  async updateUserPassword(id: string, hashedPassword: string): Promise<boolean> {
    const user = this.users.get(id);
    if (!user) return false;
    user.password = hashedPassword;
    this.users.set(id, user);
    return true;
  }

  async getReviews(): Promise<Review[]> {
    return Array.from(this.reviews.values())
      .filter(review => review.approved)
      .sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
  }

  async getPendingReviews(): Promise<Review[]> {
    return Array.from(this.reviews.values())
      .filter(review => !review.approved)
      .sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
  }

  async createReview(insertReview: InsertReview): Promise<Review> {
    const id = randomUUID();
    const review: Review = {
      ...insertReview,
      id,
      approved: false,
      createdAt: new Date(),
    };
    this.reviews.set(id, review);
    return review;
  }

  async approveReview(id: string): Promise<Review | undefined> {
    const review = this.reviews.get(id);
    if (review) {
      const approvedReview = { ...review, approved: true };
      this.reviews.set(id, approvedReview);
      return approvedReview;
    }
    return undefined;
  }

  async unapproveReview(id: string): Promise<Review | undefined> {
    const review = this.reviews.get(id);
    if (review) {
      const unapprovedReview = { ...review, approved: false };
      this.reviews.set(id, unapprovedReview);
      return unapprovedReview;
    }
    return undefined;
  }

  async deleteReview(id: string): Promise<boolean> {
    return this.reviews.delete(id);
  }

  async getMerchSignups(): Promise<MerchSignup[]> {
    return Array.from(this.merchSignups.values());
  }

  async createMerchSignup(insertSignup: InsertMerchSignup): Promise<MerchSignup> {
    // Check if email already exists
    const existing = Array.from(this.merchSignups.values()).find(
      signup => signup.email === insertSignup.email
    );
    
    if (existing) {
      throw new Error("Email already signed up");
    }

    const id = randomUUID();
    const signup: MerchSignup = {
      id,
      email: insertSignup.email,
      createdAt: new Date(),
    };
    this.merchSignups.set(id, signup);
    return signup;
  }

  async deleteMerchSignup(id: string): Promise<boolean> {
    return this.merchSignups.delete(id);
  }

  async getProducts(): Promise<Product[]> {
    return Array.from(this.products.values())
      .filter(product => product.available)
      .sort((a, b) => a.sortOrder - b.sortOrder);
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const now = new Date();
    const product: Product = { 
      ...insertProduct,
      currency: insertProduct.currency || 'SEK',
      imageUrl: insertProduct.imageUrl || null,
      available: insertProduct.available ?? true,
      sortOrder: insertProduct.sortOrder ?? 0,
      id,
      createdAt: now,
      updatedAt: now,
    };
    this.products.set(id, product);
    return product;
  }

  async updateProduct(id: string, updateData: Partial<InsertProduct>): Promise<Product | undefined> {
    const existing = this.products.get(id);
    if (!existing) {
      return undefined;
    }

    const updated: Product = {
      ...existing,
      ...updateData,
      updatedAt: new Date(),
    };
    this.products.set(id, updated);
    return updated;
  }

  async deleteProduct(id: string): Promise<boolean> {
    return this.products.delete(id);
  }

  // Booking methods
  async getBookings(): Promise<Booking[]> {
    return Array.from(this.bookings.values())
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  async createBooking(insertBooking: InsertBooking): Promise<Booking> {
    const id = randomUUID();
    const booking: Booking = {
      ...insertBooking,
      id,
      status: 'pending',
      isRead: false,
      phone: insertBooking.phone ?? null,
      description: insertBooking.description ?? null,
      budget: insertBooking.budget ?? null,
      createdAt: new Date(),
    };
    this.bookings.set(id, booking);
    return booking;
  }

  async updateBookingStatus(id: string, status: string): Promise<Booking | undefined> {
    const existing = this.bookings.get(id);
    if (!existing) {
      return undefined;
    }

    const updated: Booking = {
      ...existing,
      status,
    };
    this.bookings.set(id, updated);
    return updated;
  }

  async markBookingsAsRead(ids: string[]): Promise<boolean> {
    ids.forEach(id => {
      const existing = this.bookings.get(id);
      if (existing) {
        const updated: Booking = {
          ...existing,
          isRead: true,
        };
        this.bookings.set(id, updated);
      }
    });
    return true;
  }

  async deleteBooking(id: string): Promise<boolean> {
    return this.bookings.delete(id);
  }

  // Competition methods
  async getCompetitions(): Promise<Competition[]> {
    return Array.from(this.competitions.values())
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }

  async createCompetition(insertCompetition: InsertCompetition): Promise<Competition> {
    const id = randomUUID();
    const competition: Competition = {
      ...insertCompetition,
      id,
      description: insertCompetition.description ?? null,
      videoUrl: insertCompetition.videoUrl ?? null,
      imageUrl: insertCompetition.imageUrl ?? null,
      sortOrder: insertCompetition.sortOrder ?? 0,
      featured: insertCompetition.featured ?? false,
    };
    this.competitions.set(id, competition);
    return competition;
  }

  async updateCompetition(id: string, updateData: Partial<InsertCompetition>): Promise<Competition | undefined> {
    const existing = this.competitions.get(id);
    if (!existing) {
      return undefined;
    }

    const updated: Competition = {
      ...existing,
      ...updateData,
    };
    this.competitions.set(id, updated);
    return updated;
  }

  async deleteCompetition(id: string): Promise<boolean> {
    return this.competitions.delete(id);
  }

  // Video methods
  async getVideos(): Promise<Video[]> {
    return Array.from(this.videos.values())
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  async createVideo(insertVideo: InsertVideo): Promise<Video> {
    const id = randomUUID();
    const now = new Date();
    const video: Video = {
      ...insertVideo,
      id,
      description: insertVideo.description ?? null,
      thumbnailUrl: insertVideo.thumbnailUrl ?? null,
      duration: insertVideo.duration ?? null,
      sortOrder: insertVideo.sortOrder ?? 0,
      featured: insertVideo.featured ?? false,
      createdAt: now,
    };
    this.videos.set(id, video);
    return video;
  }

  async updateVideo(id: string, updateData: Partial<InsertVideo>): Promise<Video | undefined> {
    const existing = this.videos.get(id);
    if (!existing) {
      return undefined;
    }

    const updated: Video = {
      ...existing,
      ...updateData,
    };
    this.videos.set(id, updated);
    return updated;
  }

  async deleteVideo(id: string): Promise<boolean> {
    return this.videos.delete(id);
  }

  // Visit tracking methods
  async createVisit(insertVisit: InsertVisit): Promise<Visit> {
    const id = randomUUID();
    const now = new Date();
    const visit: Visit = {
      ...insertVisit,
      id,
      ipAddress: insertVisit.ipAddress ?? null,
      country: insertVisit.country ?? null,
      countryCode: insertVisit.countryCode ?? null,
      city: insertVisit.city ?? null,
      userAgent: insertVisit.userAgent ?? null,
      createdAt: now,
    };
    this.visits.set(id, visit);
    return visit;
  }

  async getVisitStats(): Promise<{
    totalVisits: number;
    uniqueVisitors: number;
    visitsByCountry: { country: string; count: number; countryCode: string | null }[];
    visitsByCity: { city: string; country: string; count: number }[];
    recentVisits: Visit[];
  }> {
    const allVisits = Array.from(this.visits.values());
    
    // Count unique IPs
    const uniqueIPs = new Set(allVisits.filter(v => v.ipAddress).map(v => v.ipAddress));
    
    // Group by country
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
    
    // Get recent visits (last 50)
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
    const id = randomUUID();
    const cartEvent: CartEvent = {
      id,
      ...event,
      quantity: event.quantity ?? 1,
      createdAt: new Date(),
    };
    this.cartEvents.set(id, cartEvent);
    return cartEvent;
  }

  async getCartAnalytics(): Promise<{
    totalAddedToCart: number;
    uniqueSessions: number;
    popularProducts: { productId: string; productName: string; timesAdded: number }[];
    recentCartEvents: CartEvent[];
  }> {
    const allEvents = Array.from(this.cartEvents.values());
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
    const popularProducts = await Promise.all(
      Array.from(productMap.entries()).map(async ([productId, timesAdded]) => {
        const product = await this.getProduct(productId);
        return {
          productId,
          productName: product?.name || 'Unknown Product',
          timesAdded,
        };
      })
    );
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
    const quests = Array.from(this.dailyQuests.values());
    return quests.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
  }

  async getDailyQuestsByUser(userId: string): Promise<DailyQuest[]> {
    const quests = Array.from(this.dailyQuests.values()).filter(q => q.userId === userId);
    return quests.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
  }

  async getDailyQuestById(id: string): Promise<DailyQuest | undefined> {
    return this.dailyQuests.get(id);
  }

  async createDailyQuest(quest: InsertDailyQuest | RecurringQuestCreate): Promise<DailyQuest> {
    const newQuest: DailyQuest = {
      id: randomUUID(),
      userId: quest.userId,
      parentTemplateId: ('parentTemplateId' in quest ? quest.parentTemplateId : null) ?? null,
      title: quest.title,
      notes: quest.notes ?? null,
      targetAmount: quest.targetAmount ?? null,
      currentProgress: ('currentProgress' in quest ? quest.currentProgress : 0) ?? 0,
      status: ('status' in quest ? quest.status : 'pending') ?? 'pending',
      completedAt: null,
      recurrenceType: quest.recurrenceType ?? 'none',
      recurrenceDay: quest.recurrenceDay ?? null,
      nextOccurrence: ('nextOccurrence' in quest ? quest.nextOccurrence : null) ?? null,
      isTemplate: ('isTemplate' in quest ? quest.isTemplate : false) ?? false,
      timezoneOffset: quest.timezoneOffset ?? 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.dailyQuests.set(newQuest.id, newQuest);
    return newQuest;
  }

  async updateDailyQuest(id: string, questUpdate: Partial<DailyQuest>): Promise<DailyQuest | undefined> {
    const quest = this.dailyQuests.get(id);
    if (!quest) return undefined;

    const updatedQuest: DailyQuest = {
      ...quest,
      ...questUpdate,
      id: quest.id,
      updatedAt: new Date(),
    };

    this.dailyQuests.set(id, updatedQuest);
    return updatedQuest;
  }

  async deleteDailyQuest(id: string): Promise<boolean> {
    return this.dailyQuests.delete(id);
  }

  async createRecurringQuest(quest: InsertDailyQuest): Promise<DailyQuest> {
    // For MemStorage, we'll just create template and instance sequentially
    // (in-memory data doesn't need transactions)
    const { calculateNextOccurrence } = await import('./recurrence-utils');
    
    // Calculate next occurrence
    const nextOccurrence = calculateNextOccurrence(
      quest.recurrenceType || 'none',
      quest.recurrenceDay || null,
      quest.timezoneOffset || 0
    );
    
    // Create template
    const template = await this.createDailyQuest({
      ...quest,
      status: 'template',
      isTemplate: true,
      nextOccurrence,
    });
    
    // Create first instance
    const instance = await this.createDailyQuest({
      ...quest,
      parentTemplateId: template.id,
      status: 'pending',
      isTemplate: false,
      recurrenceType: 'none',
      nextOccurrence: null,
      currentProgress: 0,
    });
    
    return instance;
  }

  async deleteRecurringQuestTemplate(templateId: string): Promise<boolean> {
    // Delete all pending instances
    await this.deleteQuestInstancesByTemplateId(templateId);
    
    // Delete the template
    return this.dailyQuests.delete(templateId);
  }

  async deleteQuestInstancesByTemplateId(templateId: string): Promise<number> {
    let deletedCount = 0;
    const instancesToDelete: string[] = [];
    
    for (const [id, quest] of Array.from(this.dailyQuests.entries())) {
      if (quest.parentTemplateId === templateId && quest.status === 'pending') {
        instancesToDelete.push(id);
      }
    }
    
    for (const id of instancesToDelete) {
      if (this.dailyQuests.delete(id)) {
        deletedCount++;
      }
    }
    
    return deletedCount;
  }

  async createPushSubscription(subscription: InsertPushSubscription): Promise<PushSubscription> {
    const newSubscription: PushSubscription = {
      id: randomUUID(),
      userId: subscription.userId,
      endpoint: subscription.endpoint,
      p256dh: subscription.p256dh,
      auth: subscription.auth,
      userAgent: subscription.userAgent || null,
      notificationTime: subscription.notificationTime || '09:00',
      timezoneOffset: subscription.timezoneOffset ?? 0,
      enabled: subscription.enabled ?? true,
      createdAt: new Date(),
    };
    // Note: MemStorage doesn't actually persist push subscriptions
    return newSubscription;
  }

  async deletePushSubscriptionByEndpoint(endpoint: string): Promise<boolean> {
    // Note: MemStorage doesn't actually persist push subscriptions
    return true;
  }

  async getAllPushSubscriptions(): Promise<PushSubscription[]> {
    // Note: MemStorage doesn't actually persist push subscriptions
    return [];
  }

  async getPushSubscriptionByEndpoint(endpoint: string): Promise<PushSubscription | null> {
    // Note: MemStorage doesn't actually persist push subscriptions
    return null;
  }

  async updatePushSubscription(endpoint: string, updates: Partial<PushSubscription>): Promise<PushSubscription | null> {
    // Note: MemStorage doesn't actually persist push subscriptions
    return null;
  }

  async getAdminChatMessages(limit: number = 50): Promise<AdminChatMessage[]> {
    // Note: MemStorage doesn't persist chat messages
    return [];
  }

  async createAdminChatMessage(message: InsertAdminChatMessage): Promise<AdminChatMessage> {
    // Note: MemStorage doesn't persist chat messages
    return {
      id: randomUUID(),
      senderId: message.senderId,
      senderUsername: message.senderUsername,
      message: message.message,
      createdAt: new Date(),
    };
  }
}

// Use database storage if DATABASE_URL is available, otherwise use memory storage
import { DbStorage } from './db-storage';

// Initialize storage - will be set by useDbStorage() or fallback to MemStorage
export let storage: IStorage;

// FORCE database storage only - no memory fallback
export function initializeStorage() {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is required - no fallback storage allowed');
  }
  storage = new DbStorage();
  console.log('✅ FORCED database storage initialization');
  return true;
}

// Function to switch to database storage when connection is successful
export function useDbStorage() {
  console.log('🔄 FORCING database storage switch...');
  storage = new DbStorage();
  console.log('✅ FORCED database storage switch');
  console.log('🔍 Storage type check:', storage.constructor.name);
  console.log('🔍 Testing storage with getVideos...');
  
  // Test the storage immediately
  storage.getVideos().then(videos => {
    console.log('🔍 IMMEDIATE STORAGE TEST - video count:', videos.length);
    console.log('🔍 IMMEDIATE STORAGE TEST - first video ID:', videos[0]?.youtubeId);
  }).catch(err => {
    console.log('🔍 IMMEDIATE STORAGE TEST FAILED:', err);
  });
  
  return true;
}

// Initialize storage immediately
initializeStorage();
