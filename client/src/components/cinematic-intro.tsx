import { useState, useEffect, useCallback } from "react";

interface CinematicIntroProps {
  onComplete: () => void;
}

export default function CinematicIntro({ onComplete }: CinematicIntroProps) {
  const [stage, setStage] = useState(0);
  
  const runIntro = useCallback(() => {
    setStage(1);
    
    const t1 = setTimeout(() => setStage(2), 100);
    const t2 = setTimeout(() => setStage(3), 1800);
    const t3 = setTimeout(() => {
      setStage(0);
      sessionStorage.setItem('rewd-intro-seen', 'true');
      window.dispatchEvent(new CustomEvent('intro-complete'));
      onComplete();
    }, 2600);
    
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onComplete]);
  
  useEffect(() => {
    if (sessionStorage.getItem('rewd-intro-seen')) {
      setStage(0);
      onComplete();
      return;
    }
    return runIntro();
  }, [onComplete, runIntro]);
  
  useEffect(() => {
    const replay = () => runIntro();
    window.addEventListener('replay-intro', replay);
    return () => window.removeEventListener('replay-intro', replay);
  }, [runIntro]);
  
  if (stage === 0) return null;
  
  return (
    <div 
      className="fixed inset-0 z-[200] bg-black flex items-center justify-center"
      style={{
        opacity: stage === 3 ? 0 : 1,
        transition: 'opacity 0.8s ease-out',
      }}
    >
      <img 
        src="/rewd-logo.png" 
        alt="REWD"
        className="w-auto"
        style={{
          height: stage >= 2 ? 'clamp(96px, 10vw, 128px)' : '50vh',
          filter: stage >= 2 
            ? 'drop-shadow(0 4px 6px rgba(0,0,0,0.3))'
            : 'drop-shadow(0 0 80px rgba(220,38,38,0.8)) drop-shadow(0 0 160px rgba(220,38,38,0.5))',
          transition: 'height 1.5s cubic-bezier(0.22, 1, 0.36, 1), filter 1s ease-out',
        }}
      />
    </div>
  );
}
