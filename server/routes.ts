import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertReviewSchema, insertMerchSignupSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all reviews
  app.get("/api/reviews", async (req, res) => {
    try {
      const reviews = await storage.getReviews();
      res.json(reviews);
    } catch (error) {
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

  // Create merch signup
  app.post("/api/merch-signup", async (req, res) => {
    try {
      const signupData = insertMerchSignupSchema.parse(req.body);
      const signup = await storage.createMerchSignup(signupData);
      res.status(201).json({ message: "Successfully signed up for merch notifications" });
    } catch (error: any) {
      if (error.message === "Email already signed up") {
        res.status(400).json({ message: "This email is already signed up for notifications" });
      } else if (error.name === "ZodError") {
        res.status(400).json({ message: "Invalid email format", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to sign up for merch notifications" });
      }
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
