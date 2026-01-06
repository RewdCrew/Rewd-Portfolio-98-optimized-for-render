import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, boolean, decimal } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const reviews = pgTable("reviews", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  rating: integer("rating").notNull(),
  comment: text("comment").notNull(),
  approved: boolean("approved").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const merchSignups = pgTable("merch_signups", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const products = pgTable("products", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description").notNull(),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  currency: text("currency").notNull().default("SEK"),
  imageUrl: text("image_url"),
  available: boolean("available").default(true).notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertReviewSchema = createInsertSchema(reviews).omit({
  id: true,
  approved: true,
  createdAt: true,
});

export const insertMerchSignupSchema = createInsertSchema(merchSignups).omit({
  id: true,
  createdAt: true,
});

export const insertProductSchema = createInsertSchema(products).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertReview = z.infer<typeof insertReviewSchema>;
export type Review = typeof reviews.$inferSelect;
export type InsertMerchSignup = z.infer<typeof insertMerchSignupSchema>;
export type MerchSignup = typeof merchSignups.$inferSelect;
export type InsertProduct = z.infer<typeof insertProductSchema>;
export type Product = typeof products.$inferSelect;

// Keep existing user schema
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  isAdmin: boolean("is_admin").default(false).notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Booking system schema
export const bookings = pgTable("bookings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  eventType: text("event_type").notNull(), // private, corporate, festival, etc.
  eventDate: timestamp("event_date").notNull(),
  duration: integer("duration").notNull(), // minutes
  location: text("location").notNull(),
  description: text("description"),
  budget: decimal("budget", { precision: 10, scale: 2 }),
  status: text("status").notNull().default("pending"), // pending, confirmed, cancelled
  isRead: boolean("is_read").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Competition timeline schema
export const competitions = pgTable("competitions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  location: text("location").notNull(),
  date: timestamp("date").notNull(),
  result: text("result").notNull(), // winner, runner-up, semifinalist, etc.
  description: text("description"),
  videoUrl: text("video_url"),
  imageUrl: text("image_url"),
  category: text("category").notNull(), // national, international, online, etc.
  sortOrder: integer("sort_order").default(0).notNull(),
  featured: boolean("featured").default(false).notNull(),
});

// Video showcase schema
export const videos = pgTable("videos", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description"),
  youtubeId: text("youtube_id").notNull(),
  category: text("category").notNull(), // performance, tutorial, behind-scenes, etc.
  thumbnailUrl: text("thumbnail_url"),
  duration: text("duration"), // e.g., "3:45"
  featured: boolean("featured").default(false).notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertBookingSchema = createInsertSchema(bookings).omit({
  id: true,
  status: true,
  createdAt: true,
});

export const insertCompetitionSchema = createInsertSchema(competitions).omit({
  id: true,
});

export const insertVideoSchema = createInsertSchema(videos).omit({
  id: true,
  createdAt: true,
});

// Visitor tracking schema
export const visits = pgTable("visits", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  ipAddress: text("ip_address"),
  country: text("country"),
  countryCode: text("country_code"),
  city: text("city"),
  userAgent: text("user_agent"),
  path: text("path").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertVisitSchema = createInsertSchema(visits).omit({
  id: true,
  createdAt: true,
});

// Cart tracking schema
export const cartEvents = pgTable("cart_events", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  productId: varchar("product_id").notNull().references(() => products.id),
  sessionId: text("session_id").notNull(), // browser session ID
  action: text("action").notNull(), // "added", "removed"
  quantity: integer("quantity").default(1).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertCartEventSchema = createInsertSchema(cartEvents).omit({
  id: true,
  createdAt: true,
});

export type InsertBooking = z.infer<typeof insertBookingSchema>;
export type Booking = typeof bookings.$inferSelect;
export type InsertCompetition = z.infer<typeof insertCompetitionSchema>;
export type Competition = typeof competitions.$inferSelect;
export type InsertVideo = z.infer<typeof insertVideoSchema>;
export type Video = typeof videos.$inferSelect;
export type InsertVisit = z.infer<typeof insertVisitSchema>;
export type Visit = typeof visits.$inferSelect;
export type InsertCartEvent = z.infer<typeof insertCartEventSchema>;
export type CartEvent = typeof cartEvents.$inferSelect;

// Daily quests schema (Solo Leveling-inspired personal task tracker)
export const dailyQuests = pgTable("daily_quests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  parentTemplateId: varchar("parent_template_id"), // Links instances to their template
  title: text("title").notNull(),
  notes: text("notes"),
  status: text("status").notNull().default("pending"), // "pending" | "completed" | "template"
  targetAmount: integer("target_amount"), // e.g., 100 push-ups
  currentProgress: integer("current_progress").default(0), // e.g., 50 push-ups done
  completedAt: timestamp("completed_at"),
  recurrenceType: text("recurrence_type").default("none"), // "none" | "daily" | "weekly" | "monthly"
  recurrenceDay: integer("recurrence_day"), // For weekly: 0-6 (Sun-Sat), For monthly: 1-31
  timezoneOffset: integer("timezone_offset").default(0), // User's timezone offset in minutes from UTC
  nextOccurrence: timestamp("next_occurrence", { withTimezone: true }), // When to create the next instance (UTC)
  isTemplate: boolean("is_template").default(false), // true = recurring template, false = actual instance
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertDailyQuestSchema = createInsertSchema(dailyQuests).omit({
  id: true,
  status: true,
  parentTemplateId: true,
  currentProgress: true,
  completedAt: true,
  nextOccurrence: true,
  isTemplate: true,
  createdAt: true,
  updatedAt: true,
}).extend({
  targetAmount: z.number().int().positive().nullable().optional(),
  userId: z.string(),
  recurrenceType: z.enum(["none", "daily", "weekly", "monthly"]).default("none"),
  recurrenceDay: z.number().int().nullable().optional(),
  timezoneOffset: z.number().int().default(0),
}).refine(
  (data) => {
    if (data.recurrenceType === "none") return true;
    if (data.recurrenceType === "daily") return data.recurrenceDay == null;
    if (data.recurrenceType === "weekly") {
      return data.recurrenceDay != null && data.recurrenceDay >= 0 && data.recurrenceDay <= 6;
    }
    if (data.recurrenceType === "monthly") {
      return data.recurrenceDay != null && data.recurrenceDay >= 1 && data.recurrenceDay <= 31;
    }
    return true;
  },
  {
    message: "Invalid recurrence_day for the selected recurrence type. Weekly: 0-6 (Sun-Sat), Monthly: 1-31",
    path: ["recurrenceDay"],
  }
);

export const updateDailyQuestSchema = z.object({
  status: z.enum(["pending", "completed", "template"]).optional(),
  completedAt: z.string().datetime().nullable().optional(),
  currentProgress: z.number().int().nonnegative().optional(),
  targetAmount: z.number().int().positive().nullable().optional(),
  title: z.string().optional(),
  notes: z.string().nullable().optional(),
  recurrenceType: z.enum(["none", "daily", "weekly", "monthly"]).optional(),
  recurrenceDay: z.number().int().nullable().optional(),
  timezoneOffset: z.number().int().optional(),
}).strict().refine(
  (data) => {
    // If recurrenceType is not being updated, skip validation
    if (!data.recurrenceType) return true;
    if (data.recurrenceType === "none") return true;
    if (data.recurrenceType === "daily") return data.recurrenceDay == null || data.recurrenceDay === undefined;
    if (data.recurrenceType === "weekly") {
      return data.recurrenceDay != null && data.recurrenceDay >= 0 && data.recurrenceDay <= 6;
    }
    if (data.recurrenceType === "monthly") {
      return data.recurrenceDay != null && data.recurrenceDay >= 1 && data.recurrenceDay <= 31;
    }
    return true;
  },
  {
    message: "Invalid recurrence_day for the selected recurrence type. Weekly: 0-6 (Sun-Sat), Monthly: 1-31",
    path: ["recurrenceDay"],
  }
);

export type InsertDailyQuest = z.infer<typeof insertDailyQuestSchema>;
export type UpdateDailyQuest = z.infer<typeof updateDailyQuestSchema>;
export type DailyQuest = typeof dailyQuests.$inferSelect;

// Push subscriptions for web push notifications
export const pushSubscriptions = pgTable("push_subscriptions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id), // Link subscription to user
  endpoint: text("endpoint").notNull().unique(),
  p256dh: text("p256dh").notNull(),
  auth: text("auth").notNull(),
  userAgent: text("user_agent"),
  notificationTime: text("notification_time").default("09:00"), // Time to send daily reminder (HH:mm in user's local time)
  timezoneOffset: integer("timezone_offset").default(0), // User's timezone offset in minutes from UTC (e.g., -420 for PST)
  enabled: boolean("enabled").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertPushSubscriptionSchema = createInsertSchema(pushSubscriptions).omit({
  id: true,
  createdAt: true,
});

export type InsertPushSubscription = z.infer<typeof insertPushSubscriptionSchema>;
export type PushSubscription = typeof pushSubscriptions.$inferSelect;

// Admin chat messages
export const adminChatMessages = pgTable("admin_chat_messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  senderId: varchar("sender_id").notNull().references(() => users.id),
  senderUsername: text("sender_username").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertAdminChatMessageSchema = createInsertSchema(adminChatMessages).omit({
  id: true,
  createdAt: true,
});

export type InsertAdminChatMessage = z.infer<typeof insertAdminChatMessageSchema>;
export type AdminChatMessage = typeof adminChatMessages.$inferSelect;

// Promo codes table
export const promoCodes = pgTable("promo_codes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  code: text("code").notNull().unique(),
  discountPercent: integer("discount_percent").notNull(), // e.g., 10 for 10% off
  maxUses: integer("max_uses"), // null = unlimited
  currentUses: integer("current_uses").default(0).notNull(),
  active: boolean("active").default(true).notNull(),
  expiresAt: timestamp("expires_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertPromoCodeSchema = createInsertSchema(promoCodes).omit({
  id: true,
  currentUses: true,
  createdAt: true,
});

export type InsertPromoCode = z.infer<typeof insertPromoCodeSchema>;
export type PromoCode = typeof promoCodes.$inferSelect;

// Online lesson bookings
export const onlineLessonBookings = pgTable("online_lesson_bookings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  preferredDate: timestamp("preferred_date").notNull(),
  message: text("message"),
  promoCode: text("promo_code"),
  originalPrice: decimal("original_price", { precision: 10, scale: 2 }).notNull(),
  finalPrice: decimal("final_price", { precision: 10, scale: 2 }).notNull(),
  discountApplied: integer("discount_applied").default(0).notNull(), // percentage
  status: text("status").notNull().default("pending"), // pending, confirmed, completed, cancelled
  isRead: boolean("is_read").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertOnlineLessonBookingSchema = createInsertSchema(onlineLessonBookings).omit({
  id: true,
  status: true,
  isRead: true,
  createdAt: true,
});

export type InsertOnlineLessonBooking = z.infer<typeof insertOnlineLessonBookingSchema>;
export type OnlineLessonBooking = typeof onlineLessonBookings.$inferSelect;
