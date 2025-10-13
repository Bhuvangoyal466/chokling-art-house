// Booking Engine Configuration
// This file contains all the booking integration settings for your hotel

export const BOOKING_CONFIG = {
  // Your StayFlexi booking engine URL
  BOOKING_ENGINE_URL: "https://bookingengine.stayflexi.com/?hotel_id=23963",
  
  // Hotel information
  HOTEL_ID: "23963",
  HOTEL_NAME: "Chokling Art House",
  
  // Booking integration settings
  INTEGRATION_TYPE: "mixed", // Options: "direct", "popup", "widget", "mixed"
  
  // Contact fallback (if booking engine is unavailable)
  CONTACT_FALLBACK: {
    PHONE: "+919888474447",
    WHATSAPP: "919888474447",
    EMAIL: "info@choklingarthouse.com"
  },
  
  // Booking button settings
  BUTTON_SETTINGS: {
    SHOW_ICON: true,
    OPEN_IN_NEW_TAB: true,
    SHOW_FALLBACK_OPTIONS: true,
    PRIMARY_ACTION: "direct" // Options: "direct", "popup", "widget"
  },
  
  // Widget settings (if using embedded widget)
  WIDGET_SETTINGS: {
    WIDTH: "100%",
    HEIGHT: "600px",
    ALLOW_FULLSCREEN: true,
    SHOW_HEADER: true
  }
};

// Utility functions for booking integration
export const openBookingEngine = (openInNewTab = true) => {
  if (openInNewTab) {
    window.open(BOOKING_CONFIG.BOOKING_ENGINE_URL, "_blank");
  } else {
    window.location.href = BOOKING_CONFIG.BOOKING_ENGINE_URL;
  }
};

export const openWhatsAppBooking = (message = "") => {
  const whatsappUrl = `https://wa.me/${BOOKING_CONFIG.CONTACT_FALLBACK.WHATSAPP}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
  window.open(whatsappUrl, "_blank");
};

export const callHotel = () => {
  window.open(`tel:${BOOKING_CONFIG.CONTACT_FALLBACK.PHONE}`, "_self");
};