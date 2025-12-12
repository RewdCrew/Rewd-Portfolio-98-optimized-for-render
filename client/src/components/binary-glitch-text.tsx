import { useState, useEffect, useCallback } from 'react';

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
  const [animationKey, setAnimationKey] = useState(0);
  
  const binaryChars = '01';
  const glitchChars = '01!@#$%^&*<>[]{}|/\\';
  
  const runAnimation = useCallback(() => {
    const iterations = 15;
    const intervalTime = duration / iterations;
    let currentIteration = 0;
    
    const interval = setInterval(() => {
      currentIteration++;
      
      if (currentIteration >= iterations) {
        setDisplayText(text);
        clearInterval(interval);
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
    
    return () => clearInterval(interval);
  }, [text, duration]);
  
  useEffect(() => {
    const cleanup = runAnimation();
    return cleanup;
  }, [runAnimation, animationKey]);
  
  const handleMouseEnter = () => {
    if (hoverLoop) {
      setAnimationKey(prev => prev + 1);
    }
  };
  
  return (
    <span 
      className={`${className} ${hoverLoop ? 'cursor-pointer' : ''}`}
      style={style}
      data-testid={testId}
      onMouseEnter={handleMouseEnter}
    >
      {displayText}
    </span>
  );
}
