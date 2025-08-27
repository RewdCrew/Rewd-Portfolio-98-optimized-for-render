import React, { useState, useRef, useEffect } from 'react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  sizes?: string;
  'data-testid'?: string;
}

export default function OptimizedImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  sizes,
  'data-testid': testId
}: OptimizedImageProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const imgRef = useRef<HTMLImageElement>(null);
  const maxRetries = 2;

  const handleLoad = () => {
    setImageLoaded(true);
    setImageError(false);
  };

  const handleError = () => {
    if (retryCount < maxRetries) {
      // Retry loading after a short delay
      setTimeout(() => {
        setRetryCount(prev => prev + 1);
        if (imgRef.current) {
          imgRef.current.src = src;
        }
      }, 1000 * (retryCount + 1)); // Exponential backoff
    } else {
      setImageError(true);
    }
  };

  return (
    <div className="relative">
      {/* Loading skeleton */}
      {!imageLoaded && !imageError && (
        <div className={`absolute inset-0 bg-gray-300 animate-pulse ${className.includes('rounded') ? 'rounded-2xl' : ''}`} />
      )}
      
      {/* Optimized image with lazy loading */}
      <img
        ref={imgRef}
        src={src}
        sizes={sizes || "(max-width: 480px) 100vw, (max-width: 768px) 90vw, (max-width: 1024px) 75vw, 50vw"}
        alt={alt}
        loading={loading}
        className={`${className} transition-opacity duration-300 ${
          imageLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        onLoad={handleLoad}
        onError={handleError}
        data-testid={testId}
        crossOrigin="anonymous"
        decoding="async"
        style={{ maxWidth: '100%', height: 'auto' }}
      />
      
      {/* Error state */}
      {imageError && (
        <div className={`absolute inset-0 flex items-center justify-center bg-gray-200 text-gray-500 text-sm ${className.includes('rounded') ? 'rounded-2xl' : ''}`}>
          Failed to load image
        </div>
      )}
    </div>
  );
}