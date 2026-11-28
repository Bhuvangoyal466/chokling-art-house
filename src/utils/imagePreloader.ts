import panorama from "@/assets/gallery/hero-himalaya.jpg";
import mountainView from "@/assets/gallery/heroimg.png";
import heritageRoom from "@/assets/gallery/room.jpg";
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
  brandLogo ?? "/logonew.jpg",
  heroImage,
  // Add more critical images here as needed
];

// Initialize preloading on app start
export const initializeImagePreloading = () => {
  // Preload critical images
  preloadCriticalImages(CRITICAL_IMAGES);
  
  // Preload a few gallery images
  const galleryImages = [panorama, mountainView, heritageRoom];
  
  // Small delay to let the page render first
  setTimeout(() => {
    preloadCriticalImages(galleryImages);
  }, 500);
};