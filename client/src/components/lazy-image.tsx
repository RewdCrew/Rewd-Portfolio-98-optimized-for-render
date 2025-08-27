import { useState, useRef, useEffect } from 'react';

interface LazyImageProps {
  src: string;
  alt: string;
  className?: string;
  placeholder?: string;
  'data-testid'?: string;
}

export function LazyImage({ src, alt, className = '', placeholder, 'data-testid': testId }: LazyImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const imgRef = useRef<HTMLImageElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const maxRetries = 2;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { 
        threshold: 0.1,
        rootMargin: '50px' // Load images slightly before they come into view for smoother mobile scrolling
      }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleError = () => {
    if (retryCount < maxRetries) {
      setTimeout(() => {
        setRetryCount(prev => prev + 1);
        setHasError(false);
        if (imageRef.current) {
          imageRef.current.src = src;
        }
      }, 1000 * (retryCount + 1));
    } else {
      setHasError(true);
    }
  };

  return (
    <div ref={imgRef} className={`relative overflow-hidden ${className}`}>
      {!isLoaded && !hasError && (
        <div className={`absolute inset-0 bg-gray-200 animate-pulse flex items-center justify-center ${className}`}>
          {placeholder && <span className="text-gray-400 text-sm">{placeholder}</span>}
          {retryCount > 0 && !placeholder && (
            <span className="text-gray-400 text-xs">Retrying...</span>
          )}
        </div>
      )}
      
      {hasError && (
        <div className={`absolute inset-0 bg-gray-100 flex items-center justify-center ${className}`}>
          <span className="text-gray-500 text-xs">Failed to load</span>
        </div>
      )}
      
      {isInView && !hasError && (
        <img
          ref={imageRef}
          src={src}
          alt={alt}
          className={`transition-opacity duration-300 ${isLoaded ? 'opacity-100' : 'opacity-0'} ${className}`}
          onLoad={() => setIsLoaded(true)}
          onError={handleError}
          data-testid={testId}
          crossOrigin="anonymous"
          decoding="async"
          loading="lazy"
          style={{ maxWidth: '100%', height: 'auto' }}
        />
      )}
    </div>
  );
}