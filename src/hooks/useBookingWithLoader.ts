import { useState, useCallback } from "react";

export const useBookingWithLoader = () => {
  const [isLoading, setIsLoading] = useState(false);

  const handleBooking = useCallback(() => {
    setIsLoading(true);
  }, []);

  const onLoadingComplete = useCallback(() => {
    setIsLoading(false);
    // Open booking engine after animation completes
    window.open("https://bookingengine.stayflexi.com/?hotel_id=23963", "_blank");
  }, []);

  return {
    isLoading,
    handleBooking,
    onLoadingComplete,
  };
};