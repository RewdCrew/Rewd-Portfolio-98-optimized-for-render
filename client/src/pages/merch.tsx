import { useState, useEffect, useRef } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { InsertMerchSignup, Product } from "@shared/schema";
import { Link } from "wouter";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { SearchFilter } from "@/components/search-filter";
import { LazyImage } from "@/components/lazy-image";
import { BackToTop } from "@/components/back-to-top";
import { SEOHead } from "@/components/seo-head";
import BinaryGlitchText from "@/components/binary-glitch-text";
import BinaryCelebration from "@/components/binary-celebration";
import { useLanguage } from "@/contexts/language-context";

function PirateLootEasterEgg() {
  const [showBubble, setShowBubble] = useState(false);
  const { language } = useLanguage();
  
  if (language !== 'pirate') return null;
  
  const handleClick = () => {
    setShowBubble(true);
    setTimeout(() => setShowBubble(false), 3000);
  };
  
  return (
    <div className="absolute bottom-4 right-4">
      <div className="relative">
        {showBubble && (
          <div 
            className="absolute bottom-full right-0 mb-3 px-4 py-3 bg-amber-100 border-2 border-amber-800 rounded-lg shadow-lg text-amber-900 font-bold text-sm whitespace-nowrap z-10"
            style={{
              animation: 'bounce 0.5s ease-in-out',
            }}
          >
            <div 
              className="absolute -bottom-2 right-6 w-0 h-0"
              style={{
                borderLeft: '8px solid transparent',
                borderRight: '8px solid transparent',
                borderTop: '8px solid #92400e',
              }}
            />
            <div 
              className="absolute -bottom-1.5 right-6 w-0 h-0"
              style={{
                borderLeft: '8px solid transparent',
                borderRight: '8px solid transparent',
                borderTop: '8px solid #fef3c7',
              }}
            />
            Argh! Dont touch me loot, boyo!
          </div>
        )}
        <button
          onClick={handleClick}
          className="cursor-pointer hover:scale-105 transition-transform active:scale-95 select-none"
          data-testid="pirate-loot-easter-egg"
          title="Shiny treasure..."
        >
          <svg width="48" height="32" viewBox="0 0 48 32" className="drop-shadow-md">
            <defs>
              <linearGradient id="coinGold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fcd34d" />
                <stop offset="50%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#b45309" />
              </linearGradient>
            </defs>
            <ellipse cx="12" cy="24" rx="10" ry="6" fill="url(#coinGold)" stroke="#92400e" strokeWidth="1" />
            <ellipse cx="24" cy="22" rx="10" ry="6" fill="url(#coinGold)" stroke="#92400e" strokeWidth="1" />
            <ellipse cx="36" cy="24" rx="10" ry="6" fill="url(#coinGold)" stroke="#92400e" strokeWidth="1" />
            <ellipse cx="18" cy="18" rx="10" ry="6" fill="url(#coinGold)" stroke="#92400e" strokeWidth="1" />
            <ellipse cx="30" cy="18" rx="10" ry="6" fill="url(#coinGold)" stroke="#92400e" strokeWidth="1" />
            <ellipse cx="24" cy="12" rx="10" ry="6" fill="url(#coinGold)" stroke="#92400e" strokeWidth="1" />
          </svg>
        </button>
      </div>
    </div>
  );
}

const matrixChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()H3X";

function MatrixRain({ active, onComplete }: { active: boolean; onComplete: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);
  const [opacity, setOpacity] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  
  useEffect(() => {
    if (!active || isRunning) return;
    
    setIsRunning(true);
    setOpacity(1);
    setIsFading(false);
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize);
    const drops: number[] = Array(columns).fill(1);
    
    let frameCount = 0;
    const activeFrames = 180;
    const totalFrames = 270;
    
    const draw = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      ctx.font = `${fontSize}px monospace`;
      
      for (let i = 0; i < drops.length; i++) {
        const char = matrixChars[Math.floor(Math.random() * matrixChars.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;
        
        const brightness = Math.random();
        if (brightness > 0.98) {
          ctx.fillStyle = '#ffffff';
        } else if (brightness > 0.9) {
          ctx.fillStyle = '#ff4444';
        } else {
          ctx.fillStyle = '#c20e1a';
        }
        
        ctx.fillText(char, x, y);
        
        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
      
      frameCount++;
      
      if (frameCount === activeFrames) {
        setIsFading(true);
        setOpacity(0);
      }
      
      if (frameCount < totalFrames) {
        animationRef.current = requestAnimationFrame(draw);
      } else {
        setIsRunning(false);
        setIsFading(false);
        onComplete();
      }
    };
    
    draw();
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [active]);
  
  if (!active && !isRunning) return null;
  
  return (
    <div 
      className="fixed inset-0 z-50 pointer-events-none"
      style={{ 
        opacity,
        transition: isFading ? 'opacity 1.5s ease-out' : 'none'
      }}
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{ background: 'transparent' }}
      />
    </div>
  );
}

export default function MerchPage() {
  const [email, setEmail] = useState("");
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [showCelebration, setShowCelebration] = useState(false);
  const [showMatrixRain, setShowMatrixRain] = useState(false);
  const [titleClickCount, setTitleClickCount] = useState(0);
  const clickTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const { toast } = useToast();
  const { t } = useLanguage();
  
  const handleTitleClick = () => {
    setTitleClickCount(prev => prev + 1);
    
    if (clickTimeoutRef.current) {
      clearTimeout(clickTimeoutRef.current);
    }
    
    clickTimeoutRef.current = setTimeout(() => {
      setTitleClickCount(0);
    }, 2000);
    
    if (titleClickCount + 1 >= 5) {
      setShowMatrixRain(true);
      setTitleClickCount(0);
      if (clickTimeoutRef.current) {
        clearTimeout(clickTimeoutRef.current);
      }
    }
  };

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
      setShowCelebration(true);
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
    <div className="min-h-screen bg-zinc-950">
      <MatrixRain 
        active={showMatrixRain} 
        onComplete={() => setShowMatrixRain(false)} 
      />
      <BinaryCelebration 
        trigger={showCelebration} 
        onComplete={() => setShowCelebration(false)}
        particleCount={40}
      />
      <SEOHead 
        title={t('merch.seoTitle')}
        description={t('merch.seoDescription')}
      />
      <Navigation />
      
      <main className="pt-24 pb-20 bg-zinc-950 relative overflow-hidden">
        {/* Grunge background */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Noise texture */}
          <div 
            className="absolute inset-0 opacity-40 mix-blend-overlay"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
            }}
          />
          {/* Scratchy lines */}
          <div 
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 2px, rgba(255,255,255,0.1) 2px, rgba(255,255,255,0.1) 3px)',
              backgroundSize: '10px 10px'
            }}
          />
          {/* Red accents */}
          <div className="absolute top-40 left-10 w-64 h-64 bg-rewd-red/5 rounded-full blur-3xl" />
          <div className="absolute bottom-40 right-10 w-80 h-80 bg-red-900/10 rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-4 max-w-6xl relative z-10">
          <div className="text-center mb-16">
            <div className="inline-block mb-6">
              <span className="px-4 py-1 bg-zinc-900 border border-zinc-700 text-zinc-400 text-xs font-mono uppercase tracking-widest">
                {t('merch.newDrop')}
              </span>
            </div>
            <h1 
              className="text-6xl md:text-8xl font-black mb-4 cursor-pointer select-none" 
              data-testid="merch-page-title"
              onClick={handleTitleClick}
            >
              <BinaryGlitchText 
                text="H3X"
                className="text-rewd-red"
                style={{
                  textShadow: '3px 3px 0 #000, -1px -1px 0 rgba(255,0,0,0.5), 2px -2px 10px rgba(255,0,0,0.3)'
                }}
                duration={1200}
              />
              <span className="text-zinc-500">#</span>
            </h1>
            <h2 className="text-2xl md:text-3xl font-bold text-zinc-500 mb-6 tracking-[0.3em] uppercase font-mono">
              {t('merch.apparel')}
            </h2>
            <p className="text-lg text-zinc-500 mb-8 font-mono" data-testid="merch-page-subtitle">
              {t('merch.tagline')}
            </p>
            
            {/* Minimal indicators */}
            <div className="flex flex-wrap justify-center gap-8 mb-8 text-zinc-600 text-xs font-mono uppercase tracking-wider">
              <span>{t('merch.worldwide')}</span>
              <span className="text-rewd-red">×</span>
              <span>{t('merch.limited')}</span>
              <span className="text-rewd-red">×</span>
              <span>{t('merch.raw')}</span>
            </div>
          </div>

          {!productsLoading && products.length > 0 && (
            <SearchFilter 
              products={products} 
              onFilteredProducts={setFilteredProducts}
            />
          )}
          
          {productsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="merch-loading">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="border border-zinc-800 bg-zinc-900/50 p-6 animate-pulse">
                  <div className="w-full h-56 bg-zinc-800 mb-4" />
                  <div className="h-4 bg-zinc-800 w-3/4 mb-2" />
                  <div className="h-3 bg-zinc-800 w-full mb-4" />
                  <div className="h-6 bg-zinc-800 w-1/3" />
                </div>
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="border border-zinc-800 bg-zinc-900/30 max-w-4xl mx-auto p-12 text-center" data-testid="no-products-found">
              <span className="inline-block px-2 py-1 bg-zinc-900 border border-zinc-700 text-zinc-400 text-xs font-mono uppercase mb-4">
                {products.length === 0 ? t('merch.soon') : "[EMPTY]"}
              </span>
              <h3 className="text-2xl font-bold mb-4 text-zinc-300 font-mono uppercase tracking-wider">
                {products.length === 0 ? t('merch.firstDrop') : t('merch.noProducts')}
              </h3>
              <p className="text-zinc-500 font-mono text-sm">
                {products.length === 0 
                  ? `${t('merch.firstDropDesc')} ${t('merch.signUpPrompt')}`
                  : "try different filters."
                }
              </p>
            </div>
          ) : (
            <div className="space-y-12">
              {/* Products Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="merch-products-grid">
                {filteredProducts.map((product: Product, index: number) => (
                  <Link key={product.id} href={`/product/${product.id}`}>
                    <div 
                      className="group relative bg-zinc-900/50 border border-zinc-800 overflow-hidden cursor-pointer transition-all duration-300 hover:border-rewd-red/50 hover:bg-zinc-900"
                      data-testid={`product-card-${product.id}`}
                    >
                      {/* Product image */}
                      <div className="relative overflow-hidden">
                        {product.imageUrl && (
                          <LazyImage 
                            src={product.imageUrl} 
                            alt={product.name}
                            className="w-full h-64 object-cover transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0 grayscale-[30%]"
                            placeholder="..."
                            data-testid={`product-image-${product.id}`}
                          />
                        )}
                        {/* Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
                        
                        {/* Index badge */}
                        <span className="absolute top-3 left-3 px-2 py-1 bg-zinc-900 border border-zinc-700 text-zinc-400 text-xs font-mono uppercase">
                          [{String(index + 1).padStart(2, '0')}]
                        </span>
                      </div>
                      
                      {/* Product info */}
                      <div className="p-5">
                        <h3 className="text-base font-bold mb-2 text-zinc-300 group-hover:text-rewd-red transition-colors font-mono uppercase tracking-wide" data-testid={`product-name-${product.id}`}>
                          {product.name}
                        </h3>
                        <p className="text-zinc-600 mb-4 line-clamp-2 text-xs font-mono" data-testid={`product-description-${product.id}`}>
                          {product.description}
                        </p>
                        <div className="flex items-center justify-between border-t border-zinc-800 pt-4">
                          <p className="text-xl font-black text-rewd-red font-mono" data-testid={`product-price-${product.id}`}>
                            {product.price} {product.currency}
                          </p>
                          <span className="text-zinc-600 group-hover:text-rewd-red transition-colors font-mono text-xs uppercase">
                            {t('merch.explore')}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
          
          {/* Email Signup Section */}
          <div className="border-t border-b border-zinc-800 max-w-3xl mx-auto mt-16 py-12" data-testid="merch-newsletter-card">
            <div className="text-center">
              <p className="text-zinc-600 text-xs font-mono uppercase tracking-widest mb-4">
                // {t('merch.newsletter')}
              </p>
              <h2 className="text-xl font-bold mb-6 text-zinc-400 font-mono uppercase" data-testid="merch-newsletter-title">
                {t('merch.newsletterDesc')}
              </h2>
              
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" data-testid="merch-signup-form">
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t('merch.email')}
                  className="flex-1 bg-zinc-900 border-zinc-700 text-zinc-300 placeholder:text-zinc-600 font-mono text-sm h-12"
                  required
                  data-testid="input-merch-email"
                />
                <Button 
                  type="submit" 
                  className="bg-zinc-800 text-zinc-400 hover:bg-rewd-red hover:text-white font-mono uppercase text-sm tracking-wider h-12 px-8"
                  disabled={merchSignupMutation.isPending}
                  data-testid="button-merch-notify"
                >
                  {merchSignupMutation.isPending ? "..." : t('merch.joinList')}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </main>
      
      <BackToTop />
      <div className="relative">
        <PirateLootEasterEgg />
        <Footer />
      </div>
    </div>
  );
}