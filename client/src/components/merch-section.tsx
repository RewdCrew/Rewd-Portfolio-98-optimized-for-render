import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { InsertMerchSignup, Product } from "@shared/schema";
import rewdLogo from "@assets/Rewd logo_1755702000922.png";

export default function MerchSection() {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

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
        description: "You'll be notified when the merch store launches!",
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
    <section id="merch" className="py-20 bg-rewd-white">
      <div className="container mx-auto px-4 max-w-6xl text-center">
        <h2 className="text-5xl font-black mb-4" data-testid="merch-title">
          Merch
        </h2>
        <p className="text-xl text-gray-600 mb-12" data-testid="merch-subtitle">
          {products.length > 0 ? "Official REWD merchandise" : "Official merchandise coming soon"}
        </p>
        
        {productsLoading ? (
          <Card className="bg-gray-100 shadow-lg max-w-4xl mx-auto" data-testid="merch-loading">
            <CardContent className="p-16">
              <p className="text-lg text-gray-600">Loading products...</p>
            </CardContent>
          </Card>
        ) : products.length === 0 ? (
          <Card className="bg-gray-100 shadow-lg max-w-4xl mx-auto" data-testid="merch-coming-soon-card">
            <CardContent className="p-16">
              <img 
                src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400" 
                alt="Coming soon merchandise" 
                className="rounded-xl mb-8 w-full h-auto opacity-50"
                data-testid="merch-preview-image"
              />
              
              <h3 className="text-3xl font-bold mb-4" data-testid="merch-coming-soon-title">Coming Soon</h3>
              <p className="text-lg text-gray-600 mb-8" data-testid="merch-description">
                Get ready for exclusive REWD merchandise including t-shirts, hoodies, accessories, and more. Sign up to be notified when the store launches!
              </p>
              
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" data-testid="merch-signup-form">
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1"
                  required
                  data-testid="input-merch-email"
                />
                <Button 
                  type="submit" 
                  className="bg-rewd-red hover:bg-red-700 text-rewd-white font-bold hover-scale transition-all duration-300"
                  disabled={merchSignupMutation.isPending}
                  data-testid="button-merch-notify"
                >
                  {merchSignupMutation.isPending ? "Signing Up..." : "Notify Me"}
                </Button>
              </form>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-8">
            {/* Products Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto" data-testid="merch-products-grid">
              {products.map((product: Product) => (
                <Card key={product.id} className="shadow-lg hover-scale transition-all duration-300" data-testid={`product-card-${product.id}`}>
                  <CardContent className="p-6">
                    {product.imageUrl && (
                      <img 
                        src={product.imageUrl} 
                        alt={product.name}
                        className="w-full h-64 object-cover rounded-lg mb-4"
                        data-testid={`product-image-${product.id}`}
                      />
                    )}
                    <h3 className="text-xl font-bold mb-2" data-testid={`product-name-${product.id}`}>
                      {product.name}
                    </h3>
                    <p className="text-gray-600 mb-4" data-testid={`product-description-${product.id}`}>
                      {product.description}
                    </p>
                    <div className="flex justify-between items-center">
                      <p className="text-2xl font-bold text-rewd-red" data-testid={`product-price-${product.id}`}>
                        {product.price} {product.currency}
                      </p>
                      <Button 
                        className="bg-rewd-red hover:bg-red-700 text-rewd-white font-bold"
                        data-testid={`product-buy-${product.id}`}
                      >
                        Buy Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            {/* Email Signup Section */}
            <Card className="bg-gray-50 shadow-lg max-w-2xl mx-auto" data-testid="merch-newsletter-card">
              <CardContent className="p-8 text-center">
                <h3 className="text-2xl font-bold mb-4" data-testid="merch-newsletter-title">
                  Stay Updated
                </h3>
                <p className="text-lg text-gray-600 mb-6" data-testid="merch-newsletter-description">
                  Sign up for notifications about new products and exclusive offers!
                </p>
                
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" data-testid="merch-signup-form">
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="flex-1"
                    required
                    data-testid="input-merch-email"
                  />
                  <Button 
                    type="submit" 
                    className="bg-rewd-red hover:bg-red-700 text-rewd-white font-bold hover-scale transition-all duration-300"
                    disabled={merchSignupMutation.isPending}
                    data-testid="button-merch-notify"
                  >
                    {merchSignupMutation.isPending ? "Signing Up..." : "Subscribe"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </section>
  );
}
