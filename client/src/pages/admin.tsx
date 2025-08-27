import React, { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Star, Check, X, Trash2, LogOut } from "lucide-react";
import type { Review } from "@shared/schema";
import AdminLogin from "@/components/admin-login";

export default function AdminPage() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Check authentication status on mount
  useEffect(() => {
    const authStatus = localStorage.getItem('admin_authenticated');
    setIsAuthenticated(authStatus === 'true');
  }, []);

  // ALL HOOKS MUST BE CALLED BEFORE ANY CONDITIONAL RETURNS
  const { data: pendingReviews = [], isLoading, error } = useQuery<Review[]>({
    queryKey: ["/api/admin/reviews/pending"],
    retry: 1,
    enabled: isAuthenticated, // Only run query when authenticated
  });

  // Handle query error
  useEffect(() => {
    if (error && isAuthenticated) {
      console.error('Failed to load pending reviews:', error);
      toast({
        title: "Loading Error",
        description: "Failed to load pending reviews",
        variant: "destructive",
      });
    }
  }, [error, toast, isAuthenticated]);

  const approveMutation = useMutation({
    mutationFn: async (reviewId: string) => {
      const response = await apiRequest("POST", `/api/admin/reviews/${reviewId}/approve`);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/reviews/pending"] });
      queryClient.invalidateQueries({ queryKey: ["/api/reviews"] });
      toast({
        title: "Review approved!",
        description: "The review is now visible to visitors.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to approve review",
        variant: "destructive",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (reviewId: string) => {
      const response = await apiRequest("DELETE", `/api/admin/reviews/${reviewId}`);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/reviews/pending"] });
      queryClient.invalidateQueries({ queryKey: ["/api/reviews"] });
      toast({
        title: "Review deleted",
        description: "The review has been removed.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete review",
        variant: "destructive",
      });
    },
  });

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_authenticated');
    setIsAuthenticated(false);
    toast({
      title: "Logged out",
      description: "You have been logged out of the admin panel.",
    });
  };

  // Add debug logging
  console.log('Admin page state:', {
    isAuthenticated,
    isLoading,
    error: error?.message,
    pendingReviewsCount: Array.isArray(pendingReviews) ? pendingReviews.length : 0
  });

  // Show login form if not authenticated
  if (!isAuthenticated) {
    return <AdminLogin onLogin={handleLogin} />;
  }

  const formatDate = (date: Date | string) => {
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    return dateObj.toLocaleString();
  };

  // Handle error state
  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-4xl font-bold mb-8 text-center text-red-600">
            Admin Panel Error
          </h1>
          <Card className="mb-6">
            <CardContent className="p-6">
              <p className="text-red-600 mb-4">
                Failed to load admin data: {error.message}
              </p>
              <Button 
                onClick={() => window.location.reload()} 
                className="bg-rewd-red hover:bg-red-700"
              >
                Retry
              </Button>
            </CardContent>
          </Card>
          <div className="text-center">
            <Button
              onClick={() => window.location.href = '/'}
              variant="outline"
            >
              Back to Site
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-4xl font-bold mb-8 text-center">Review Admin</h1>
          <div className="text-center text-gray-500">Loading pending reviews...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8 text-center" data-testid="admin-title">
          Review Admin
        </h1>
        
        {!Array.isArray(pendingReviews) || pendingReviews.length === 0 ? (
          <Card data-testid="no-pending-reviews">
            <CardContent className="p-6 text-center text-gray-500">
              🎉 No pending reviews! All caught up.
            </CardContent>
          </Card>
        ) : (
          <>
            <div className="mb-6 text-center">
              <span className="bg-rewd-red text-white px-4 py-2 rounded-full font-bold" data-testid="pending-count">
                {Array.isArray(pendingReviews) ? pendingReviews.length : 0} Pending Review{Array.isArray(pendingReviews) && pendingReviews.length !== 1 ? 's' : ''}
              </span>
            </div>
            
            <div className="space-y-6">
              {Array.isArray(pendingReviews) && pendingReviews.map((review: Review) => (
                <Card key={review.id} className="shadow-lg" data-testid={`pending-review-${review.id}`}>
                  <CardHeader className="pb-4">
                    <div className="flex justify-between items-center">
                      <h3 className="font-bold text-lg" data-testid={`review-name-${review.id}`}>
                        {review.name}
                      </h3>
                      <div className="flex items-center space-x-1" data-testid={`review-rating-${review.id}`}>
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`w-4 h-4 ${
                              star <= review.rating ? "text-rewd-red fill-current" : "text-gray-300"
                            }`}
                          />
                        ))}
                        <span className="ml-2 text-sm text-gray-500">({review.rating}/5)</span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4" data-testid={`review-comment-${review.id}`}>
                      "{review.comment}"
                    </p>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-400" data-testid={`review-date-${review.id}`}>
                        Submitted: {formatDate(review.createdAt)}
                      </span>
                      
                      <div className="flex space-x-3">
                        <Button
                          onClick={() => approveMutation.mutate(review.id)}
                          disabled={approveMutation.isPending}
                          className="bg-green-600 hover:bg-green-700 text-white"
                          data-testid={`approve-button-${review.id}`}
                        >
                          <Check className="w-4 h-4 mr-2" />
                          Approve
                        </Button>
                        <Button
                          onClick={() => deleteMutation.mutate(review.id)}
                          disabled={deleteMutation.isPending}
                          variant="destructive"
                          data-testid={`delete-button-${review.id}`}
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        )}
        
        <div className="mt-12 text-center space-x-4">
          <Button
            onClick={() => window.location.href = '/'}
            variant="outline"
            className="text-gray-600"
            data-testid="back-to-site-button"
          >
            Back to Site
          </Button>
          <Button
            onClick={handleLogout}
            variant="outline"
            className="text-red-600 border-red-600 hover:bg-red-50"
            data-testid="logout-button"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>
    </div>
  );
}