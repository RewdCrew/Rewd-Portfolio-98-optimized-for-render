import { useState, useEffect } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { InsertMerchSignup, Product } from "@shared/schema";
import { Link } from "wouter";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import rewdLogo from "@assets/Rewd logo_1755702000922.png";

export default function MerchPage() {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Fetch products from the database
  const { data: products = [], isLoading: productsLoading } = useQuery<Product[]>({
    queryKey: ["/api/products"],
    retry: 1,
  });

  const merchSignupMutation = useMutation({
    mutationFn: async (signupData: InsertMerchSignup) => {
      const response = await apiRequest("POST", "/api/merch-signup", signupData);
      return response.json();
    },
    onSuccess: () => {
      setEmail("");
      toast({
        title: "Success!",
        description: "You'll be notified about new products and offers!",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to sign up for notifications",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      toast({
        title: "Error",
        description: "Please enter a valid email address",
        variant: "destructive",
      });
      return;
    }
    merchSignupMutation.mutate({ email: email.trim() });
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main className="pt-24 pb-20 bg-rewd-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-6" data-testid="merch-page-title">
              <img src={rewdLogo} alt="REWD Logo" className="h-16 w-auto" />
              <h1 className="text-6xl font-black">Merch Store</h1>
            </div>
            <p className="text-2xl text-gray-600 mb-8" data-testid="merch-page-subtitle">
              Official merchandise from Sweden's top beatboxer
            </p>
          </div>
          
          {productsLoading ? (
            <Card className="bg-gray-100 shadow-lg max-w-4xl mx-auto" data-testid="merch-loading">
              <CardContent className="p-16">
                <p className="text-lg text-gray-600">Loading products...</p>
              </CardContent>
            </Card>
          ) : products.length === 0 ? (
            <div className="text-center">
              <Card className="bg-gray-100 shadow-lg max-w-4xl mx-auto mb-12" data-testid="merch-coming-soon-card">
                <CardContent className="p-16">
                  <img 
                    src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400" 
                    alt="Coming soon merchandise" 
                    className="rounded-xl mb-8 w-full h-auto opacity-50"
                    data-testid="merch-preview-image"
                  />
                  
                  <h2 className="text-4xl font-bold mb-6" data-testid="merch-coming-soon-title">Store Coming Soon</h2>
                  <p className="text-xl text-gray-600 mb-8" data-testid="merch-description">
                    Get ready for exclusive REWD merchandise including t-shirts, hoodies, accessories, and more. 
                    Sign up to be the first to know when we launch!
                  </p>
                </CardContent>
              </Card>
            </div>
          ) : (
            <div className="space-y-12">
              {/* Products Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" data-testid="merch-products-grid">
                {products.map((product: Product) => (
                  <Link key={product.id} href={`/product/${product.id}`}>
                    <Card className="shadow-lg hover-scale transition-all duration-300 cursor-pointer group" data-testid={`product-card-${product.id}`}>
                      <CardContent className="p-6">
                        {product.imageUrl && (
                          <img 
                            src={product.imageUrl} 
                            alt={product.name}
                            className="w-full h-64 object-cover rounded-lg mb-6"
                            data-testid={`product-image-${product.id}`}
                          />
                        )}
                        <h3 className="text-2xl font-bold mb-3 group-hover:text-rewd-red transition-colors" data-testid={`product-name-${product.id}`}>
                          {product.name}
                        </h3>
                        <p className="text-gray-600 mb-6 text-lg" data-testid={`product-description-${product.id}`}>
                          {product.description}
                        </p>
                        <div className="flex justify-between items-center">
                          <p className="text-3xl font-bold text-rewd-red" data-testid={`product-price-${product.id}`}>
                            {product.price} {product.currency}
                          </p>
                          <Button 
                            className="bg-rewd-red hover:bg-red-700 text-rewd-white font-bold text-lg px-6 py-3 pointer-events-none"
                            data-testid={`product-buy-${product.id}`}
                          >
                            View Details
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          )}
          
          {/* Email Signup Section */}
          <Card className="bg-rewd-red/5 border-rewd-red/20 shadow-lg max-w-3xl mx-auto mt-16" data-testid="merch-newsletter-card">
            <CardContent className="p-12 text-center">
              <h2 className="text-3xl font-bold mb-4" data-testid="merch-newsletter-title">
                Stay in the Loop
              </h2>
              <p className="text-xl text-gray-600 mb-8" data-testid="merch-newsletter-description">
                Be the first to know about new releases, exclusive drops, and special offers!
              </p>
              
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto" data-testid="merch-signup-form">
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 h-12 text-lg"
                  required
                  data-testid="input-merch-email"
                />
                <Button 
                  type="submit" 
                  className="bg-rewd-red hover:bg-red-700 text-rewd-white font-bold hover-scale transition-all duration-300 h-12 px-8 text-lg"
                  disabled={merchSignupMutation.isPending}
                  data-testid="button-merch-notify"
                >
                  {merchSignupMutation.isPending ? "Signing Up..." : "Subscribe"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}