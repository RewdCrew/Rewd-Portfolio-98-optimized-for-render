import React, { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Star, ChevronLeft, ChevronRight, Play, Pause } from "lucide-react";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import type { Review, InsertReview } from "@shared/schema";

export default function ReviewsSection() {
  const [formData, setFormData] = useState<InsertReview>({
    name: "",
    rating: 5,
    comment: ""
  });

  // Carousel state
  const [currentReview, setCurrentReview] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const { ref, hasBeenVisible } = useIntersectionObserver();

  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: reviews = [], isLoading } = useQuery<Review[]>({
    queryKey: ["/api/reviews"],
  });

  // Auto-rotate carousel
  useEffect(() => {
    if (!isPlaying || reviews.length <= 1) return;
    
    const interval = setInterval(() => {
      setCurrentReview((prev) => (prev + 1) % reviews.length);
    }, 4000); // Change every 4 seconds

    return () => clearInterval(interval);
  }, [isPlaying, reviews.length]);

  const goToPrevious = () => {
    setCurrentReview((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const goToNext = () => {
    setCurrentReview((prev) => (prev + 1) % reviews.length);
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const createReviewMutation = useMutation({
    mutationFn: async (reviewData: InsertReview) => {
      const response = await apiRequest("POST", "/api/reviews", reviewData);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/reviews"] });
      setFormData({ name: "", rating: 5, comment: "" });
      toast({
        title: "Review submitted!",
        description: "Thank you for your feedback!",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to submit review",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.comment.trim()) {
      toast({
        title: "Error",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }
    createReviewMutation.mutate(formData);
  };

  const setRating = (rating: number) => {
    setFormData({ ...formData, rating });
  };

  const formatDate = (date: Date | string) => {
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    const now = new Date();
    const diffInDays = Math.floor((now.getTime() - dateObj.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diffInDays === 0) return "Today";
    if (diffInDays === 1) return "1 day ago";
    if (diffInDays < 7) return `${diffInDays} days ago`;
    if (diffInDays < 14) return "1 week ago";
    if (diffInDays < 30) return `${Math.floor(diffInDays / 7)} weeks ago`;
    return dateObj.toLocaleDateString();
  };

  return (
    <section id="reviews" className="py-20 bg-background dark:bg-rewd-black">
      <div className="container mx-auto px-4 max-w-6xl">
        <h2 className="text-5xl font-black mb-4 text-center text-foreground" data-testid="reviews-title">
          Reviews
        </h2>
        <p className="text-xl text-muted-foreground text-center mb-12" data-testid="reviews-subtitle">What people are saying about his performances</p>
        
        <div className="grid lg:grid-cols-2 gap-12">
          
          {/* Review Form */}
          <Card className="shadow-lg" data-testid="review-form-card">
            <CardHeader>
              <h3 className="text-2xl font-bold text-card-foreground" data-testid="review-form-title">Leave a Review</h3>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2 text-card-foreground">Your Name</label>
                  <Input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your name"
                    required
                    data-testid="input-review-name"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2 text-card-foreground">Rating</label>
                  <div className="flex space-x-2" data-testid="rating-stars">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className={`text-3xl transition-all duration-300 ${
                          star <= formData.rating ? "text-rewd-red" : "text-gray-300"
                        } hover:text-rewd-red`}
                        data-testid={`rating-star-${star}`}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2 text-card-foreground">Your Review</label>
                  <Textarea
                    rows={4}
                    value={formData.comment}
                    onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                    placeholder="Share your experience..."
                    required
                    data-testid="textarea-review-comment"
                  />
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full bg-rewd-red hover:bg-red-700 text-rewd-white font-bold hover-scale transition-all duration-300"
                  disabled={createReviewMutation.isPending}
                  data-testid="button-submit-review"
                >
                  {createReviewMutation.isPending ? "Submitting..." : "Submit Review"}
                </Button>
              </form>
            </CardContent>
          </Card>
          
          {/* Reviews Carousel */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold" data-testid="recent-reviews-title">Recent Reviews</h3>
            
            {isLoading ? (
              <div className="space-y-4" data-testid="reviews-loading">
                <Card className="animate-pulse">
                  <CardContent className="p-6">
                    <div className="h-4 bg-gray-200 rounded mb-4"></div>
                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                  </CardContent>
                </Card>
              </div>
            ) : reviews.length === 0 ? (
              <Card data-testid="no-reviews">
                <CardContent className="p-6 text-center text-gray-500">
                  No reviews yet. Be the first to leave a review!
                </CardContent>
              </Card>
            ) : (
              <div className="relative">
                {/* Carousel Controls */}
                <div className="flex justify-between items-center mb-6">
                  <button
                    onClick={goToPrevious}
                    className="p-2 bg-rewd-red text-white rounded-full hover:bg-rewd-red/80 transition-all duration-300"
                    data-testid="carousel-prev"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-gray-500">
                      {currentReview + 1} / {reviews.length}
                    </span>
                    <button
                      onClick={togglePlayPause}
                      className="p-2 bg-gray-200 text-gray-700 rounded-full hover:bg-gray-300 transition-all duration-300"
                      data-testid="carousel-play-pause"
                    >
                      {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    </button>
                  </div>
                  
                  <button
                    onClick={goToNext}
                    className="p-2 bg-rewd-red text-white rounded-full hover:bg-rewd-red/80 transition-all duration-300"
                    data-testid="carousel-next"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>

                {/* Current Review Card */}
                <div className="relative min-h-[200px]">
                  <Card 
                    key={reviews[currentReview]?.id} 
                    className="shadow-lg hover-shadow transition-all duration-500 transform"
                    data-testid={`carousel-review-${currentReview}`}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="font-bold text-lg" data-testid={`carousel-review-name-${currentReview}`}>
                          {reviews[currentReview]?.name}
                        </h4>
                        <div className="flex" data-testid={`carousel-review-rating-${currentReview}`}>
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`w-4 h-4 ${
                                star <= (reviews[currentReview]?.rating || 0) ? "text-rewd-red fill-current" : "text-gray-300"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-gray-600 mb-4" data-testid={`carousel-review-comment-${currentReview}`}>
                        {reviews[currentReview]?.comment}
                      </p>
                      <p className="text-sm text-gray-400" data-testid={`carousel-review-date-${currentReview}`}>
                        {reviews[currentReview]?.createdAt && formatDate(reviews[currentReview].createdAt)}
                      </p>
                    </CardContent>
                  </Card>
                </div>

                {/* Dots Indicator */}
                <div className="flex justify-center mt-6 space-x-2">
                  {reviews.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentReview(index)}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        index === currentReview ? 'bg-rewd-red w-6' : 'bg-gray-300'
                      }`}
                      data-testid={`carousel-dot-${index}`}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
