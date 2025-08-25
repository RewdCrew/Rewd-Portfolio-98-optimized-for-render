import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertReviewSchema, insertMerchSignupSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all reviews
  app.get("/api/reviews", async (req, res) => {
    try {
      console.log('Attempting to fetch reviews...');
      const reviews = await storage.getReviews();
      console.log('Reviews fetched successfully:', reviews.length, 'items');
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

  // Create merch signup
  app.post("/api/merch-signup", async (req, res) => {
    try {
      console.log('Attempting to create merch signup with:', req.body);
      const signupData = insertMerchSignupSchema.parse(req.body);
      console.log('Parsed signup data:', signupData);
      const signup = await storage.createMerchSignup(signupData);
      console.log('Signup created successfully:', signup);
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

  const httpServer = createServer(app);
  return httpServer;
}
