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
      <div className="relative bg-card border border-border rounded-lg shadow-2xl p-6 w-full max-w-md mx-4 animate-in fade-in zoom-in duration-200">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 rounded-full hover:bg-muted transition-colors"
        >
          <X size={20} className="text-muted-foreground" />
        </button>

        {/* Content */}
        <div className="space-y-4">
          <div className="text-center">
            <h3 className="text-lg font-heading font-semibold text-foreground mb-2">
              {title}
            </h3>
            <p className="text-sm text-muted-foreground">
              {description}
            </p>
          </div>

          {/* Contact Options */}
          <div className="space-y-3">
            <Button
              onClick={handleCall}
              className="w-full flex items-center justify-center gap-3 bg-primary hover:bg-primary/90"
              size="lg"
            >
              <Phone size={20} />
              <span>Call Now</span>
              <span className="text-sm opacity-75">+91 9888474447</span>
            </Button>

            <Button
              onClick={handleWhatsApp}
              variant="outline"
              className="w-full flex items-center justify-center gap-3 border-green-500 text-green-600 hover:bg-green-50 hover:border-green-600 hover:text-green-700"
              size="lg"
            >
              <MessageCircle size={20} />
              <span>WhatsApp</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};