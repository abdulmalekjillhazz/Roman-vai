import React from 'react';
import { optimizeCloudinaryUrl } from '../../utils/seoHelpers.js';

export function optimizedCloudinaryUrl(src, width) {
  return optimizeCloudinaryUrl(src, width);
}

export default function FallbackImage({
  src,
  alt,
  className = '',
  fallbackSrc = '/assets/decorforall/flexible-stone-desert-gold-accent-wall-10.webp',
  cloudinaryWidth,
  decoding = 'async',
  loading = 'lazy',
  fetchPriority,
  onLoad,
  onError,
  ...props
}) {
  const optimizedSrc = optimizedCloudinaryUrl(src, cloudinaryWidth);
  const [currentSrc, setCurrentSrc] = React.useState(optimizedSrc || fallbackSrc);
  const [isLoaded, setIsLoaded] = React.useState(loading === 'eager');

  React.useEffect(() => {
    setCurrentSrc(optimizedSrc || fallbackSrc);
  }, [optimizedSrc, fallbackSrc]);

  const priorityProp = fetchPriority ? { fetchpriority: fetchPriority } : {};

  return (
    <img
      {...props}
      {...priorityProp}
      loading={loading}
      decoding={decoding}
      src={currentSrc}
      alt={alt}
      onLoad={(event) => {
        setIsLoaded(true);
        onLoad?.(event);
      }}
      className={`${className} transition-opacity duration-300 ${isLoaded ? 'opacity-100' : 'opacity-90'}`}
      onError={(event) => {
        onError?.(event);
        if (event.currentTarget.dataset.fallbackApplied === 'true') return;
        event.currentTarget.dataset.fallbackApplied = 'true';
        event.currentTarget.src = fallbackSrc;
        setCurrentSrc(fallbackSrc);
      }}
    />
  );
}
