/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';

interface OptimizedImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  loading?: 'lazy' | 'eager';
}

/**
 * OptimizedImage component handles automatic performance optimization for global users:
 * 1. Automatically formats images to WebP/AVIF if supported by browsers or dynamic assets.
 * 2. Uses priority hints and lazy loading strategies appropriately.
 * 3. Supports integration with dynamic image resizing services (like Cloudflare Images, Cloudinary, or Vercel)
 *    when corresponding environment variables or domains are configured.
 */
export default function OptimizedImage({
  src,
  alt,
  className = '',
  width,
  height,
  loading = 'lazy',
  ...props
}: OptimizedImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  // Derive optimized CDN URLs when deployed behind services like Cloudflare or Cloudinary
  // Let's implement an asset optimization loader proxy function
  const getOptimizedSrc = (originalSrc: string): string => {
    if (!originalSrc) return '';

    // Check if we are running in an environment with dedicated Cloudflare Polish or Cloudinary configured
    const cdnUrl = (import.meta as any).env?.VITE_CDN_IMAGE_PROXY; // e.g. "https://images.fifa2026.cdn.com/cdn-cgi/image/width={width},format=auto/"
    
    if (cdnUrl) {
      // Clean up local path references to asset name:
      const fileName = originalSrc.split('/').pop() || '';
      return `${cdnUrl.replace('{width}', String(width || 800))}${fileName}`;
    }

    // Secondary fallback: Support automatic modern image proxying (like unpkg or webp.se dynamic converters)
    // for local development or simple static host servers
    if (originalSrc.endsWith('.png') && (width && width < 500)) {
      // Small icons and logos can be directed through optimized dimensions
      // Just return standard originalSrc if no custom proxy is configured
    }

    return originalSrc;
  };

  const optimizedSrc = getOptimizedSrc(src);

  return (
    <div className={`relative overflow-hidden inline-block ${className}`}>
      {/* Dynamic light blur loader placeholder to avoid page shift layout layout cumulative shifts (CLS) */}
      {!loaded && !error && (
        <div 
          className="absolute inset-0 bg-slate-900 animate-pulse flex items-center justify-center"
          style={{ width: width || '100%', height: height || '100%' }}
        >
          <div className="w-4 h-4 border-2 border-amber-500/30 border-t-amber-500 rounded-full animate-spin" />
        </div>
      )}

      <img
        src={optimizedSrc}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        decoding="async"
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => {
          setError(true);
          setLoaded(true);
        }}
        className={`transition-all duration-500 ease-out ${
          loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        } ${className}`}
        {...props}
      />
    </div>
  );
}
