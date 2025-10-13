import { useState, useRef, useEffect } from "react";
import { useInView } from "react-intersection-observer";
import { optimizeCloudinaryUrl, createLazyImage } from "@/utils/imageOptimization";
import { cn } from "@/lib/utils";

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  quality?: 'auto' | 'auto:good' | 'auto:best' | 'auto:low';
  format?: 'auto' | 'webp' | 'avif';
  priority?: boolean;
  onLoad?: () => void;
  onError?: () => void;
}

export const OptimizedImage = ({
  src,
  alt,
  className,
  width,
  height,
  quality = 'auto:good',
  format = 'auto',
  priority = false,
  onLoad,
  onError,
}: OptimizedImageProps) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [imageSrc, setImageSrc] = useState<string>("");
  
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
    skip: priority, // Skip intersection observer for priority images
  });

  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (priority || inView) {
      const optimizedUrl = src.includes('cloudinary.com') 
        ? optimizeCloudinaryUrl(src, { width, height, quality, format })
        : src;
      setImageSrc(optimizedUrl);
    }
  }, [inView, priority, src, width, height, quality, format]);

  const handleLoad = () => {
    setIsLoaded(true);
    onLoad?.();
  };

  const handleError = () => {
    setHasError(true);
    onError?.();
  };

  const imageProps = src.includes('cloudinary.com') 
    ? createLazyImage(src, alt, className, { width, height, quality, format })
    : { src, alt, className, loading: 'lazy' as const, decoding: 'async' as const };

  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      {/* Loading placeholder */}
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 bg-muted animate-pulse flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      )}
      
      {/* Error fallback */}
      {hasError && (
        <div className="absolute inset-0 bg-muted flex items-center justify-center">
          <p className="text-muted-foreground text-sm font-futura body-text">Failed to load image</p>
        </div>
      )}

      {/* Actual image */}
      {imageSrc && (
        <img
          ref={imgRef}
          {...imageProps}
          src={imageSrc}
          onLoad={handleLoad}
          onError={handleError}
          className={cn(
            "transition-opacity duration-300",
            isLoaded ? "opacity-100" : "opacity-0",
            className
          )}
          style={{
            willChange: isLoaded ? 'auto' : 'opacity',
          }}
        />
      )}
    </div>
  );
};

interface GalleryImageProps {
  src: string;
  alt: string;
  className?: string;
  onClick?: () => void;
  category?: string;
}

export const GalleryImage = ({
  src,
  alt,
  className,
  onClick,
  category,
}: GalleryImageProps) => {
  return (
    <div 
      className={cn(
        "relative overflow-hidden cursor-pointer group rounded-lg",
        "hover:shadow-xl transition-all duration-300",
        "will-change-transform", // GPU acceleration
        className
      )}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          onClick?.();
        }
      }}
    >
      <OptimizedImage
        src={src}
        alt={alt}
        width={600}
        height={400}
        quality="auto:good"
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
      
      {/* Category badge */}
      {category && (
        <div className="absolute top-2 left-2 px-2 py-1 bg-black/70 text-white text-xs rounded-md backdrop-blur-sm">
          {category}
        </div>
      )}
      
      {/* Zoom icon */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
          <svg
            className="w-6 h-6 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default OptimizedImage;
