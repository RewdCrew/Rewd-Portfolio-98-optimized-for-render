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
    }, 200);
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
      className={`fixed inset-0 z-[100] flex items-center justify-center transition-opacity duration-200 ${isClosing ? 'opacity-0' : 'opacity-100'}`}
      style={{
        background: 'rgba(0, 0, 0, 0.85)',
        backdropFilter: 'blur(4px)',
      }}
      onClick={handleClose}
    >
      <div 
        className={`relative max-w-sm w-full mx-4 transition-all duration-200 ${isClosing ? 'scale-95 opacity-0' : 'scale-100 opacity-100'}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-6 text-center">
          <div className="text-4xl mb-4">👋</div>
          
          <p className="text-zinc-300 text-sm font-mono mb-5">
            Still there?
          </p>
          
          <button
            onClick={handleClose}
            className="px-6 py-2 bg-zinc-800 hover:bg-rewd-red text-zinc-300 hover:text-white text-sm font-mono rounded transition-colors duration-200"
          >
            Yes, I'm here
          </button>
        </div>
      </div>
    </div>
  );
}
