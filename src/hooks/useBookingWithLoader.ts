import { useState, useCallback } from "react";

export const useBookingWithLoader = (closeCallback?: () => void) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleBooking = useCallback(() => {
    // console.log('handleBooking called, setting isLoading to true');
    setIsLoading(true);
  }, []);

  const onLoadingComplete = useCallback(() => {
    // console.log('onLoadingComplete called, opening booking engine');
    setIsLoading(false);
    // Close any popup if callback provided
    if (closeCallback) {
      closeCallback();
    }
    // Open booking engine after animation completes
    try {
      window.open("https://bookingengine.stayflexi.com/?hotel_id=23963", "_blank");
    } catch (error) {
      console.error('Failed to open booking engine:', error);
      // Fallback - direct window location
      window.location.href = "https://bookingengine.stayflexi.com/?hotel_id=23963";
    }
  }, [closeCallback]);

  return {
    isLoading,
    handleBooking,
    onLoadingComplete,
  };
};