import { useState, useEffect, useRef } from "react";
import { useLanguage } from "@/contexts/language-context";

const useIntroComplete = () => {
  const [introComplete, setIntroComplete] = useState(() => {
    return sessionStorage.getItem('rewd-intro-seen') === 'true';
  });
  
  useEffect(() => {
    const checkIntro = () => {
      setIntroComplete(sessionStorage.getItem('rewd-intro-seen') === 'true');
    };
    
    const handleIntroComplete = () => setIntroComplete(true);
    const handleIntroReplay = () => setIntroComplete(false);
    
    window.addEventListener('intro-complete', handleIntroComplete);
    window.addEventListener('replay-intro', handleIntroReplay);
    window.addEventListener('storage', checkIntro);
    
    return () => {
      window.removeEventListener('intro-complete', handleIntroComplete);
      window.removeEventListener('replay-intro', handleIntroReplay);
      window.removeEventListener('storage', checkIntro);
    };
  }, []);
  
  return introComplete;
};

const heroImage = "/assets/DSC_6557_WEBB_1756159207751.jpg";

const confettiColors = ['#dc2626', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#8b5cf6', '#ec4899'];

export default function HeroSection() {
  const { t } = useLanguage();
  const [mousePosition, setMousePosition] = useState({ x: 0.5, y: 0.5 });
  const [scrollY, setScrollY] = useState(0);
  const [logoPop, setLogoPop] = useState(false);
  const introComplete = useIntroComplete();
  const [confetti, setConfetti] = useState<Array<{ id: number; x: number; y: number; tx: number; ty: number; color: string; rotation: number; scale: number; delay: number }>>([]);
  const [sparkles, setSparkles] = useState<Array<{ id: number; x: number; y: number; delay: number }>>([]);
  const typedKeysRef = useRef<string>("");
  const sectionRef = useRef<HTMLElement>(null);
  
  const triggerEasterEgg = () => {
    setLogoPop(true);
    
    const newConfetti = Array.from({ length: 50 }, (_, i) => {
      const angle = (Math.random() * Math.PI * 2);
      const distance = 80 + Math.random() * 120;
      return {
        id: Date.now() + i,
        x: 50,
        y: 50,
        tx: Math.cos(angle) * distance,
        ty: Math.sin(angle) * distance,
        color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
        rotation: Math.random() * 360,
        scale: 0.5 + Math.random() * 0.5,
        delay: Math.random() * 0.1,
      };
    });
    setConfetti(newConfetti);
    
    const newSparkles = Array.from({ length: 12 }, (_, i) => ({
      id: Date.now() + i + 100,
      x: 50 + (Math.random() - 0.5) * 40,
      y: 35 + (Math.random() - 0.5) * 20,
      delay: Math.random() * 0.3,
    }));
    setSparkles(newSparkles);
    
    setTimeout(() => {
      setLogoPop(false);
      setConfetti([]);
      setSparkles([]);
    }, 1200);
  };
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        setMousePosition({ 
          x: Math.max(0, Math.min(1, x)), 
          y: Math.max(0, Math.min(1, y)) 
        });
      }
    };
    
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if (key.length === 1 && key.match(/[a-z]/)) {
        typedKeysRef.current += key;
        if (typedKeysRef.current.length > 4) {
          typedKeysRef.current = typedKeysRef.current.slice(-4);
        }
        if (typedKeysRef.current === "rewd") {
          triggerEasterEgg();
          typedKeysRef.current = "";
        }
      }
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const parallaxOffset = scrollY * 0.3;
  const mouseOffsetX = (mousePosition.x - 0.5) * 20;
  const mouseOffsetY = (mousePosition.y - 0.5) * 20;
  
  return (
    <section 
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center bg-rewd-black relative overflow-hidden"
    >
      {/* Animated Gradient Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Large red orb - follows mouse */}
        <div 
          className="absolute w-[600px] h-[600px] rounded-full blur-[120px] opacity-30 transition-transform duration-[2000ms] ease-out"
          style={{
            background: 'radial-gradient(circle, rgba(220,38,38,0.8) 0%, rgba(220,38,38,0) 70%)',
            left: `calc(${mousePosition.x * 100}% - 300px)`,
            top: `calc(${mousePosition.y * 100}% - 300px + ${parallaxOffset * 0.5}px)`,
          }}
        />
        
        {/* Secondary purple orb - inverse mouse movement */}
        <div 
          className="absolute w-[400px] h-[400px] rounded-full blur-[100px] opacity-20 transition-transform duration-[2500ms] ease-out"
          style={{
            background: 'radial-gradient(circle, rgba(139,92,246,0.8) 0%, rgba(139,92,246,0) 70%)',
            right: `calc(${mousePosition.x * 100}% - 200px)`,
            bottom: `calc(${mousePosition.y * 100}% - 200px)`,
          }}
        />
        
        {/* Accent orange orb - subtle movement */}
        <div 
          className="absolute w-[300px] h-[300px] rounded-full blur-[80px] opacity-25 transition-transform duration-[3000ms] ease-out"
          style={{
            background: 'radial-gradient(circle, rgba(249,115,22,0.7) 0%, rgba(249,115,22,0) 70%)',
            left: `calc(20% + ${mouseOffsetX * 0.5}px)`,
            bottom: `calc(10% + ${mouseOffsetY * 0.5}px - ${parallaxOffset * 0.3}px)`,
          }}
        />
      </div>

      {/* Animated Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03] transition-transform duration-500 ease-out"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
          transform: `translate(${mouseOffsetX * 0.3}px, ${mouseOffsetY * 0.3 + parallaxOffset * 0.1}px)`,
        }}
      />

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full opacity-30"
            style={{
              left: `${(i * 17) % 100}%`,
              top: `${(i * 23) % 100}%`,
              transform: `translateY(${Math.sin((scrollY * 0.01) + i) * 20 + mouseOffsetY * (i % 3) * 0.1}px)`,
              transition: 'transform 0.5s ease-out',
              animationDelay: `${i * 0.2}s`,
            }}
          />
        ))}
      </div>

      {/* Main Background Image with Parallax */}
      <div className="absolute inset-0 bg-gradient-overlay"></div>
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-40 transition-transform duration-300 ease-out"
        style={{
          backgroundImage: `url(${heroImage})`,
          transform: `scale(1.1) translate(${mouseOffsetX * 0.1}px, ${mouseOffsetY * 0.1 + parallaxOffset * 0.2}px)`,
        }}
      />

      {/* Vignette Overlay */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.4) 100%)',
        }}
      />
      
      {/* Content */}
      <div 
        className="relative z-10 text-center text-rewd-white px-4 transition-transform duration-300 ease-out"
        style={{
          transform: `translateY(${-parallaxOffset * 0.5}px)`,
        }}
      >
        <div className="mb-6 flex justify-center relative" data-testid="hero-title">
          {/* Confetti */}
          {confetti.map((piece) => (
            <div
              key={piece.id}
              className="absolute pointer-events-none animate-confetti-burst"
              style={{
                left: `${piece.x}%`,
                top: `${piece.y}%`,
                '--tx': `${piece.tx}px`,
                '--ty': `${piece.ty}px`,
                animationDelay: `${piece.delay}s`,
              } as React.CSSProperties}
            >
              <div 
                className="w-3 h-3"
                style={{ 
                  backgroundColor: piece.color,
                  clipPath: piece.rotation > 180 ? 'polygon(50% 0%, 100% 100%, 0% 100%)' : 'none',
                  borderRadius: piece.rotation <= 180 ? '50%' : '2px',
                  transform: `scale(${piece.scale})`,
                }}
              />
            </div>
          ))}
          
          {/* Sparkles */}
          {sparkles.map((sparkle) => (
            <div
              key={sparkle.id}
              className="absolute pointer-events-none animate-sparkle"
              style={{
                left: `${sparkle.x}%`,
                top: `${sparkle.y}%`,
                animationDelay: `${sparkle.delay}s`,
              }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path 
                  d="M12 0L14 10L24 12L14 14L12 24L10 14L0 12L10 10L12 0Z" 
                  fill="white"
                  className="drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]"
                />
              </svg>
            </div>
          ))}
          
          {/* Glow behind logo */}
          {logoPop && (
            <div 
              className="absolute inset-0 flex justify-center items-center pointer-events-none"
              style={{
                transform: 'scale(1.2)',
              }}
            >
              <div className="w-32 h-32 rounded-full bg-rewd-red blur-[40px] opacity-10 animate-pulse" />
            </div>
          )}
          
          <img 
            src="/rewd-logo.png" 
            alt="REWD" 
            data-hero-logo="true"
            className={`h-24 md:h-32 w-auto filter transition-all ${logoPop ? 'duration-150' : 'duration-300'}`}
            style={{
              transform: logoPop 
                ? 'scale(1.8) rotate(-5deg)' 
                : `translate(${mouseOffsetX * 0.05}px, ${mouseOffsetY * 0.05}px)`,
              filter: logoPop 
                ? 'drop-shadow(0 0 40px rgba(220,38,38,1)) drop-shadow(0 0 80px rgba(220,38,38,0.6))' 
                : 'drop-shadow(0 4px 6px rgba(0,0,0,0.3))',
              opacity: introComplete ? 1 : 0,
            }}
          />
        </div>
        <h2 
          className="text-2xl md:text-4xl font-bold mb-4 text-shadow transition-transform duration-300" 
          data-testid="hero-subtitle"
          style={{
            transform: `translate(${mouseOffsetX * 0.03}px, ${mouseOffsetY * 0.03}px)`,
          }}
        >
          {t('hero.name')}
        </h2>
        <p 
          className="text-xl md:text-2xl mb-8 text-shadow transition-transform duration-300" 
          data-testid="hero-description"
          style={{
            transform: `translate(${mouseOffsetX * 0.02}px, ${mouseOffsetY * 0.02}px)`,
          }}
        >
          {t('hero.title')}
        </p>
        <a 
          href="#about" 
          className="inline-block bg-rewd-red text-rewd-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-red-700 transition-all duration-300 hover-scale shadow-lg hover:shadow-rewd-red/50"
          data-testid="button-discover-journey"
        >
          {t('hero.cta')}
        </a>
      </div>

    </section>
  );
}
