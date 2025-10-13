# Hotel Booking Engine Integration Guide

## Overview
Your StayFlexi booking engine (`https://bookingengine.stayflexi.com/?hotel_id=23963`) has been successfully integrated into your Chokling Art House website. This guide explains the integration options and how to customize them.

## Integration Options Implemented

### 1. **Direct Booking Buttons (Recommended - Currently Active)**
- **What it does**: Clicking "Book Now" opens your booking engine in a new tab
- **User Experience**: Fast, seamless booking experience
- **Location**: All "Book Now" buttons throughout the site
- **Files**: `BookingButton.tsx`, `HeroSection.tsx`, `Navbar.tsx`

### 2. **Enhanced Contact Popup with Booking Priority**
- **What it does**: Shows booking engine as the primary option with contact fallbacks
- **User Experience**: Gives users multiple booking options
- **Location**: Available when `showBookingEngine={true}` in ContactPopup
- **Files**: `contact-popup.tsx`

### 3. **Embedded Widget (Optional)**
- **What it does**: Embeds the booking engine directly in a modal popup
- **User Experience**: Users can book without leaving your site
- **Location**: Available as `BookingWidget` component
- **Files**: `booking-widget.tsx`

## Configuration

### Booking Settings
Edit `/src/config/booking.ts` to customize:

```typescript
export const BOOKING_CONFIG = {
  BOOKING_ENGINE_URL: "https://bookingengine.stayflexi.com/?hotel_id=23963",
  HOTEL_ID: "23963",
  INTEGRATION_TYPE: "direct", // "direct", "popup", "widget", "mixed"
  
  BUTTON_SETTINGS: {
    SHOW_ICON: true,
    OPEN_IN_NEW_TAB: true,
    PRIMARY_ACTION: "direct"
  }
};
```

## Current Implementation Status

### ✅ **Active Integrations**
1. **Hero Section**: Main "Book Now" button opens booking engine
2. **Navigation Bar**: "Book Now" button in desktop and mobile menus
3. **Room Details**: "Book Now" in room detail popups
4. **Offers Section**: Package booking buttons
5. **Contact Popup**: Enhanced with booking priority

### 📍 **Key Booking Touchpoints**
- Hero section main CTA
- Navbar (desktop & mobile)
- Room cards "Book Now" buttons
- Package/offers booking
- Room detail popups

## How Users Experience Booking Now

1. **Click any "Book Now" button** → Opens StayFlexi booking engine in new tab
2. **Complete booking** → Professional, secure booking process
3. **Confirmation** → Users receive booking confirmation from StayFlexi

## Alternative Integration Options

### Option A: Contact-First Approach
```typescript
// In any component
<ContactPopup 
  isOpen={isContactOpen}
  onClose={() => setIsContactOpen(false)}
  showBookingEngine={true} // Shows booking engine as primary option
/>
```

### Option B: Embedded Widget
```typescript
// For in-site booking
<BookingWidget 
  isOpen={isWidgetOpen}
  onClose={() => setIsWidgetOpen(false)}
/>
```

### Option C: Mixed Approach
- Main buttons: Direct booking
- Secondary locations: Contact popup with booking option
- Special offers: Embedded widget

## Customization Options

### 1. Change Integration Type
Edit `BOOKING_CONFIG.INTEGRATION_TYPE` in `/src/config/booking.ts`:
- `"direct"`: Opens booking engine directly (current)
- `"popup"`: Shows contact popup with booking option
- `"widget"`: Opens embedded booking widget
- `"mixed"`: Different approaches for different locations

### 2. Modify Button Behavior
```typescript
// In any component using BookingButton
<BookingButton
  showIcon={false}           // Hide calendar icon
  target="_self"            // Open in same tab
  variant="outline"         // Different visual style
>
  Reserve Now
</BookingButton>
```

### 3. Add Custom Booking Messages
```typescript
// For specific room bookings
const handleRoomBooking = (roomType) => {
  const bookingUrl = `${BOOKING_CONFIG.BOOKING_ENGINE_URL}&room=${roomType}`;
  window.open(bookingUrl, "_blank");
};
```

## Benefits of Current Integration

1. **Professional Experience**: Users get a full-featured booking system
2. **No Maintenance**: StayFlexi handles all booking logic, payments, confirmations
3. **Mobile Optimized**: Booking engine works on all devices
4. **Secure**: Professional payment processing and data security
5. **Real-time Availability**: Live room availability and pricing
6. **Multiple Languages**: If supported by StayFlexi
7. **Analytics**: StayFlexi provides booking analytics

## Fallback Options

Contact information is maintained for users who prefer direct contact:
- **Phone**: +919888474447
- **WhatsApp**: Available in contact popups
- **Email**: Through contact forms

## Testing the Integration

1. **Desktop**: Click navbar "Book Now" → Should open booking engine
2. **Mobile**: Open mobile menu → Tap "Book Now" → Should open booking engine  
3. **Hero Section**: Click main "Book Now" → Should open booking engine
4. **Room Details**: Click room "Know More" → Click "Book Now" → Should open booking engine

## Future Enhancements

### Possible Additions:
1. **Room-Specific Booking**: Pass room type to booking engine
2. **Date Pre-filling**: Pre-fill dates from user searches
3. **Package Integration**: Link specific packages to booking
4. **Availability Display**: Show real-time availability on room cards
5. **Booking Confirmation Page**: Custom thank-you page after booking

## Support

For any booking integration issues:
1. Check browser console for errors
2. Verify booking engine URL is accessible
3. Test on different devices and browsers
4. Contact StayFlexi support for booking engine issues

## Files Modified

- `src/components/ui/booking-button.tsx` (new)
- `src/components/ui/booking-widget.tsx` (new)  
- `src/components/ui/contact-popup.tsx` (enhanced)
- `src/components/HeroSection.tsx` (updated)
- `src/components/Navbar.tsx` (updated)
- `src/components/ui/detail-popup.tsx` (updated)
- `src/config/booking.ts` (new configuration)

Your booking integration is now live and ready for guests to use! 🎉