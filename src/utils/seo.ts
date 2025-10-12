// SEO utility functions and constants for Chokling Art House

export const SEO_CONFIG = {
  // Basic site information
  siteName: "Chokling Art House",
  siteTagline: "The Treasure of Himalayas",
  siteUrl: "https://choklingarthouse.com",
  
  // Business information
  businessName: "Chokling Art House - The Treasure of Himalayas",
  businessType: "Boutique Heritage Hotel",
  location: "Bir, Himachal Pradesh, India",
  phone: "+91-9888474447",
  email: "thechoklingbir@gmail.com",
  
  // Coordinates
  latitude: "32.0499",
  longitude: "76.7239",
  
  // Social media
  instagram: "@choklingarthouse",
  linktree: "https://linktr.ee/choklingarthouse",
  
  // SEO defaults
  defaultTitle: "Chokling Art House - The Treasure of Himalayas | Boutique Hotel in Bir, Himachal Pradesh",
  defaultDescription: "Experience authentic Himalayan hospitality at Chokling Art House, a boutique heritage hotel in Bir, HP. Near Chokling Monastery, paragliding sites, with mountain views, cultural experiences & wellness retreats. Book directly: +91 9888474447",
  defaultKeywords: [
    "Chokling Art House",
    "Bir hotel",
    "Himachal Pradesh accommodation", 
    "boutique hotel Bir",
    "paragliding Bir Billing",
    "monastery hotel",
    "Himalayan retreat",
    "cultural stay",
    "mountain views",
    "heritage hotel",
    "wellness retreat",
    "Tibetan Colony Bir",
    "adventure tourism",
    "spiritual retreat",
    "Chokling Art Café",
    "eco-friendly hotel",
    "sustainable tourism"
  ],
  
  // Open Graph images
  ogImage: "/hero-himalaya.jpg",
  ogImageAlt: "Chokling Art House - Boutique hotel with stunning Himalayan mountain views in Bir",
};

// Generate page-specific SEO data
export const generatePageSEO = (pageData: {
  title?: string;
  description?: string;
  keywords?: string[];
  path?: string;
  image?: string;
  imageAlt?: string;
}) => {
  const fullTitle = pageData.title 
    ? `${pageData.title} | ${SEO_CONFIG.siteName}` 
    : SEO_CONFIG.defaultTitle;
    
  const description = pageData.description || SEO_CONFIG.defaultDescription;
  
  const keywords = [
    ...SEO_CONFIG.defaultKeywords,
    ...(pageData.keywords || [])
  ].join(", ");
  
  const url = pageData.path 
    ? `${SEO_CONFIG.siteUrl}${pageData.path}`
    : SEO_CONFIG.siteUrl;
    
  const image = pageData.image 
    ? `${SEO_CONFIG.siteUrl}${pageData.image}`
    : `${SEO_CONFIG.siteUrl}${SEO_CONFIG.ogImage}`;
    
  const imageAlt = pageData.imageAlt || SEO_CONFIG.ogImageAlt;

  return {
    title: fullTitle,
    description,
    keywords,
    url,
    image,
    imageAlt,
  };
};

// Image alt text generator for consistent SEO-friendly descriptions
export const generateImageAlt = (context: string, description?: string) => {
  const baseContext = "Chokling Art House";
  
  if (description) {
    return `${baseContext} - ${description}`;
  }
  
  // Context-based alt text generation
  const contextMap: Record<string, string> = {
    'hero': 'Stunning Himalayan mountain views from boutique heritage hotel in Bir',
    'room': 'Comfortable and elegant hotel room with mountain views',
    'dining': 'Chokling Art Café restaurant serving authentic Himalayan cuisine',
    'gallery': 'Beautiful interior and exterior spaces at boutique hotel',
    'monastery': 'Chokling Monastery located directly opposite the hotel',
    'paragliding': 'Paragliding adventure activities near Bir Billing',
    'nature': 'Peaceful natural surroundings and mountain landscapes',
    'experience': 'Cultural and wellness experiences in Himalayan setting',
    'rooftop': 'Rooftop terrace with panoramic mountain and monastery views',
    'lobby': 'Welcoming hotel lobby with traditional Himalayan decor',
    'restaurant': 'Restaurant and dining area serving local and continental cuisine'
  };
  
  return `${baseContext} - ${contextMap[context] || 'Beautiful hotel experience in Bir, Himachal Pradesh'}`;
};

// Structured data generators
export const generateHotelStructuredData = () => ({
  "@context": "https://schema.org",
  "@type": "Hotel",
  "name": SEO_CONFIG.businessName,
  "description": SEO_CONFIG.defaultDescription,
  "url": SEO_CONFIG.siteUrl,
  "telephone": SEO_CONFIG.phone,
  "email": SEO_CONFIG.email,
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Peme Awam Choegar Gyurme Ling Monastery, Bir Colony",
    "addressLocality": "Bir",
    "addressRegion": "Himachal Pradesh", 
    "postalCode": "176077",
    "addressCountry": "IN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": SEO_CONFIG.latitude,
    "longitude": SEO_CONFIG.longitude
  },
  "priceRange": "$$",
  "starRating": {
    "@type": "Rating",
    "ratingValue": "4"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "8.7",
    "reviewCount": "390",
    "bestRating": "10",
    "worstRating": "1"
  },
  "amenityFeature": [
    { "@type": "LocationFeatureSpecification", "name": "Free WiFi", "value": true },
    { "@type": "LocationFeatureSpecification", "name": "Free Parking", "value": true },
    { "@type": "LocationFeatureSpecification", "name": "Restaurant", "value": true },
    { "@type": "LocationFeatureSpecification", "name": "24-hour Front Desk", "value": true },
    { "@type": "LocationFeatureSpecification", "name": "Mountain Views", "value": true },
    { "@type": "LocationFeatureSpecification", "name": "Terrace", "value": true }
  ],
  "checkinTime": "13:00",
  "checkoutTime": "11:00",
  "sameAs": [
    `https://www.instagram.com/${SEO_CONFIG.instagram.replace('@', '')}`,
    SEO_CONFIG.linktree
  ]
});

export const generateBreadcrumbStructuredData = (items: Array<{name: string, url?: string}>) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": items.map((item, index) => ({
    "@type": "ListItem",
    "position": index + 1,
    "name": item.name,
    "item": item.url ? `${SEO_CONFIG.siteUrl}${item.url}` : undefined
  }))
});