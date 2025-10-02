import { DetailPopupContent } from "@/components/ui/detail-popup";
import trekkingImage from "@/assets/trekking.jpg";
import meditationImage from "@/assets/meditation.jpg";
import himalayaImage from "@/assets/hero-himalaya.jpg";

export interface EventDetails {
  id: string;
  title: string;
  description: string;
  highlights: string[];
  image: string;
  startDate: string;
  endDate: string;
  duration: string;
  price: string;
  maxParticipants: number;
  difficulty: 'Easy' | 'Moderate' | 'Challenging' | 'Expert';
  content: {
    fullDescription: string;
    itinerary: {
      day: number;
      title: string;
      activities: string[];
      meals: string[];
      accommodation?: string;
    }[];
    includes: string[];
    excludes: string[];
    requirements: string[];
    whatToBring: string[];
    cancellationPolicy: string;
    testimonials?: {
      name: string;
      comment: string;
      rating: number;
    }[];
  };
}

export const eventsData: EventDetails[] = [
  {
    id: "himalayan-meditation-retreat",
    title: "Himalayan Meditation Retreat",
    description: "A transformative 7-day journey into mindfulness practice amidst the serene Himalayan landscape, guided by experienced meditation teachers.",
    highlights: [
      "Daily guided meditation sessions",
      "Sunrise meditation at sacred sites",
      "Traditional Tibetan singing bowl therapy",
      "Forest bathing and walking meditation",
      "Yoga and breathwork sessions",
      "Vegetarian Himalayan cuisine"
    ],
    image: meditationImage,
    startDate: "2024-12-15",
    endDate: "2024-12-21",
    duration: "7 days, 6 nights",
    price: "₹45,000 per person",
    maxParticipants: 12,
    difficulty: 'Easy',
    content: {
      fullDescription: `Escape the chaos of modern life and discover inner peace in the pristine Himalayan environment. This carefully crafted retreat combines ancient meditation techniques with the healing power of mountain nature, offering participants a profound opportunity for personal transformation and spiritual growth.

Set against the backdrop of snow-capped peaks and ancient forests, our meditation retreat provides the perfect environment for deepening your practice. Whether you're a beginner seeking introduction to meditation or an experienced practitioner looking to deepen your understanding, this retreat offers guidance tailored to your level.

Each day begins with sunrise meditation at carefully selected sacred sites, where the first light of dawn illuminates the peaks in golden hues. The program includes various meditation techniques from different traditions - Vipassana insight meditation, loving-kindness practice, walking meditation through ancient forests, and traditional Tibetan techniques passed down through generations of masters.

The retreat is led by experienced teachers who combine traditional wisdom with modern understanding of mindfulness and well-being. Participants receive personal guidance and have opportunities for one-on-one sessions to address individual questions and challenges in their practice.

Beyond formal meditation sessions, the retreat emphasizes mindful living through conscious eating, digital detox, and deep connection with nature. The organic vegetarian meals are prepared with awareness and gratitude, becoming part of the meditative practice itself.`,
      itinerary: [
        {
          day: 1,
          title: "Arrival and Grounding",
          activities: [
            "Welcome ceremony with traditional Tibetan greeting",
            "Orientation and introduction to retreat guidelines",
            "Evening meditation session - breath awareness",
            "Group sharing circle"
          ],
          meals: ["Organic dinner", "Herbal tea ceremony"],
          accommodation: "Shared or private rooms with mountain views"
        },
        {
          day: 2,
          title: "Foundation Practice",
          activities: [
            "Dawn meditation at sunrise viewpoint",
            "Basic posture and breathing techniques workshop",
            "Forest walking meditation",
            "Introduction to mindful eating",
            "Evening loving-kindness meditation"
          ],
          meals: ["Nutritious breakfast", "Organic lunch", "Light dinner"]
        },
        {
          day: 3,
          title: "Deepening Awareness",
          activities: [
            "Silent sunrise sit",
            "Vipassana meditation instruction",
            "Mindful movement and gentle yoga",
            "Personal meditation consultation",
            "Sound healing with Tibetan bowls"
          ],
          meals: ["Fresh fruit breakfast", "Wholesome lunch", "Soup and bread dinner"]
        },
        {
          day: 4,
          title: "Sacred Site Visit",
          activities: [
            "Journey to ancient monastery",
            "Meditation with resident monks",
            "Dharma talk on compassion",
            "Walking meditation on mountain trails",
            "Reflection and journaling time"
          ],
          meals: ["Packed breakfast", "Monastery lunch", "Traditional dinner"]
        },
        {
          day: 5,
          title: "Inner Wisdom",
          activities: [
            "Extended morning meditation",
            "Teaching on mindfulness in daily life",
            "Creative expression through mandala making",
            "Group discussion on insights",
            "Evening meditation under stars"
          ],
          meals: ["Quiet breakfast", "Nourishing lunch", "Celebratory dinner"]
        },
        {
          day: 6,
          title: "Integration",
          activities: [
            "Personal practice session",
            "Guidance for continuing practice at home",
            "Closing ceremony and blessing",
            "Farewell group sharing",
            "Certificate presentation"
          ],
          meals: ["Final group breakfast", "Farewell lunch"]
        },
        {
          day: 7,
          title: "Departure",
          activities: [
            "Morning gratitude practice",
            "Transportation to departure point"
          ],
          meals: ["Light breakfast", "Travel snacks"]
        }
      ],
      includes: [
        "6 nights accommodation in comfortable mountain retreat",
        "All organic vegetarian meals and herbal teas",
        "Professional meditation instruction and guidance",
        "All meditation materials and props",
        "Transportation to sacred sites and monasteries",
        "Welcome and closing ceremonies",
        "Meditation practice guide and resources",
        "Certificate of completion"
      ],
      excludes: [
        "Transportation to/from the retreat location",
        "Personal travel insurance",
        "Laundry services",
        "Alcoholic beverages",
        "Personal shopping and souvenirs",
        "Telephone and internet charges",
        "Tips for local staff (optional)"
      ],
      requirements: [
        "Basic physical fitness for gentle walking",
        "Commitment to participate in all sessions",
        "Respect for noble silence periods",
        "Openness to vegetarian diet",
        "Age minimum: 18 years",
        "No previous meditation experience required"
      ],
      whatToBring: [
        "Comfortable loose-fitting clothing",
        "Warm layers for mountain weather",
        "Personal meditation cushion (if preferred)",
        "Journal and pen for reflections",
        "Reusable water bottle",
        "Comfortable walking shoes",
        "Personal medications",
        "Flashlight or headlamp"
      ],
      cancellationPolicy: "Full refund if cancelled 30 days before start date. 50% refund if cancelled 15-29 days before. No refund for cancellations within 14 days of start date, except in case of emergency or illness.",
      testimonials: [
        {
          name: "Sarah Mitchell",
          comment: "This retreat completely transformed my relationship with stress and anxiety. The combination of stunning mountain environment and expert guidance created the perfect conditions for deep inner work.",
          rating: 5
        },
        {
          name: "David Chen",
          comment: "As someone new to meditation, I was nervous about a week-long retreat. The teachers were incredibly supportive and the group created a safe, nurturing environment for exploration.",
          rating: 5
        }
      ]
    }
  },
  {
    id: "adventure-photography-expedition",
    title: "Adventure Photography Expedition",
    description: "Capture the breathtaking beauty of the Himalayas on this specialized photography tour designed for both amateur and professional photographers.",
    highlights: [
      "Professional photography instruction",
      "Access to exclusive viewpoints",
      "Sunrise and sunset photography sessions",
      "Wildlife photography opportunities",
      "Cultural photography with local communities",
      "Post-processing workshops"
    ],
    image: himalayaImage,
    startDate: "2024-12-20",
    endDate: "2024-12-27",
    duration: "8 days, 7 nights",
    price: "₹65,000 per person",
    maxParticipants: 8,
    difficulty: 'Moderate',
    content: {
      fullDescription: `The Himalayas offer some of the world's most spectacular photographic opportunities, from pristine mountain landscapes to rich cultural heritage. This specialized expedition is designed for photographers who want to capture the essence of this magnificent region while improving their technical skills and artistic vision.

Led by professional landscape and cultural photographers with deep knowledge of the region, this expedition provides access to carefully selected locations that showcase the diversity and beauty of the Himalayas. From dramatic sunrise shots on high-altitude peaks to intimate portraits of local craftspeople, participants will build a comprehensive portfolio while experiencing the region's natural and cultural wonders.

The program balances technical instruction with creative exploration, covering advanced landscape photography techniques, cultural sensitivity in portrait photography, and the unique challenges of mountain photography. Participants receive personalized guidance based on their experience level and photographic interests.

Beyond capturing images, this expedition emphasizes responsible photography practices, teaching participants how to engage respectfully with local communities and minimize environmental impact. The experience includes opportunities to give back to communities through collaborative photography projects.

Daily post-processing sessions help participants organize and enhance their images using professional techniques, ensuring they return home with portfolio-quality photographs and enhanced technical skills.`,
      itinerary: [
        {
          day: 1,
          title: "Base Camp Orientation",
          activities: [
            "Equipment check and photography basics review",
            "Local landscape and cultural briefing",
            "Sunset shoot at nearby viewpoint",
            "Image review and technique discussion"
          ],
          meals: ["Welcome dinner with local specialties"]
        },
        {
          day: 2,
          title: "Golden Hour Masters",
          activities: [
            "Pre-dawn departure for sunrise photography",
            "Advanced landscape composition workshop",
            "Afternoon cultural site photography",
            "Evening post-processing session"
          ],
          meals: ["Field breakfast", "Packed lunch", "Group dinner"]
        },
        {
          day: 3,
          title: "Village Life Documentation",
          activities: [
            "Traditional village photography with local guide",
            "Portrait photography techniques workshop",
            "Market and street photography session",
            "Community interaction and storytelling"
          ],
          meals: ["Homestay breakfast", "Village lunch", "Cultural dinner"]
        },
        {
          day: 4,
          title: "High Altitude Adventure",
          activities: [
            "Early morning trek to high-altitude viewpoint",
            "Mountain landscape photography masterclass",
            "Weather and light condition techniques",
            "Camping under stars photography"
          ],
          meals: ["Trail breakfast", "Summit lunch", "Camp dinner"]
        },
        {
          day: 5,
          title: "Wildlife and Nature",
          activities: [
            "Wildlife photography in forest reserve",
            "Macro photography of Himalayan flora",
            "Conservation photography ethics workshop",
            "Nature documentary techniques"
          ],
          meals: ["Forest camp breakfast", "Picnic lunch", "Lodge dinner"]
        },
        {
          day: 6,
          title: "Cultural Heritage Focus",
          activities: [
            "Monastery and temple photography",
            "Traditional craft documentation",
            "Festival and ceremony photography",
            "Historical site exploration"
          ],
          meals: ["Monastery breakfast", "Traditional lunch", "Farewell dinner"]
        },
        {
          day: 7,
          title: "Portfolio Development",
          activities: [
            "Comprehensive image review and selection",
            "Advanced post-processing workshop",
            "Portfolio creation guidance",
            "Final presentation preparation"
          ],
          meals: ["Working breakfast", "Light lunch", "Celebration dinner"]
        },
        {
          day: 8,
          title: "Exhibition and Departure",
          activities: [
            "Group exhibition of best photographs",
            "Certificate ceremony",
            "Final feedback and networking"
          ],
          meals: ["Farewell breakfast"]
        }
      ],
      includes: [
        "Professional photography guide and instruction",
        "All accommodation from budget to luxury options",
        "All meals and refreshments during expedition",
        "Transportation to all photography locations",
        "Permits and fees for restricted areas",
        "Basic photography equipment (tripods, filters)",
        "Post-processing software and training",
        "Digital portfolio creation assistance",
        "Certificate of completion"
      ],
      excludes: [
        "Camera and lens equipment (rental available)",
        "International transportation",
        "Travel and equipment insurance",
        "Personal expenses and souvenirs",
        "Alcoholic beverages",
        "Tips for guides and local communities",
        "Emergency evacuation insurance"
      ],
      requirements: [
        "Basic photography knowledge (manual camera operation)",
        "DSLR or mirrorless camera with manual controls",
        "Physical fitness for moderate hiking",
        "Respect for local customs and traditions",
        "Environmental consciousness",
        "Patience for weather-dependent photography"
      ],
      whatToBring: [
        "Camera body and multiple lenses",
        "Extra batteries and memory cards",
        "Sturdy camera bag or backpack",
        "Weather protection for equipment",
        "Comfortable hiking boots",
        "Layered clothing for variable weather",
        "Personal headlamp and flashlight",
        "Portable charger or power bank"
      ],
      cancellationPolicy: "Full refund if cancelled 45 days before expedition. 75% refund 30-44 days before. 50% refund 15-29 days before. No refund within 14 days except for medical emergencies with documentation."
    }
  },
  {
    id: "himalayan-cooking-masterclass",
    title: "Himalayan Cooking Masterclass",
    description: "Learn authentic Himalayan and Tibetan cooking techniques using traditional methods and local organic ingredients.",
    highlights: [
      "Traditional cooking techniques",
      "Organic ingredient foraging",
      "Tibetan momo making workshop",
      "Spice grinding and blending",
      "Fermentation methods",
      "Recipe collection to take home"
    ],
    image: trekkingImage,
    startDate: "2024-12-28",
    endDate: "2024-12-30",
    duration: "3 days, 2 nights",
    price: "₹18,000 per person",
    maxParticipants: 10,
    difficulty: 'Easy',
    content: {
      fullDescription: `Discover the rich culinary traditions of the Himalayas through hands-on cooking experiences that connect you with centuries-old recipes and techniques. This immersive masterclass goes beyond simple cooking lessons to explore the cultural, nutritional, and spiritual aspects of Himalayan cuisine.

Working alongside local grandmothers and professional chefs, participants learn to prepare authentic dishes using traditional methods and locally sourced organic ingredients. The program emphasizes seasonal cooking, fermentation techniques, and the medicinal properties of Himalayan spices and herbs.

Each cooking session is complemented by ingredient foraging walks, where participants learn to identify wild edibles, medicinal plants, and traditional cooking herbs used by mountain communities. The experience includes visits to local organic farms and markets, providing insight into sustainable food systems that have sustained communities for generations.

The masterclass covers various regional cuisines from the Himalayan belt, including Tibetan, Nepali, and local tribal traditions. Participants learn not just recipes but the stories, traditions, and cultural significance behind each dish, creating a deeper appreciation for this rich culinary heritage.`,
      itinerary: [
        {
          day: 1,
          title: "Foundation and Fundamentals",
          activities: [
            "Traditional ingredient introduction and tasting",
            "Basic spice preparation and grinding techniques",
            "First cooking session: Dal and rice preparations",
            "Evening fermentation workshop (starting cultures)"
          ],
          meals: ["Welcome tea and snacks", "Cooked lunch (self-prepared)", "Traditional dinner"]
        },
        {
          day: 2,
          title: "Advanced Techniques",
          activities: [
            "Morning foraging walk for wild edibles",
            "Momo making masterclass (dumplings)",
            "Tibetan bread and noodle preparation",
            "Pickle and preserve making workshop"
          ],
          meals: ["Foraged breakfast additions", "Dumpling lunch", "Noodle dinner"]
        },
        {
          day: 3,
          title: "Complete Meal Creation",
          activities: [
            "Market visit and ingredient selection",
            "Complete traditional feast preparation",
            "Presentation and photography of dishes",
            "Recipe compilation and farewell"
          ],
          meals: ["Light breakfast", "Grand feast lunch", "Farewell snacks"]
        }
      ],
      includes: [
        "All cooking instruction and demonstrations",
        "All ingredients and cooking materials",
        "Traditional cooking tools and equipment use",
        "Foraging guide and safety instruction",
        "Recipe collection with traditional stories",
        "Spice kit to take home",
        "All meals prepared during classes",
        "Certificate of completion"
      ],
      excludes: [
        "Accommodation (can be arranged separately)",
        "Transportation to cooking locations",
        "Personal dietary restriction accommodations",
        "Alcoholic beverages",
        "Additional spice purchases",
        "Private recipe consultation"
      ],
      requirements: [
        "Basic cooking experience helpful but not required",
        "Willingness to try various flavors and textures",
        "Respect for traditional methods and ingredients",
        "Physical ability to stand for cooking sessions",
        "No severe food allergies (limited substitution options)"
      ],
      whatToBring: [
        "Comfortable cooking clothes and apron",
        "Closed-toe shoes for kitchen safety",
        "Notebook for personal recipe notes",
        "Camera for dish photography",
        "Appetite for learning and tasting",
        "Small containers for taking samples home"
      ],
      cancellationPolicy: "Full refund if cancelled 7 days before class. 50% refund 3-6 days before. No refund within 48 hours unless due to illness."
    }
  }
];

export const getEventDetailContent = (eventId: string): DetailPopupContent | null => {
  const event = eventsData.find(e => e.id === eventId);
  if (!event) return null;

  return {
    type: 'event',
    title: event.title,
    subtitle: event.description,
    mainImage: event.image,
    content: {
      fullContent: event.content.fullDescription,
      highlights: event.highlights,
      specifications: {
        "Duration": event.duration,
        "Max Participants": event.maxParticipants.toString(),
        "Difficulty Level": event.difficulty,
        "Start Date": new Date(event.startDate).toLocaleDateString(),
        "End Date": new Date(event.endDate).toLocaleDateString()
      },
      pricing: {
        price: event.price,
        includes: event.content.includes,
        excludes: event.content.excludes
      },
      schedule: {
        duration: event.duration,
        timing: `${new Date(event.startDate).toLocaleDateString()} - ${new Date(event.endDate).toLocaleDateString()}`,
        availability: `${event.maxParticipants} spots available`
      },
      tags: [event.difficulty, `${event.duration}`, `Max ${event.maxParticipants} people`]
    },
    actions: {
      primary: {
        label: "Book Now",
        action: () => {
          // Implement booking logic
          alert("Booking functionality will be implemented here");
        }
      },
      secondary: {
        label: "Inquire Details",
        action: () => {
          // Implement inquiry logic
          window.open(`mailto:info@choklingartahouse.com?subject=Inquiry about ${event.title}`);
        }
      }
    }
  };
};