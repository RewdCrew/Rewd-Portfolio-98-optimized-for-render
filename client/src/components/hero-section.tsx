import { useState, useEffect, useRef } from "react";
import { useLanguage } from "@/contexts/language-context";

const heroImage = "/assets/DSC_6557_WEBB_1756159207751.jpg";

export default function HeroSection() {
  const { t } = useLanguage();
  const [mousePosition, setMousePosition] = useState({ x: 0.5, y: 0.5 });
  const [scrollY, setScrollY] = useState(0);
  const [logoPop, setLogoPop] = useState(false);
  const typedKeysRef = useRef<string>("");
  const sectionRef = useRef<HTMLElement>(null);
  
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
          setLogoPop(true);
          typedKeysRef.current = "";
          setTimeout(() => setLogoPop(false), 500);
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
        <div className="mb-6 flex justify-center" data-testid="hero-title">
          <img 
            src="/rewd-logo.png" 
            alt="REWD" 
            className={`h-24 md:h-32 w-auto filter drop-shadow-lg transition-all duration-300 ${logoPop ? 'scale-150 drop-shadow-[0_0_30px_rgba(220,38,38,0.8)]' : ''}`}
            style={{
              transform: logoPop 
                ? 'scale(1.5) translateZ(100px)' 
                : `translate(${mouseOffsetX * 0.05}px, ${mouseOffsetY * 0.05}px)`,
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
