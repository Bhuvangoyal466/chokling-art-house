import { useState } from "react";
import { Button } from "./button";
import { Phone, MessageCircle, X } from "lucide-react";

interface ContactPopupProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
}

export const ContactPopup = ({ 
  isOpen, 
  onClose, 
  title = "Contact Us", 
  description = "Choose how you'd like to get in touch with us" 
}: ContactPopupProps) => {
  if (!isOpen) return null;

  const handleCall = () => {
    window.open("tel:+919888474447", "_self");
    onClose();
  };

  const handleWhatsApp = () => {
    // Open WhatsApp without any pre-filled message for business account
    window.open("https://wa.me/919888474447", "_blank");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Popup */}
      <div className="relative bg-card border border-border rounded-lg shadow-2xl p-4 sm:p-6 w-full max-w-xs sm:max-w-md mx-4 animate-in fade-in zoom-in duration-200">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 sm:top-4 sm:right-4 p-1 rounded-full hover:bg-muted transition-colors"
        >
          <X size={16} className="sm:w-5 sm:h-5 text-muted-foreground" />
        </button>

        {/* Content */}
        <div className="space-y-3 sm:space-y-4 pr-8">
          <div className="text-center">
            <h3 className="text-base sm:text-lg font-heading font-semibold text-foreground mb-1 sm:mb-2 leading-tight">
              {title}
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {description}
            </p>
          </div>

          {/* Contact Options */}
          <div className="space-y-2 sm:space-y-3">
            <Button
              onClick={handleCall}
              className="w-full flex items-center justify-center gap-2 sm:gap-3 bg-primary hover:bg-primary/90 text-sm sm:text-base py-2.5 sm:py-3"
              size="default"
            >
              <Phone size={16} className="sm:w-5 sm:h-5" />
              <span>Call Now</span>
              <span className="text-xs sm:text-sm opacity-75 hidden xs:inline">+91 9888474447</span>
            </Button>

            <Button
              onClick={handleWhatsApp}
              variant="outline"
              className="w-full flex items-center justify-center gap-2 sm:gap-3 border-green-500 text-green-600 hover:bg-green-50 hover:border-green-600 hover:text-green-700 text-sm sm:text-base py-2.5 sm:py-3"
              size="default"
            >
              <MessageCircle size={16} className="sm:w-5 sm:h-5" />
              <span>WhatsApp</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};