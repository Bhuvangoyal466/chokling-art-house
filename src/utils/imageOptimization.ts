/**
 * Utility functions for image optimization
 */

/**
 * Optimizes Cloudinary URLs by adding format and quality parameters
 * @param url - The original Cloudinary URL
 * @param options - Optional parameters for customization
 * @returns Optimized URL with f_auto and q_auto
 */
export const optimizeCloudinaryUrl = (
  url: string,
  options: {
    width?: number;
    height?: number;
    quality?: 'auto' | 'auto:good' | 'auto:best' | 'auto:low';
    format?: 'auto' | 'webp' | 'avif';
    crop?: 'fill' | 'fit' | 'scale';
  } = {}
): string => {
  if (!url.includes('res.cloudinary.com')) {
    return url;
  }

  const {
    width,
    height,
    quality = 'auto',
    format = 'auto',
    crop = 'fill'
  } = options;

  // Split URL to insert optimization parameters
  const urlParts = url.split('/upload/');
  if (urlParts.length !== 2) {
    return url;
  }

  const transformations = [];
  
  // Add quality optimization
  transformations.push(`q_${quality}`);
  
  // Add format optimization
  transformations.push(`f_${format}`);
  
  // Add dimensions if provided
  if (width) transformations.push(`w_${width}`);
  if (height) transformations.push(`h_${height}`);
  if (width || height) transformations.push(`c_${crop}`);
  
  // Add progressive loading for better perceived performance
  transformations.push('fl_progressive');
  
  // Add immutable caching for better CDN performance
  transformations.push('fl_immutable_cache');

  const optimizedUrl = `${urlParts[0]}/upload/${transformations.join(',')}/${urlParts[1]}`;
  
  return optimizedUrl;
};

/**
 * Generates responsive image URLs for different screen sizes
 * @param url - The original Cloudinary URL
 * @returns Object with different sized URLs
 */
export const getResponsiveImageUrls = (url: string) => {
  return {
    mobile: optimizeCloudinaryUrl(url, { width: 480, quality: 'auto:good' }),
    tablet: optimizeCloudinaryUrl(url, { width: 768, quality: 'auto:good' }),
    desktop: optimizeCloudinaryUrl(url, { width: 1200, quality: 'auto:best' }),
    large: optimizeCloudinaryUrl(url, { width: 1920, quality: 'auto:best' }),
  };
};

/**
 * Creates a srcSet string for responsive images
 * @param url - The original Cloudinary URL
 * @returns srcSet string for responsive images
 */
export const createResponsiveSrcSet = (url: string): string => {
  const urls = getResponsiveImageUrls(url);
  return [
    `${urls.mobile} 480w`,
    `${urls.tablet} 768w`,
    `${urls.desktop} 1200w`,
    `${urls.large} 1920w`
  ].join(', ');
};

/**
 * Preloads critical images for better performance
 * @param urls - Array of image URLs to preload
 */
export const preloadImages = (urls: string[]) => {
  urls.forEach((url) => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = optimizeCloudinaryUrl(url, { quality: 'auto:good' });
    document.head.appendChild(link);
  });
};

/**
 * Lazy loading image component with intersection observer
 * @param src - Image source URL
 * @param alt - Alt text
 * @param className - CSS classes
 * @param options - Optimization options
 */
export const createLazyImage = (
  src: string,
  alt: string,
  className?: string,
  options?: Parameters<typeof optimizeCloudinaryUrl>[1]
) => {
  return {
    src: optimizeCloudinaryUrl(src, options),
    srcSet: createResponsiveSrcSet(src),
    sizes: '(max-width: 480px) 480px, (max-width: 768px) 768px, (max-width: 1200px) 1200px, 1920px',
    alt,
    className,
    loading: 'lazy' as const,
    decoding: 'async' as const,
  };
};