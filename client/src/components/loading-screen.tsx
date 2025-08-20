import React, { useEffect, useState } from "react";
import rewdLogo from "@assets/Rewd logo_1755702000922.png";

interface LoadingScreenProps {
  onLoadingComplete: () => void;
}

export default function LoadingScreen({ onLoadingComplete }: LoadingScreenProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onLoadingComplete, 500); // Wait for fade-out animation
    }, 2500); // Show loader for 2.5 seconds

    return () => clearTimeout(timer);
  }, [onLoadingComplete]);

  if (!isVisible) {
    return null;
  }

  return (
    <div className={`loading-screen ${!isVisible ? 'fade-out' : ''}`}>
      <div className="flex flex-col items-center justify-center space-y-8">
        {/* Custom Rewd Logo Loader */}
        <div className="relative">
          <div className="rewd-loader"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <img 
              src={rewdLogo} 
              alt="Rewd Logo" 
              className="w-12 h-12 object-contain animate-pulse"
            />
          </div>
        </div>
        
        {/* Loading Text */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-2">Loading Rewd</h2>
          <p className="text-gray-400 text-sm">Preparing your experience...</p>
        </div>
      </div>
    </div>
  );
}