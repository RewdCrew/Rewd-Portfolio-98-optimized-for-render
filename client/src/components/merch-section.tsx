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
    <section id="merch" className="relative py-24 overflow-hidden bg-rewd-black">
      {/* Animated background */}
      <div className="absolute inset-0">
        {/* Gradient orbs */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-rewd-red/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-purple-600/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-red-500/10 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '0.5s' }} />
        
        {/* Grid overlay */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'linear-gradient(rgba(220,38,38,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(220,38,38,0.3) 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }}
        />
        
        {/* Scanline effect */}
        <div 
          className="absolute inset-0 opacity-5 pointer-events-none"
          style={{
            backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)'
          }}
        />
      </div>
      
      <div className="container mx-auto px-4 max-w-6xl text-center relative z-10">
        {/* Animated badge */}
        <div className="inline-block mb-6">
          <span className="px-6 py-2 bg-gradient-to-r from-rewd-red/30 to-purple-600/30 border border-rewd-red/50 rounded-full text-sm font-bold text-white uppercase tracking-wider animate-pulse">
            🔥 Official Drop
          </span>
        </div>
        
        {/* Big bold title */}
        <h2 className="text-6xl md:text-8xl font-black mb-2 tracking-tighter" data-testid="merch-title">
          <span className="text-rewd-red drop-shadow-[0_0_30px_rgba(220,38,38,0.5)]">H3X</span>
        </h2>
        <h3 className="text-3xl md:text-4xl font-bold text-white/80 mb-6 tracking-widest uppercase">
          Apparel
        </h3>
        
        <p className="text-xl text-gray-400 mb-12 max-w-lg mx-auto" data-testid="merch-subtitle">
          {products.length > 0 ? "Streetwear with soul — limited drops, unlimited style" : "Exclusive streetwear coming soon"}
        </p>
        
        {/* Trust indicators */}
        <div className="flex flex-wrap justify-center gap-6 mb-12">
          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span>Worldwide Shipping</span>
          </div>
          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span>Limited Editions</span>
          </div>
          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span>Premium Quality</span>
          </div>
        </div>
        
        {productsLoading ? (
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl shadow-2xl max-w-4xl mx-auto p-16" data-testid="merch-loading">
            <div className="animate-pulse flex flex-col items-center gap-4">
              <div className="w-16 h-16 bg-rewd-red/30 rounded-full" />
              <p className="text-lg text-gray-400">Loading the drip...</p>
            </div>
          </div>
        ) : products.length === 0 ? (
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl shadow-2xl max-w-4xl mx-auto overflow-hidden" data-testid="merch-coming-soon-card">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400" 
                alt="Coming soon merchandise" 
                className="w-full h-64 object-cover opacity-40"
                data-testid="merch-preview-image"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-rewd-black via-rewd-black/50 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <span className="inline-block px-3 py-1 bg-rewd-red text-white text-xs font-bold uppercase rounded-full mb-2">
                  Coming Soon
                </span>
              </div>
            </div>
            
            <div className="p-10 text-center">
              <h3 className="text-4xl font-black mb-4 text-white" data-testid="merch-coming-soon-title">
                The First Drop
              </h3>
              <p className="text-lg text-gray-400 mb-8 max-w-md mx-auto" data-testid="merch-description">
                T-shirts, hoodies, accessories and more. Be the first to know when we launch.
              </p>
              
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" data-testid="merch-signup-form">
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="flex-1 bg-white/10 border-white/20 text-white placeholder:text-gray-500"
                  required
                  data-testid="input-merch-email"
                />
                <Button 
                  type="submit" 
                  className="bg-gradient-to-r from-rewd-red to-red-600 hover:from-red-600 hover:to-rewd-red text-white font-bold px-8 transition-all duration-300 shadow-lg shadow-rewd-red/25"
                  disabled={merchSignupMutation.isPending}
                  data-testid="button-merch-notify"
                >
                  {merchSignupMutation.isPending ? "..." : "Notify Me 🔔"}
                </Button>
              </form>
            </div>
          </div>
        ) : (
          <div className="space-y-12">
            {/* Products Preview Grid - Show first 3 products */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto" data-testid="merch-products-preview">
              {products.slice(0, 3).map((product: Product, index: number) => (
                <Link key={product.id} href={`/product/${product.id}`}>
                  <div 
                    className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 hover:scale-105 hover:border-rewd-red/50 hover:shadow-2xl hover:shadow-rewd-red/20"
                    data-testid={`product-preview-${product.id}`}
                  >
                    {/* Product image */}
                    <div className="relative overflow-hidden">
                      {product.imageUrl && (
                        <img 
                          src={product.imageUrl} 
                          alt={product.name}
                          className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110"
                          data-testid={`product-preview-image-${product.id}`}
                        />
                      )}
                      {/* Overlay gradient */}
                      <div className="absolute inset-0 bg-gradient-to-t from-rewd-black via-transparent to-transparent opacity-60" />
                      
                      {/* Badge */}
                      {index === 0 && (
                        <span className="absolute top-3 left-3 px-3 py-1 bg-rewd-red text-white text-xs font-bold uppercase rounded-full">
                          Featured
                        </span>
                      )}
                    </div>
                    
                    {/* Product info */}
                    <div className="p-5">
                      <h3 className="text-lg font-bold mb-2 text-white group-hover:text-rewd-red transition-colors" data-testid={`product-preview-name-${product.id}`}>
                        {product.name}
                      </h3>
                      <p className="text-gray-400 mb-4 line-clamp-2 text-sm" data-testid={`product-preview-description-${product.id}`}>
                        {product.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <p className="text-2xl font-black text-rewd-red" data-testid={`product-preview-price-${product.id}`}>
                          {product.price} {product.currency}
                        </p>
                        <span className="text-gray-500 group-hover:text-rewd-red group-hover:translate-x-1 transition-all">
                          <ArrowRight className="w-5 h-5" />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            
            {/* View All Products Button */}
            <div className="text-center">
              <Link href="/merch">
                <Button className="bg-gradient-to-r from-rewd-red to-red-600 hover:from-red-600 hover:to-rewd-red text-white font-bold text-lg px-10 py-6 rounded-full transition-all duration-300 shadow-lg shadow-rewd-red/25 hover:shadow-xl hover:shadow-rewd-red/40" data-testid="view-all-merch-button">
                  Browse All Products
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
            
            {/* Email Signup Section */}
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl max-w-2xl mx-auto p-8" data-testid="merch-newsletter-card">
              <div className="text-center">
                <span className="inline-block px-3 py-1 bg-purple-600/30 border border-purple-500/30 text-purple-300 text-xs font-bold uppercase rounded-full mb-4">
                  Stay in the Loop
                </span>
                <h3 className="text-2xl font-bold mb-4 text-white" data-testid="merch-newsletter-title">
                  Get Notified About Drops
                </h3>
                <p className="text-gray-400 mb-6" data-testid="merch-newsletter-description">
                  New products and exclusive offers, straight to your inbox.
                </p>
                
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" data-testid="merch-signup-form">
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="flex-1 bg-white/10 border-white/20 text-white placeholder:text-gray-500"
                    required
                    data-testid="input-merch-email"
                  />
                  <Button 
                    type="submit" 
                    className="bg-white text-rewd-black font-bold hover:bg-gray-200 transition-all duration-300"
                    disabled={merchSignupMutation.isPending}
                    data-testid="button-merch-notify"
                  >
                    {merchSignupMutation.isPending ? "..." : "Subscribe"}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
