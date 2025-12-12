import { useState, useEffect, useRef } from 'react';

interface BinaryGlitchTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
  duration?: number;
  hoverLoop?: boolean;
  'data-testid'?: string;
}

export default function BinaryGlitchText({
  text,
  className = '',
  style,
  duration = 1500,
  hoverLoop = true,
  'data-testid': testId
}: BinaryGlitchTextProps) {
  const [displayText, setDisplayText] = useState('');
  const [isHovering, setIsHovering] = useState(false);
  const [hasInitialPlayed, setHasInitialPlayed] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  
  const binaryChars = '01';
  const glitchChars = '01!@#$%^&*<>[]{}|/\\';
  
  const runAnimation = (onComplete?: () => void) => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    
    const iterations = 15;
    const intervalTime = duration / iterations;
    let currentIteration = 0;
    
    intervalRef.current = setInterval(() => {
      currentIteration++;
      
      if (currentIteration >= iterations) {
        setDisplayText(text);
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
        onComplete?.();
        return;
      }
      
      const progress = currentIteration / iterations;
      const revealedCount = Math.floor(text.length * progress);
      
      let result = '';
      for (let i = 0; i < text.length; i++) {
        if (i < revealedCount) {
          result += text[i];
        } else {
          const charSet = Math.random() > 0.3 ? binaryChars : glitchChars;
          result += charSet[Math.floor(Math.random() * charSet.length)];
        }
      }
      
      setDisplayText(result);
    }, intervalTime);
  };
  
  // Initial animation on mount
  useEffect(() => {
    runAnimation(() => setHasInitialPlayed(true));
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);
  
  // Hover loop effect
  useEffect(() => {
    if (!hoverLoop || !hasInitialPlayed) return;
    
    if (isHovering) {
      const loopAnimation = () => {
        runAnimation(() => {
          if (isHovering) {
            setTimeout(loopAnimation, 100);
          }
        });
      };
      loopAnimation();
    } else {
      setDisplayText(text);
    }
    
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isHovering, hoverLoop, hasInitialPlayed, text]);
  
  return (
    <span 
      className={`${className} ${hoverLoop ? 'cursor-pointer' : ''}`}
      style={style}
      data-testid={testId}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {displayText}
    </span>
  );
}
