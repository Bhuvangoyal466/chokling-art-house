import { brandLogo } from "@/config/brand";
import heroImage from "@/assets/heroimg4.png";

/**
 * Simple image preloader for critical images
 */

export const preloadCriticalImages = (urls: string[]) => {
  urls.forEach((url) => {
    const img = new Image();
    img.src = url;
  });
};

// Critical images that should be preloaded
export const CRITICAL_IMAGES = [
  brandLogo ?? "/logowhite.png",
  heroImage,
  // Add more critical images here as needed
];

// Initialize preloading on app start
export const initializeImagePreloading = () => {
  // Preload critical images
  preloadCriticalImages(CRITICAL_IMAGES);
  
  // Preload a few gallery images
  const galleryImages = [
    'https://res.cloudinary.com/divjsroxw/image/upload/v1760256994/_DSC9237_rvz55a.jpg',
    'https://res.cloudinary.com/divjsroxw/image/upload/v1760256994/_DSC9239_pmxzwx.jpg',
    'https://res.cloudinary.com/divjsroxw/image/upload/v1760256994/_DSC9240_gons8e.jpg',
  ];
  
  // Small delay to let the page render first
  setTimeout(() => {
    preloadCriticalImages(galleryImages);
  }, 500);
};