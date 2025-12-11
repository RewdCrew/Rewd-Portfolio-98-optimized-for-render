import { useState, useEffect } from 'react';

interface BinaryGlitchTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
  duration?: number;
  'data-testid'?: string;
}

export default function BinaryGlitchText({
  text,
  className = '',
  style,
  duration = 1500,
  'data-testid': testId
}: BinaryGlitchTextProps) {
  const [displayText, setDisplayText] = useState('');
  const [isComplete, setIsComplete] = useState(false);
  
  const binaryChars = '01';
  const glitchChars = '01!@#$%^&*<>[]{}|/\\';
  
  useEffect(() => {
    const iterations = 15;
    const intervalTime = duration / iterations;
    let currentIteration = 0;
    
    const interval = setInterval(() => {
      currentIteration++;
      
      if (currentIteration >= iterations) {
        setDisplayText(text);
        setIsComplete(true);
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
  
  return (
    <span 
      className={className}
      style={style}
      data-testid={testId}
    >
      {displayText}
    </span>
  );
}
