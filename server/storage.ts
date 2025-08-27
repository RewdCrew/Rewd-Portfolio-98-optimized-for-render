import { type User, type InsertUser, type Review, type InsertReview, type MerchSignup, type InsertMerchSignup, type Product, type InsertProduct } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Review methods
  getReviews(): Promise<Review[]>;
  getPendingReviews(): Promise<Review[]>;
  createReview(review: InsertReview): Promise<Review>;
  approveReview(id: string): Promise<Review | undefined>;
  deleteReview(id: string): Promise<boolean>;
  
  // Merch signup methods
  getMerchSignups(): Promise<MerchSignup[]>;
  createMerchSignup(signup: InsertMerchSignup): Promise<MerchSignup>;
  
  // Product methods
  getProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product | undefined>;
  deleteProduct(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private reviews: Map<string, Review>;
  private merchSignups: Map<string, MerchSignup>;
  private products: Map<string, Product>;

  constructor() {
    this.users = new Map();
    this.reviews = new Map();
    this.merchSignups = new Map();
    this.products = new Map();
    console.log('📦 Memory storage initialized - data will persist during app runtime');
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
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
      ...insertSignup,
      id,
      createdAt: new Date(),
    };
    this.merchSignups.set(id, signup);
    return signup;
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
}

// Use database storage if DATABASE_URL is available, otherwise use memory storage
import { DbStorage } from './db-storage';

// Initialize with memory storage by default
export let storage: IStorage = new MemStorage();

// Function to switch to database storage when connection is successful
export function useDbStorage() {
  try {
    storage = new DbStorage();
    console.log('✅ Switched to database storage');
    return true;
  } catch (error) {
    console.log('❌ Failed to switch to database storage, keeping memory storage');
    return false;
  }
}
