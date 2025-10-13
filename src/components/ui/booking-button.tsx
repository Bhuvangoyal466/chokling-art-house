import { Calendar, ExternalLink } from "lucide-react";
import { AnimatedButton } from "./animated-components";
import { BOOKING_CONFIG } from "@/config/booking";
import { BookingLoader } from "./booking-loader";
import { useBookingWithLoader } from "@/hooks/useBookingWithLoader";

interface BookingButtonProps {
  children?: React.ReactNode;
  className?: string;
  variant?: "default" | "outline" | "ghost";
  magnetic?: boolean;
  showIcon?: boolean;
  target?: "_blank" | "_self";
  style?: React.CSSProperties;
}

export const BookingButton = ({ 
  children = "Book Now",
  className = "",
  variant = "default",
  magnetic = false,
  showIcon = BOOKING_CONFIG.BUTTON_SETTINGS.SHOW_ICON,
  target = BOOKING_CONFIG.BUTTON_SETTINGS.OPEN_IN_NEW_TAB ? "_blank" : "_self",
  style
}: BookingButtonProps) => {
  const { isLoading, handleBooking: handleBookingWithLoader, onLoadingComplete } = useBookingWithLoader();
  
  const handleBooking = () => {
    handleBookingWithLoader();
  };

  return (
    <>
      <AnimatedButton
        variant={variant}
        magnetic={magnetic}
        onClick={handleBooking}
        className={`bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 ${className}`}
        style={style}
      >
        {showIcon && <Calendar size={16} className="mr-2" />}
        {children}
        {showIcon && target === "_blank" && <ExternalLink size={14} className="ml-2" />}
      </AnimatedButton>

      {/* Booking Loader */}
      <BookingLoader
        isVisible={isLoading}
        onComplete={onLoadingComplete}
      />
    </>
  );
};