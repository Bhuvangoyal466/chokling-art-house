import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, X, ExternalLink } from "lucide-react";
import { Button } from "./button";
import { BookingLoader } from "./booking-loader";
import { useBookingWithLoader } from "@/hooks/useBookingWithLoader";

interface BookingWidgetProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
}

export const BookingWidget = ({ 
  isOpen, 
  onClose, 
  title = "Book Your Stay", 
  description = "Complete your reservation using our secure booking system" 
}: BookingWidgetProps) => {
  const { isLoading, handleBooking, onLoadingComplete } = useBookingWithLoader(onClose);
  
  if (!isOpen) return null;

  const handleOpenFullBooking = () => {
    // console.log('Book Now clicked in BookingWidget'); // Debug log
    handleBooking(); // Use the loader animation - widget will be closed after animation
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <motion.div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      
      {/* Widget */}
      <motion.div 
        className="relative bg-card border border-border rounded-lg shadow-2xl w-full max-w-4xl mx-4 max-h-[90vh] overflow-hidden"
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border bg-gradient-to-r from-amber-50 to-orange-50">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-amber-600" />
            <div>
              <h3 className="font-baron font-semibold text-foreground text-lg">
                {title}
              </h3>
              <p className="text-sm text-muted-foreground font-futura">
                {description}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleOpenFullBooking}
              className="hidden sm:flex items-center gap-2"
            >
              <ExternalLink size={14} />
              Open Full Page
            </Button>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-muted transition-colors"
            >
              <X size={20} className="text-muted-foreground" />
            </button>
          </div>
        </div>

        {/* Embedded Booking Frame */}
        <div className="h-[600px] w-full">
          <iframe
            src="https://bookingengine.stayflexi.com/?hotel_id=23963"
            className="w-full h-full border-0"
            title="Hotel Booking Engine"
            loading="lazy"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-top-navigation"
          />
        </div>

        {/* Footer for mobile */}
        <div className="sm:hidden p-4 border-t border-border bg-muted/30">
          <Button
            onClick={handleOpenFullBooking}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700"
          >
            <ExternalLink size={16} />
            Open Full Booking Page
          </Button>
        </div>
      </motion.div>

      {/* Booking Loader */}
      <BookingLoader
        isVisible={isLoading}
        onComplete={onLoadingComplete}
      />
    </div>
  );
};