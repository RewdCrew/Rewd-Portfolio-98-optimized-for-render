import { drizzle } from 'drizzle-orm/neon-http';
import { neon } from '@neondatabase/serverless';
import { eq, asc } from 'drizzle-orm';
import { users, reviews, merchSignups, products, type User, type InsertUser, type Review, type InsertReview, type MerchSignup, type InsertMerchSignup, type Product, type InsertProduct } from "@shared/schema";
import { IStorage } from './storage';

export class DbStorage implements IStorage {
  private db;

  constructor() {
    if (!process.env.DATABASE_URL) {
      throw new Error("DATABASE_URL environment variable is required");
    }
    
    const sql = neon(process.env.DATABASE_URL);
    this.db = drizzle(sql);
  }

  async getUser(id: string): Promise<User | undefined> {
    const result = await this.db.select().from(users).where(eq(users.id, id)).limit(1);
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await this.db.select().from(users).where(eq(users.username, username)).limit(1);
    return result[0];
  }

  async createUser(user: InsertUser): Promise<User> {
    const result = await this.db.insert(users).values(user).returning();
    return result[0];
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

  async getProducts(): Promise<Product[]> {
    return await this.db.select().from(products)
      .where(eq(products.available, true))
      .orderBy(asc(products.sortOrder));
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
    return product;
  }

  async updateProduct(id: string, updateData: Partial<InsertProduct>): Promise<Product | undefined> {
    const [updated] = await this.db
      .update(products)
      .set({ ...updateData, updatedAt: new Date() })
      .where(eq(products.id, id))
      .returning();
    return updated;
  }

  async deleteProduct(id: string): Promise<boolean> {
    const result = await this.db.delete(products).where(eq(products.id, id));
    return result.rowCount !== null && result.rowCount > 0;
  }
}