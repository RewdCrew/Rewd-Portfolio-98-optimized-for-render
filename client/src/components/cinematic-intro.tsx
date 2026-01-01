import { useState, useEffect, useCallback, useLayoutEffect } from "react";

interface CinematicIntroProps {
  onComplete: () => void;
}

export default function CinematicIntro({ onComplete }: CinematicIntroProps) {
  const [phase, setPhase] = useState<'initial' | 'glow' | 'expand' | 'hold' | 'zoom' | 'fade' | 'done'>('initial');
  const [targetPosition, setTargetPosition] = useState({ x: 0, y: 0 });
  
  const measureHeroLogo = useCallback(() => {
    const heroLogo = document.querySelector('[data-hero-logo="true"]');
    if (heroLogo) {
      const rect = heroLogo.getBoundingClientRect();
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      const logoHeight = window.innerWidth >= 768 ? 128 : 96;
      const logoCenterY = rect.top + rect.height / 2;
      const logoCenterX = rect.left + rect.width / 2;
      
      setTargetPosition({
        x: logoCenterX - centerX,
        y: logoCenterY - centerY,
      });
    }
  }, []);
  
  useLayoutEffect(() => {
    measureHeroLogo();
    window.addEventListener('resize', measureHeroLogo);
    return () => window.removeEventListener('resize', measureHeroLogo);
  }, [measureHeroLogo]);
  
  const playIntro = useCallback(() => {
    setPhase('initial');
    measureHeroLogo();
    
    const glowTimer = setTimeout(() => setPhase('glow'), 100);
    const expandTimer = setTimeout(() => setPhase('expand'), 600);
    const holdTimer = setTimeout(() => setPhase('hold'), 1400);
    const zoomTimer = setTimeout(() => {
      measureHeroLogo();
      setPhase('zoom');
    }, 2200);
    const fadeTimer = setTimeout(() => setPhase('fade'), 3400);
    const doneTimer = setTimeout(() => {
      setPhase('done');
      sessionStorage.setItem('rewd-intro-seen', 'true');
      onComplete();
    }, 4200);
    
    return () => {
      clearTimeout(glowTimer);
      clearTimeout(expandTimer);
      clearTimeout(holdTimer);
      clearTimeout(zoomTimer);
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete, measureHeroLogo]);
  
  useEffect(() => {
    const hasSeenIntro = sessionStorage.getItem('rewd-intro-seen');
    if (hasSeenIntro) {
      setPhase('done');
      onComplete();
      return;
    }
    
    return playIntro();
  }, [onComplete, playIntro]);
  
  useEffect(() => {
    const handleReplay = () => {
      playIntro();
    };
    
    window.addEventListener('replay-intro', handleReplay);
    return () => window.removeEventListener('replay-intro', handleReplay);
  }, [playIntro]);
  
  if (phase === 'done') return null;
  
  const getLogoStyle = () => {
    switch (phase) {
      case 'initial':
        return {
          transform: 'translate3d(0, 0, 0) scale(2.5)',
          opacity: 0,
          filter: 'drop-shadow(0 0 0px rgba(220,38,38,0))',
        };
      case 'glow':
        return {
          transform: 'translate3d(0, 0, 0) scale(2.5)',
          opacity: 1,
          filter: 'drop-shadow(0 0 60px rgba(220,38,38,1)) drop-shadow(0 0 120px rgba(220,38,38,0.8))',
        };
      case 'expand':
      case 'hold':
        return {
          transform: 'translate3d(0, 0, 0) scale(2.5)',
          opacity: 1,
          filter: 'drop-shadow(0 0 40px rgba(220,38,38,0.8)) drop-shadow(0 0 80px rgba(220,38,38,0.5))',
        };
      case 'zoom':
        return {
          transform: `translate3d(${targetPosition.x}px, ${targetPosition.y}px, 0) scale(1)`,
          opacity: 1,
          filter: 'drop-shadow(0 0 20px rgba(220,38,38,0.4))',
        };
      case 'fade':
        return {
          transform: `translate3d(${targetPosition.x}px, ${targetPosition.y}px, 0) scale(1)`,
          opacity: 0,
          filter: 'drop-shadow(0 0 0px rgba(220,38,38,0))',
        };
      default:
        return {};
    }
  };
  
  const getRedOverlayStyle = () => {
    const baseStyle = {
      position: 'absolute' as const,
      left: '50%',
      top: '50%',
      transform: 'translate(-50%, -50%)',
      borderRadius: '50%',
      background: 'radial-gradient(circle, rgba(220,38,38,0.9) 0%, rgba(180,28,28,0.8) 30%, rgba(140,20,20,0.6) 60%, transparent 100%)',
      pointerEvents: 'none' as const,
    };
    
    switch (phase) {
      case 'initial':
      case 'glow':
        return {
          ...baseStyle,
          width: '0px',
          height: '0px',
          opacity: 0,
          transition: 'all 0.3s ease-out',
        };
      case 'expand':
        return {
          ...baseStyle,
          width: '300vmax',
          height: '300vmax',
          opacity: 1,
          transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
        };
      case 'hold':
        return {
          ...baseStyle,
          width: '300vmax',
          height: '300vmax',
          opacity: 1,
          transition: 'all 0.3s ease-out',
        };
      case 'zoom':
      case 'fade':
        return {
          ...baseStyle,
          width: '300vmax',
          height: '300vmax',
          opacity: 0,
          transition: 'opacity 1s ease-out',
        };
      default:
        return baseStyle;
    }
  };
  
  const getContainerStyle = () => {
    if (phase === 'fade') {
      return {
        opacity: 0,
        transition: 'opacity 0.8s ease-out',
      };
    }
    return {
      opacity: 1,
      transition: 'opacity 0.8s ease-out',
    };
  };
  
  return (
    <div 
      className="fixed inset-0 z-[200] flex items-center justify-center bg-rewd-black overflow-hidden"
      style={getContainerStyle()}
    >
      <div style={getRedOverlayStyle()} />
      
      <div
        className="relative z-10"
        style={{
          ...getLogoStyle(),
          transition: phase === 'zoom' 
            ? 'transform 1.2s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.8s ease-out, filter 1s ease-out'
            : phase === 'fade'
            ? 'transform 0.5s ease-out, opacity 0.8s ease-out, filter 0.5s ease-out'
            : 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.5s ease-out, filter 0.8s ease-out',
        }}
      >
        <img 
          src="/rewd-logo.png" 
          alt="REWD" 
          className="h-24 md:h-32 w-auto"
        />
      </div>
    </div>
  );
}
