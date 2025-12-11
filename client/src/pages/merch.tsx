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
import { SearchFilter } from "@/components/search-filter";
import { ProductSkeleton } from "@/components/product-skeleton";
import { LazyImage } from "@/components/lazy-image";
import { BackToTop } from "@/components/back-to-top";
import { SEOHead } from "@/components/seo-head";

export default function MerchPage() {
  const [email, setEmail] = useState("");
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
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

  // Initialize filtered products when products load
  useEffect(() => {
    setFilteredProducts(products);
  }, [products]);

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
    <div className="min-h-screen bg-background dark:bg-rewd-black">
      <SEOHead 
        title="H3X Apparel - Streetwear with Soul | Official Merchandise"
        description="Shop H3X's exclusive streetwear collection. Fresh designs that make a statement from Sweden's top beatboxer."
      />
      <Navigation />
      
      <main className="pt-24 pb-20 bg-background dark:bg-rewd-black">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <div className="inline-block mb-6">
              <span className="px-4 py-2 bg-rewd-red/20 border border-rewd-red/40 rounded-full text-sm font-medium text-rewd-red">
                Official Merch Store
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-foreground mb-6" data-testid="merch-page-title">
              <span className="text-rewd-red">H3X</span> - Apparel
            </h1>
            <p className="text-2xl text-foreground/70 dark:text-foreground/80 mb-8" data-testid="merch-page-subtitle">
              Streetwear with soul
            </p>
          </div>

          {!productsLoading && products.length > 0 && (
            <SearchFilter 
              products={products} 
              onFilteredProducts={setFilteredProducts}
            />
          )}
          
          {productsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" data-testid="merch-loading">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <ProductSkeleton key={i} />
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <Card className="shadow-lg max-w-4xl mx-auto" data-testid="no-products-found">
              <CardContent className="p-8 text-center">
                <h3 className="text-2xl font-bold mb-4 text-foreground">
                  {products.length === 0 ? "Store Coming Soon" : "No products found"}
                </h3>
                <p className="text-foreground/70 dark:text-foreground/80 mb-6">
                  {products.length === 0 
                    ? "Get ready for exclusive REWD merchandise including t-shirts, hoodies, accessories, and more."
                    : "Try adjusting your search or filters to find what you're looking for."
                  }
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-12">
              {/* Products Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" data-testid="merch-products-grid">
                {filteredProducts.map((product: Product) => (
                  <Link key={product.id} href={`/product/${product.id}`}>
                    <Card className="shadow-lg hover-scale transition-all duration-300 cursor-pointer group" data-testid={`product-card-${product.id}`}>
                      <CardContent className="p-6">
                        {product.imageUrl && (
                          <LazyImage 
                            src={product.imageUrl} 
                            alt={product.name}
                            className="w-full h-64 object-cover rounded-lg mb-6"
                            placeholder="Loading image..."
                            data-testid={`product-image-${product.id}`}
                          />
                        )}
                        <h3 className="text-2xl font-bold mb-3 group-hover:text-rewd-red transition-colors text-foreground" data-testid={`product-name-${product.id}`}>
                          {product.name}
                        </h3>
                        <p className="text-foreground/70 dark:text-foreground/80 mb-6 text-lg" data-testid={`product-description-${product.id}`}>
                          {product.description}
                        </p>
                        <div className="flex justify-between items-center">
                          <p className="text-3xl font-bold text-rewd-red" data-testid={`product-price-${product.id}`}>
                            {product.price} {product.currency}
                          </p>
                          <Button 
                            className="bg-rewd-red hover:bg-red-700 text-white font-bold text-lg px-6 py-3 pointer-events-none"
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
              <h2 className="text-3xl font-bold mb-4 text-foreground" data-testid="merch-newsletter-title">
                Stay in the Loop
              </h2>
              <p className="text-xl text-foreground/70 dark:text-foreground/80 mb-8" data-testid="merch-newsletter-description">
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
                  className="bg-rewd-red hover:bg-red-700 text-white font-bold hover-scale transition-all duration-300 h-12 px-8 text-lg"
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
      
      <BackToTop />
      <Footer />
    </div>
  );
}