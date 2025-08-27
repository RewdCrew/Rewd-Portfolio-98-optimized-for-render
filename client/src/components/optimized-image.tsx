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

  const handleLoad = () => {
    setImageLoaded(true);
  };

  const handleError = () => {
    setImageError(true);
  };

  return (
    <div className="relative">
      {/* Loading skeleton */}
      {!imageLoaded && !imageError && (
        <div className={`absolute inset-0 bg-gray-300 animate-pulse ${className.includes('rounded') ? 'rounded-2xl' : ''}`} />
      )}
      
      {/* Optimized image with lazy loading */}
      <img
        src={src}
        sizes={sizes}
        alt={alt}
        loading={loading}
        className={`${className} transition-opacity duration-300 ${
          imageLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        onLoad={handleLoad}
        onError={handleError}
        data-testid={testId}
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