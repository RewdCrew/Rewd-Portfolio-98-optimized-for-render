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
import BinaryGlitchText from "@/components/binary-glitch-text";
import BinaryCelebration from "@/components/binary-celebration";
import { useLanguage } from "@/contexts/language-context";

export default function MerchSection() {
  const [email, setEmail] = useState("");
  const [showCelebration, setShowCelebration] = useState(false);
  const { toast } = useToast();
  const { t } = useLanguage();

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
      setShowCelebration(true);
      toast({
        title: "Success!",
        description: "You'll be notified when new drops launch!",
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
    <section id="merch" className="relative py-24 overflow-hidden bg-zinc-950">
      <BinaryCelebration 
        trigger={showCelebration} 
        onComplete={() => setShowCelebration(false)}
        particleCount={40}
      />
      {/* Grunge background */}
      <div className="absolute inset-0">
        {/* Dark gradient with gritty feel */}
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-900 via-zinc-950 to-black" />
        
        {/* Noise/grain texture overlay */}
        <div 
          className="absolute inset-0 opacity-40 mix-blend-overlay pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          }}
        />
        
        {/* Scratchy diagonal lines */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 2px, rgba(255,255,255,0.1) 2px, rgba(255,255,255,0.1) 3px)',
            backgroundSize: '10px 10px'
          }}
        />
        
        {/* Blood red splatter accents */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-rewd-red/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-red-900/20 rounded-full blur-3xl" />
        
        {/* Distressed border effect */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-rewd-red/50 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-red-900/50 to-transparent" />
      </div>
      
      <div className="container mx-auto px-4 max-w-6xl text-center relative z-10">
        {/* Raw badge */}
        <div className="inline-block mb-6">
          <span className="px-4 py-1 bg-zinc-900 border border-zinc-700 text-zinc-400 text-xs font-mono uppercase tracking-widest">
            {t('merch.newDrop')}
          </span>
        </div>
        
        {/* Glitchy title */}
        <h2 className="text-7xl md:text-9xl font-black mb-2 tracking-tighter relative" data-testid="merch-title">
          <BinaryGlitchText 
            text="H3X"
            className="text-rewd-red"
            style={{
              textShadow: '3px 3px 0 #000, -1px -1px 0 rgba(255,0,0,0.5), 2px -2px 10px rgba(255,0,0,0.3)'
            }}
            duration={1200}
          />
          <span className="text-zinc-500">#</span>
        </h2>
        <h3 className="text-2xl md:text-3xl font-bold text-zinc-500 mb-8 tracking-[0.3em] uppercase font-mono">
          {t('merch.apparel')}
        </h3>
        
        <p className="text-lg text-zinc-500 mb-12 max-w-md mx-auto font-mono" data-testid="merch-subtitle">
          {products.length > 0 ? t('merch.tagline') : t('merch.comingSoonTagline')}
        </p>
        
        {/* Minimal indicators */}
        <div className="flex flex-wrap justify-center gap-8 mb-12 text-zinc-600 text-xs font-mono uppercase tracking-wider">
          <span>{t('merch.worldwide')}</span>
          <span className="text-rewd-red">×</span>
          <span>{t('merch.limited')}</span>
          <span className="text-rewd-red">×</span>
          <span>{t('merch.raw')}</span>
        </div>
        
        {productsLoading ? (
          <div className="border border-zinc-800 bg-zinc-900/50 max-w-4xl mx-auto p-16" data-testid="merch-loading">
            <div className="flex flex-col items-center gap-4">
              <div className="w-4 h-4 bg-rewd-red animate-pulse" />
              <p className="text-sm text-zinc-600 font-mono">{t('merch.loading')}</p>
            </div>
          </div>
        ) : products.length === 0 ? (
          <div className="border border-zinc-800 bg-zinc-900/30 max-w-4xl mx-auto overflow-hidden" data-testid="merch-coming-soon-card">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400" 
                alt="Coming soon merchandise" 
                className="w-full h-72 object-cover opacity-30 grayscale"
                data-testid="merch-preview-image"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent" />
              <div className="absolute top-4 left-4">
                <span className="inline-block px-2 py-1 bg-zinc-900 border border-zinc-700 text-zinc-400 text-xs font-mono uppercase">
                  {t('merch.soon')}
                </span>
              </div>
            </div>
            
            <div className="p-10 text-center">
              <h3 className="text-3xl font-black mb-4 text-zinc-300 font-mono uppercase tracking-wider" data-testid="merch-coming-soon-title">
                {t('merch.firstDrop')}
              </h3>
              <p className="text-zinc-500 mb-8 max-w-md mx-auto font-mono text-sm" data-testid="merch-description">
                {t('merch.firstDropDesc')}<br/>
                {t('merch.signUpPrompt')}
              </p>
              
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" data-testid="merch-signup-form">
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t('merch.email')}
                  className="flex-1 bg-zinc-900 border-zinc-700 text-zinc-300 placeholder:text-zinc-600 font-mono text-sm"
                  required
                  data-testid="input-merch-email"
                />
                <Button 
                  type="submit" 
                  className="bg-rewd-red hover:bg-red-700 text-white font-mono uppercase text-sm tracking-wider px-6"
                  disabled={merchSignupMutation.isPending}
                  data-testid="button-merch-notify"
                >
                  {merchSignupMutation.isPending ? "..." : t('merch.notify')}
                </Button>
              </form>
            </div>
          </div>
        ) : (
          <div className="space-y-12">
            {/* Products Preview Grid - Show first 3 products */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto" data-testid="merch-products-preview">
              {products.slice(0, 3).map((product: Product, index: number) => (
                <Link key={product.id} href={`/product/${product.id}`}>
                  <div 
                    className="group relative bg-zinc-900/50 border border-zinc-800 overflow-hidden cursor-pointer transition-all duration-300 hover:border-rewd-red/50 hover:bg-zinc-900"
                    data-testid={`product-preview-${product.id}`}
                  >
                    {/* Product image */}
                    <div className="relative overflow-hidden">
                      {product.imageUrl && (
                        <img 
                          src={product.imageUrl} 
                          alt={product.name}
                          className="w-full h-56 object-cover transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0 grayscale-[30%]"
                          data-testid={`product-preview-image-${product.id}`}
                        />
                      )}
                      {/* Overlay gradient */}
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
                      
                      {/* Badge */}
                      {index === 0 && (
                        <span className="absolute top-3 left-3 px-2 py-1 bg-zinc-900 border border-zinc-700 text-zinc-400 text-xs font-mono uppercase">
                          [01]
                        </span>
                      )}
                    </div>
                    
                    {/* Product info */}
                    <div className="p-5">
                      <h3 className="text-base font-bold mb-2 text-zinc-300 group-hover:text-rewd-red transition-colors font-mono uppercase tracking-wide" data-testid={`product-preview-name-${product.id}`}>
                        {product.name}
                      </h3>
                      <p className="text-zinc-600 mb-4 line-clamp-2 text-xs font-mono" data-testid={`product-preview-description-${product.id}`}>
                        {product.description}
                      </p>
                      <div className="flex items-center justify-between border-t border-zinc-800 pt-4">
                        <p className="text-xl font-black text-rewd-red font-mono" data-testid={`product-preview-price-${product.id}`}>
                          {product.price} {product.currency}
                        </p>
                        <span className="text-zinc-600 group-hover:text-rewd-red group-hover:translate-x-1 transition-all">
                          <ArrowRight className="w-4 h-4" />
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
                <Button className="bg-transparent border border-zinc-700 hover:border-rewd-red hover:bg-rewd-red/10 text-zinc-400 hover:text-rewd-red font-mono uppercase text-sm tracking-widest px-10 py-6 transition-all duration-300" data-testid="view-all-merch-button">
                  {t('merch.viewAll')}
                  <ArrowRight className="ml-3 w-4 h-4" />
                </Button>
              </Link>
            </div>
            
            {/* Email Signup Section */}
            <div className="border-t border-b border-zinc-800 max-w-2xl mx-auto py-10" data-testid="merch-newsletter-card">
              <div className="text-center">
                <p className="text-zinc-600 text-xs font-mono uppercase tracking-widest mb-6" data-testid="merch-newsletter-title">
                  // {t('merch.newsletter')}
                </p>
                
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" data-testid="merch-signup-form">
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t('merch.email')}
                    className="flex-1 bg-zinc-900 border-zinc-700 text-zinc-300 placeholder:text-zinc-600 font-mono text-sm"
                    required
                    data-testid="input-merch-email"
                  />
                  <Button 
                    type="submit" 
                    className="bg-zinc-800 text-zinc-400 hover:bg-rewd-red hover:text-white font-mono uppercase text-xs tracking-wider"
                    disabled={merchSignupMutation.isPending}
                    data-testid="button-merch-notify"
                  >
                    {merchSignupMutation.isPending ? "..." : t('merch.joinList')}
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
