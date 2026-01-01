import { useState, useEffect, useCallback } from "react";

interface CinematicIntroProps {
  onComplete: () => void;
}

export default function CinematicIntro({ onComplete }: CinematicIntroProps) {
  const [phase, setPhase] = useState<'hold' | 'zoom' | 'fade' | 'done'>('hold');
  const [isReplaying, setIsReplaying] = useState(false);
  
  const playIntro = useCallback(() => {
    setPhase('hold');
    
    const holdTimer = setTimeout(() => {
      setPhase('zoom');
    }, 800);
    
    const zoomTimer = setTimeout(() => {
      setPhase('fade');
    }, 2000);
    
    const fadeTimer = setTimeout(() => {
      setPhase('done');
      setIsReplaying(false);
      sessionStorage.setItem('rewd-intro-seen', 'true');
      onComplete();
    }, 2800);
    
    return () => {
      clearTimeout(holdTimer);
      clearTimeout(zoomTimer);
      clearTimeout(fadeTimer);
    };
  }, [onComplete]);
  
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
      setIsReplaying(true);
      playIntro();
    };
    
    window.addEventListener('replay-intro', handleReplay);
    return () => window.removeEventListener('replay-intro', handleReplay);
  }, [playIntro]);
  
  if (phase === 'done') return null;
  
  return (
    <div 
      className="fixed inset-0 z-[200] flex items-center justify-center bg-rewd-black"
      style={{
        opacity: phase === 'fade' ? 0 : 1,
        transition: phase === 'fade' ? 'opacity 0.8s ease-out' : 'none',
      }}
    >
      <div 
        className="absolute inset-0 overflow-hidden pointer-events-none"
        style={{
          opacity: phase === 'hold' ? 1 : 0,
          transition: 'opacity 1s ease-out',
        }}
      >
        <div 
          className="absolute w-[800px] h-[800px] rounded-full blur-[150px] opacity-40"
          style={{
            background: 'radial-gradient(circle, rgba(220,38,38,0.6) 0%, rgba(220,38,38,0) 70%)',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            animation: 'pulse 2s ease-in-out infinite',
          }}
        />
      </div>
      
      <div
        className="relative z-10 transition-all"
        style={{
          transform: phase === 'hold' 
            ? 'scale(3) translateY(0)' 
            : 'scale(1) translateY(-30vh)',
          opacity: phase === 'fade' ? 0 : 1,
          transition: phase === 'zoom' || phase === 'fade'
            ? 'transform 1.2s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.8s ease-out' 
            : 'none',
        }}
      >
        <img 
          src="/rewd-logo.png" 
          alt="REWD" 
          className="h-24 md:h-32 w-auto"
          style={{
            filter: 'drop-shadow(0 0 60px rgba(220,38,38,0.8)) drop-shadow(0 0 120px rgba(220,38,38,0.4))',
          }}
        />
      </div>
      
      <div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        style={{
          opacity: phase === 'hold' ? 0.6 : 0,
          transition: 'opacity 0.5s ease-out',
        }}
      >
        <div className="flex gap-1">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2 h-2 bg-rewd-red rounded-full"
              style={{
                animation: 'bounce 1s ease-in-out infinite',
                animationDelay: `${i * 0.15}s`,
              }}
            />
          ))}
        </div>
      </div>
      
      <style>{`
        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
            opacity: 0.4;
          }
          50% {
            transform: translateY(-8px);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}
