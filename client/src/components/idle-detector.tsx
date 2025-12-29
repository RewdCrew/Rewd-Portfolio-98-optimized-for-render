import { useState, useEffect, useRef } from "react";

export default function IdleDetector() {
  const [showPopup, setShowPopup] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const idleTime = 2 * 60 * 1000; // 2 minutes
  
  const resetTimer = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    if (!showPopup) {
      timeoutRef.current = setTimeout(() => {
        setShowPopup(true);
      }, idleTime);
    }
  };
  
  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setShowPopup(false);
      setIsClosing(false);
      resetTimer();
    }, 300);
  };
  
  useEffect(() => {
    const events = ['mousedown', 'mousemove', 'keydown', 'scroll', 'touchstart', 'click'];
    
    events.forEach(event => {
      document.addEventListener(event, resetTimer);
    });
    
    resetTimer();
    
    return () => {
      events.forEach(event => {
        document.removeEventListener(event, resetTimer);
      });
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [showPopup]);
  
  if (!showPopup) return null;
  
  return (
    <div 
      className={`fixed inset-0 z-[100] flex items-center justify-center transition-all duration-300 ${isClosing ? 'opacity-0' : 'opacity-100'}`}
      style={{
        background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.95) 100%)',
        backdropFilter: 'blur(8px)',
      }}
    >
      <div 
        className={`relative max-w-md w-full mx-4 transition-all duration-300 ${isClosing ? 'scale-90 opacity-0' : 'scale-100 opacity-100'}`}
        style={{
          animation: isClosing ? 'none' : 'popIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        }}
      >
        <div className="absolute -inset-1 bg-gradient-to-r from-rewd-red via-orange-500 to-rewd-red rounded-2xl blur-lg opacity-50 animate-pulse" />
        
        <div className="relative bg-zinc-900 border border-zinc-700 rounded-2xl p-8 text-center overflow-hidden">
          <div 
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
            }}
          />
          
          <div className="relative z-10">
            <div 
              className="text-7xl mb-6 inline-block"
              style={{
                animation: 'float 3s ease-in-out infinite',
              }}
            >
              🎤
            </div>
            
            <div className="flex justify-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <div 
                  key={i}
                  className="w-1 bg-rewd-red rounded-full"
                  style={{
                    height: '20px',
                    animation: `soundBar 0.8s ease-in-out infinite`,
                    animationDelay: `${i * 0.1}s`,
                  }}
                />
              ))}
            </div>
            
            <h2 className="text-2xl font-bold text-white mb-2 font-mono tracking-wide">
              Still vibing?
            </h2>
            
            <p className="text-zinc-400 mb-6 font-mono text-sm">
              You've been quiet for a while...
              <br />
              <span className="text-zinc-500">The beat awaits your return!</span>
            </p>
            
            <button
              onClick={handleClose}
              className="group relative px-8 py-3 bg-rewd-red text-white font-bold rounded-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-rewd-red/30"
            >
              <span className="relative z-10 font-mono uppercase tracking-wider text-sm flex items-center gap-2 justify-center">
                <span>I'm here!</span>
                <span className="text-lg">🔥</span>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-orange-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
            
            <div className="mt-6 flex justify-center gap-2">
              {['🎵', '🎶', '🎵'].map((note, i) => (
                <span 
                  key={i}
                  className="text-xl opacity-30"
                  style={{
                    animation: `fadeFloat 2s ease-in-out infinite`,
                    animationDelay: `${i * 0.3}s`,
                  }}
                >
                  {note}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes popIn {
          0% {
            transform: scale(0.8) translateY(20px);
            opacity: 0;
          }
          100% {
            transform: scale(1) translateY(0);
            opacity: 1;
          }
        }
        
        @keyframes float {
          0%, 100% {
            transform: translateY(0) rotate(-5deg);
          }
          50% {
            transform: translateY(-10px) rotate(5deg);
          }
        }
        
        @keyframes soundBar {
          0%, 100% {
            height: 8px;
          }
          50% {
            height: 24px;
          }
        }
        
        @keyframes fadeFloat {
          0%, 100% {
            opacity: 0.2;
            transform: translateY(0);
          }
          50% {
            opacity: 0.5;
            transform: translateY(-5px);
          }
        }
      `}</style>
    </div>
  );
}
