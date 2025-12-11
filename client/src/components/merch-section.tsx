import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { InsertMerchSignup, Product } from "@shared/schema";
import { Link } from "wouter";
import { LazyImage } from "@/components/lazy-image";
import { ProductPreviewSkeleton } from "@/components/product-skeleton";
import { ArrowRight } from "lucide-react";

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
    <section id="merch" className="py-20 bg-background dark:bg-rewd-black">
      <div className="container mx-auto px-4 max-w-6xl text-center">
        <div className="inline-block mb-4">
          <span className="px-4 py-2 bg-rewd-red/20 border border-rewd-red/40 rounded-full text-sm font-medium text-rewd-red">
            Official Merch
          </span>
        </div>
        <h2 className="text-5xl md:text-6xl font-black mb-4 text-foreground" data-testid="merch-title">
          <span className="text-rewd-red">H3X</span> - Apparel
        </h2>
        <p className="text-xl text-muted-foreground mb-12" data-testid="merch-subtitle">
          {products.length > 0 ? "Streetwear with soul" : "Exclusive streetwear coming soon"}
        </p>
        
        {productsLoading ? (
          <Card className="bg-card shadow-lg max-w-4xl mx-auto" data-testid="merch-loading">
            <CardContent className="p-16">
              <p className="text-lg text-muted-foreground">Loading products...</p>
            </CardContent>
          </Card>
        ) : products.length === 0 ? (
          <Card className="bg-card shadow-lg max-w-4xl mx-auto" data-testid="merch-coming-soon-card">
            <CardContent className="p-16">
              <img 
                src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400" 
                alt="Coming soon merchandise" 
                className="rounded-xl mb-8 w-full h-auto opacity-50"
                data-testid="merch-preview-image"
              />
              
              <h3 className="text-3xl font-bold mb-4 text-card-foreground" data-testid="merch-coming-soon-title">Coming Soon</h3>
              <p className="text-lg text-muted-foreground mb-8" data-testid="merch-description">
                Get ready for exclusive merchandise including t-shirts, hoodies, accessories, and more. Sign up to be notified when the store launches!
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
            {/* Products Preview Grid - Show first 3 products */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto" data-testid="merch-products-preview">
              {products.slice(0, 3).map((product: Product) => (
                <Link key={product.id} href={`/product/${product.id}`}>
                  <Card className="shadow-lg hover-scale transition-all duration-300 cursor-pointer group" data-testid={`product-preview-${product.id}`}>
                    <CardContent className="p-4">
                      {product.imageUrl && (
                        <img 
                          src={product.imageUrl} 
                          alt={product.name}
                          className="w-full h-48 object-cover rounded-lg mb-3"
                          data-testid={`product-preview-image-${product.id}`}
                        />
                      )}
                      <h3 className="text-lg font-bold mb-2 group-hover:text-rewd-red transition-colors text-card-foreground" data-testid={`product-preview-name-${product.id}`}>
                        {product.name}
                      </h3>
                      <p className="text-muted-foreground mb-3 line-clamp-2" data-testid={`product-preview-description-${product.id}`}>
                        {product.description}
                      </p>
                      <p className="text-xl font-bold text-rewd-red" data-testid={`product-preview-price-${product.id}`}>
                        {product.price} {product.currency}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
            
            {/* View All Products Button */}
            <div className="text-center">
              <Link href="/merch">
                <Button className="bg-rewd-red hover:bg-red-700 text-rewd-white font-bold text-lg px-8 py-3 hover-scale transition-all duration-300" data-testid="view-all-merch-button">
                  View All Products
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
            
            {/* Email Signup Section */}
            <Card className="bg-card shadow-lg max-w-2xl mx-auto" data-testid="merch-newsletter-card">
              <CardContent className="p-8 text-center">
                <h3 className="text-2xl font-bold mb-4 text-card-foreground" data-testid="merch-newsletter-title">
                  Stay Updated
                </h3>
                <p className="text-lg text-muted-foreground mb-6" data-testid="merch-newsletter-description">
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
