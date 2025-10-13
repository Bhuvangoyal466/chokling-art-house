import { DetailPopupContent } from "@/components/ui/detail-popup";
import trekkingImage from "@/assets/trekking.jpg";
import meditationImage from "@/assets/meditation.jpg";
import himalayaImage from "@/assets/hero-himalaya.jpg";
import heroImage from "@/assets/heroimg2.png";
import paraglidingImage from "@/assets/paragliding.png";
import natureWalksImage from "@/assets/naturewalks.png";
import bikingImage from "@/assets/biking.png";
import campingImage from "@/assets/camping.png";  
import choklingMonasteryImage from "@/assets/monastery.jpg";
import nearbyMonasteriesTourImage from "@/assets/nearbymonastery.png";
import localMarketImage from "@/assets/localmarket.png";
import teaGardenImage from "@/assets/teagarden.png";

import roofTopImage from "@/assets/rooftop.png"; 
import peacefulImage from "@/assets/peacefulquiet.png";
import stargazingImage from "@/assets/stargazing.png";
import yogaImage from "@/assets/yoga.png";

export interface ExperienceDetails {
  id: string;
  title: string;
  description: string;
  duration: string;
  difficulty: 'Easy' | 'Moderate' | 'Challenging' | 'Expert';
  groupSize: string;
  price: string;
  image: string;
  content: string;
  highlights?: string[];
}

export const experiencesData: ExperienceDetails[] = [
  {
    id: "paragliding-adventure",
    title: "Paragliding Adventure",
    description: "Tandem paragliding flights from Bir-Billing's world-famous take-off point.",
    duration: "2-3 hours (total experience)",
    difficulty: 'Easy',
    groupSize: "1 person per flight",
    price: "₹3,500/person",
    image: paraglidingImage,
    content: `Experience the ultimate thrill of flying over the stunning Kangra Valley with a certified pilot. The journey begins with a scenic drive to the Billing take-off site (2400m) for a safety briefing before you soar through the sky for 15-25 minutes. You'll enjoy unparalleled views of the Dhauladhar range before a smooth landing in Bir. No prior experience is needed, and the price includes your flight and transport.`,
    highlights: [
      "Professional certified pilots",
      "Safety briefing included",
      "Stunning Kangra Valley views",
      "All equipment provided"
    ]
  },
  {
    id: "nature-walks-short-treks",
    title: "Nature Walks & Short Treks",
    description: "Guided hikes through lush forests, serene waterfalls, and quaint mountain villages.",
    duration: "3-4 hours",
    difficulty: 'Easy',
    groupSize: "2-8 people",
    price: "₹1,200/person",
    image: natureWalksImage,
    content: `Discover the hidden natural beauty surrounding Bir on a guided walk to gems like the Gunehar River Pool. Our local guides lead you through winding forest trails, sharing insights about the Himalayan ecosystem and local culture. This refreshing trek is a perfect blend of gentle exercise and natural tranquility, ideal for acclimatizing and connecting with the peaceful side of the mountains.`,
    highlights: [
      "Easy to moderate difficulty",
      "Wildlife spotting opportunities",
      "Local flora identification",
      "Photography guidance"
    ]
  },
  {
    id: "mountain-biking-cycling",
    title: "Mountain Biking & Cycling",
    description: "Explore Bir's scenic countryside and forest trails on two wheels.",
    duration: "Half day (4 hours)",
    difficulty: 'Moderate',
    groupSize: "2-6 people",
    price: "₹2,000/person",
    image: bikingImage,
    content: `Get your adrenaline pumping with a guided mountain biking tour through Bir's diverse terrain. Our package includes a well-maintained bike, helmet, and a professional guide who will lead you on curated routes, from gentle slopes through tea gardens to more challenging forest trails. It's a fantastic way to cover more ground and experience the landscape's spectacular vantage points.`,
    highlights: [
      "Mountain bikes provided",
      "Helmet & safety gear included",
      "Multiple trail options",
      "Refreshments during breaks"
    ]
  },
  {
    id: "camping-glamping",
    title: "Camping & Glamping",
    description: "An overnight experience under the stars with a bonfire and meals included.",
    duration: "1 Night / 2 Days",
    difficulty: 'Easy',
    groupSize: "2-10 people",
    price: "₹1,800/person (Camping) | ₹4,000/person (Glamping)",
    image: campingImage,
    content: `Spend a night immersed in nature at one of our serene campsites, enjoying a classic experience with comfortable tents, a crackling bonfire, and delicious local meals. For more luxury, our glamping options provide spacious tents with cozy beds and amenities. All packages typically include dinner and breakfast, offering a perfect chance to disconnect and wake up to the fresh mountain air.`,
    highlights: [
      "Comfortable tents/glamping pods",
      "Bonfire & BBQ arrangements",
      "Stargazing sessions",
      "Morning tea in nature"
    ]
  },
  {
    id: "chokling-monastery-visit",
    title: "Chokling Monastery Visit",
    description: "Explore the vibrant art and tranquil atmosphere of this major Tibetan monastery in Bir.",
    duration: "1-2 hours",
    difficulty: 'Easy',
    groupSize: "Any",
    price: "Free Entry (Donations welcome)",
    image: choklingMonasteryImage,
    content: `Visit the magnificent Chokling Monastery, a cornerstone of spiritual life in the Bir Tibetan Colony. The complex features a grand stupa, an impressive statue of Padmasambhava, and intricate, colourful murals. Take a peaceful walk around the grounds, spin the prayer wheels, and soak in the serene and meditative atmosphere. It's a perfect place for quiet contemplation and cultural appreciation.`,
    highlights: [
      "Guided monastery tour",
      "Prayer wheel demonstrations",
      "Monk interaction sessions",
      "Buddhist art & architecture"
    ]
  },
  {
    id: "nearby-monasteries-spiritual-sites",
    title: "Nearby Monasteries & Spiritual Sites",
    description: "A guided tour of the prominent spiritual centres in and around the Bir area.",
    duration: "Half day (4-5 hours)",
    difficulty: 'Easy',
    groupSize: "2-4 people",
    price: "₹2,500/cab",
    image: nearbyMonasteriesTourImage,
    content: `Embark on a spiritual circuit to explore the most significant Buddhist sites around Bir. This half-day taxi tour covers the architecturally stunning Palpung Sherabling Monastery nestled in the forest, the Dzongsar Khyentse Chökyi Lödrö Institute for higher learning, and the serene Deer Park Institute. It's an immersive way to experience the profound peace and spiritual energy of these sacred places.`,
    highlights: [
      "Multiple monastery visits",
      "Cultural insights & history",
      "Traditional ceremonies viewing",
      "Sacred artifact exhibitions"
    ]
  },
  {
    id: "local-market-village-walks",
    title: "Local Market & Village Walks",
    description: "A cultural walking tour through the Bir market and nearby Himalayan villages.",
    duration: "2-3 hours",
    difficulty: 'Easy',
    groupSize: "2-6 people",
    price: "₹800/person",
    image: localMarketImage,
    content: `Experience the authentic local life of Bir with a guided walk through the Tibetan Colony, the bustling local market, and into the quieter lanes of a traditional Himachali village. This immersive tour allows you to observe the unique blend of coexisting cultures while your guide shares stories about local customs, architecture, and daily life, offering a deeper understanding of the community.`,
    highlights: [
      "Traditional handicraft shops",
      "Local artisan interactions",
      "Cultural exchange opportunities",
      "Authentic Tibetan products"
    ]
  },
  {
    id: "tea-garden-factory-visit",
    title: "Tea Garden & Factory Visit",
    description: "A guided tour of the Bir Tea Cooperative, with insights into tea processing.",
    duration: "1-2 hours",
    difficulty: 'Easy',
    groupSize: "2-10 people",
    price: "₹400/person",
    image: teaGardenImage,
    content: `Discover the art of tea making with a visit to the Bir Tea Gardens and its cooperative factory. A local guide will walk you through the verdant plantations and explain the process of withering, rolling, and drying the leaves. The tour often concludes with a tasting session of fresh, aromatic organic Kangra tea, making for a delightful and educational experience.`,
    highlights: [
      "Tea plantation walkthrough",
      "Processing methods explained",
      "Tea tasting sessions",
      "Fresh tea purchase options"
    ]
  },
  {
    id: "rooftop-cafe-scenic-dining",
    title: "Rooftop Cafe Scenic Dining",
    description: "Enjoy delicious food with panoramic views of paragliders landing against a mountain backdrop.",
    duration: "1-2 hours",
    difficulty: 'Easy',
    groupSize: "1-6 people",
    price: "₹1,000 for two (approx.)",
    image: roofTopImage,
    content: `Bir is famous for its vibrant cafe culture, offering delicious food with spectacular views. Find a spot at a rooftop or garden cafe near the landing site to watch colourful paragliders descend against the Dhauladhar mountains. Serving a mix of local and international cuisines, these cafes provide the perfect setting to relax and soak in the energetic, yet laid-back vibe of the town.`,
    highlights: [
      "Panoramic mountain views",
      "Fresh local cuisine",
      "Monastery vista seating",
      "Sunrise & sunset dining"
    ]
  },
  {
    id: "peaceful-quiet-environment",
    title: "Peaceful Quiet Environment",
    description: "Disconnect and find tranquility in the serene corners and peaceful ambience of Bir.",
    duration: "All day",
    difficulty: 'Easy',
    groupSize: "Any",
    price: "Free",
    image: peacefulImage,
    content: `Beyond the adventure, Bir's greatest offering is its profound sense of peace. The atmosphere invites you to slow down, whether by finding a quiet spot in a monastery courtyard, by a stream, or at the edge of the landing site at sunset. It's the perfect place for a digital detox, to read a book, or to simply sit and connect with nature, offering a natural therapy for the mind and soul.`,
    highlights: [
      "No urban noise pollution",
      "Natural bird sounds",
      "Fresh mountain breeze",
      "Stress-free atmosphere"
    ]
  },
  {
    id: "stargazing-evening-atmosphere",
    title: "Stargazing & Evening Atmosphere",
    description: "Witness a breathtaking canopy of stars in the clear, unpolluted skies of the Himalayas.",
    duration: "1-2 hours",
    difficulty: 'Easy',
    groupSize: "2-8 people",
    price: "₹1,000/person",
    image: stargazingImage,
    content: `As dusk settles, Bir's magic continues with a spectacular celestial show. The clear, pollution-free mountain skies offer an incredible canvas for stargazing, with the Milky Way often visible to the naked eye. You can join a guided session with a telescope to identify constellations or simply lay back at a quiet viewpoint and get lost in the cosmos for an unforgettable evening.`,
    highlights: [
      "Telescope available",
      "Constellation guidance",
      "Minimal light pollution",
      "Comfortable seating areas"
    ]
  },
  {
    id: "yoga-meditation-workshops",
    title: "Yoga & Meditation Workshops",
    description: "Participate in drop-in classes or workshops at one of Bir's renowned wellness centers.",
    duration: "60-90 minutes",
    difficulty: 'Easy',
    groupSize: "Varies (often 5-15 people)",
    price: "₹500/session (drop-in)",
    image: yogaImage,
    content: `Align your mind, body, and spirit in Bir, a growing hub for yoga and meditation. Renowned centers like the Deer Park Institute and others offer everything from daily drop-in classes to intensive retreats suitable for all levels. Practicing with experienced instructors against the Himalayan backdrop is a deeply rejuvenating experience that enhances the town's natural sense of peace.`,
    highlights: [
      "Certified yoga instructors",
      "Meditation guidance",
      "Peaceful monastery setting",
      "Group & private sessions"
    ]
  }
]

export interface GalleryCategory {
  id: string;
  title: string;
  description: string;
  images: {
    url: string;
    caption: string;
    location: string;
    photographer?: string;
    season?: string;
  }[];
}

export const galleryData: GalleryCategory[] = [
  {
    id: "landscapes",
    title: "Himalayan Landscapes",
    description: "Breathtaking vistas of snow-capped peaks, pristine valleys, and dramatic mountain scenery.",
    images: [
      {
        url: himalayaImage,
        caption: "Dawn breaks over the sacred peaks surrounding Chokling Art House",
        location: "Main Ridge, 3,200m elevation",
        photographer: "Local Photography Team",
        season: "Spring"
      },
      {
        url: trekkingImage,
        caption: "Ancient trail winding through terraced fields and rhododendron forests",
        location: "Valley Trail, 2,800m elevation",
        season: "Autumn"
      },
      {
        url: heroImage,
        caption: "Misty morning view from the meditation pavilion",
        location: "Art House Grounds",
        season: "Monsoon"
      }
    ]
  },
  {
    id: "culture",
    title: "Cultural Heritage",
    description: "Traditional festivals, monastery life, and the rich cultural tapestry of Himalayan communities.",
    images: [
      {
        url: meditationImage,
        caption: "Monks in morning prayer at the ancient monastery",
        location: "Tashiding Monastery",
        season: "All seasons"
      },
      {
        url: heroImage,
        caption: "Traditional dance performance during harvest festival",
        location: "Village Cultural Center",
        season: "Autumn"
      }
    ]
  },
  {
    id: "experiences",
    title: "Guest Experiences",
    description: "Memorable moments from our guests' journeys of discovery and adventure.",
    images: [
      {
        url: trekkingImage,
        caption: "Guests enjoying sunrise meditation session",
        location: "Sunrise Point, 3,400m",
        season: "Spring"
      },
      {
        url: meditationImage,
        caption: "Traditional cooking class with local grandmother",
        location: "Art House Kitchen",
        season: "All seasons"
      }
    ]
  }
];

export const getExperienceDetailContent = (experienceId: string): DetailPopupContent | null => {
  const experience = experiencesData.find(e => e.id === experienceId);
  if (!experience) return null;

  return {
    type: 'experience',
    title: experience.title,
    subtitle: experience.description,
    mainImage: experience.image,
    content: {
      description: experience.content,
      highlights: experience.highlights,
      pricing: {
        price: experience.price,
        period: "per person"
      },
      schedule: {
        duration: experience.duration,
        availability: "Subject to weather conditions"
      },
      tags: [experience.difficulty, experience.duration, experience.groupSize]
    }
  };
};

export const getGalleryDetailContent = (categoryId: string): DetailPopupContent | null => {
  const category = galleryData.find(c => c.id === categoryId);
  if (!category) return null;

  return {
    type: 'gallery',
    title: category.title,
    subtitle: category.description,
    content: {
      description: category.description
    },
    gallery: {
      images: category.images.map(img => img.url),
      captions: category.images.map(img => `${img.caption} - ${img.location}`)
    },
    actions: {
      primary: {
        label: "Download Gallery",
        action: () => {
          alert("Gallery download functionality will be implemented here");
        }
      },
      secondary: {
        label: "Request Prints",
        action: () => {
          window.open(`mailto:thechoklingbir@gmail.com?subject=Print Request for ${category.title}`);
        }
      }
    }
  };
};