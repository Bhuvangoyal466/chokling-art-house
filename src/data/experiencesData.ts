import { DetailPopupContent } from "@/components/ui/detail-popup";
import trekkingImage from "@/assets/trekking.jpg";
import meditationImage from "@/assets/meditation.jpg";
import himalayaImage from "@/assets/hero-himalaya.jpg";
import heroImage from "@/assets/heroimg2.png";

export interface ExperienceDetails {
  id: string;
  title: string;
  description: string;
  duration: string;
  difficulty: 'Easy' | 'Moderate' | 'Challenging' | 'Expert';
  groupSize: string;
  price: string;
  image: string;
  content: {
    fullDescription: string;
    highlights: string[];
    itinerary: string[];
    includes: string[];
    requirements: string[];
    bestSeasons: string[];
    weatherConsiderations: string;
    safetyMeasures: string[];
    localInsights: string;
  };
}

export const experiencesData: ExperienceDetails[] = [
  {
    id: "guided-himalayan-trekking",
    title: "Guided Himalayan Trekking",
    description: "Multi-day trekking expeditions through pristine mountain trails, ancient forests, and traditional villages with experienced local guides.",
    duration: "3-7 days",
    difficulty: 'Moderate',
    groupSize: "2-8 people",
    price: "₹4,500/day per person",
    image: trekkingImage,
    content: {
      fullDescription: `Experience the raw beauty and spiritual energy of the Himalayas through carefully designed trekking routes that showcase the region's incredible diversity. Our guided trekking experiences range from gentle valley walks suitable for families to challenging high-altitude expeditions for experienced mountaineers.

Each trek is led by certified local guides who possess intimate knowledge of the terrain, weather patterns, flora, fauna, and cultural significance of the areas visited. These guides are not just pathfinders but storytellers, sharing generations of mountain wisdom, local legends, and practical knowledge that transforms a simple walk into a profound cultural and natural immersion.

Our trekking routes have been developed over years of exploration to minimize environmental impact while maximizing the experiential value for our guests. We work closely with local communities to ensure that trekking activities contribute positively to local economies and conservation efforts.

Safety is paramount in all our trekking operations. Each guide carries comprehensive first aid equipment and communication devices, and all routes are selected based on current weather conditions and participant fitness levels. We maintain detailed emergency protocols and have established relationships with local rescue services.

The trekking experience extends beyond walking – participants learn about traditional navigation techniques, mountain photography, weather reading, and basic survival skills. Evening campfire sessions include storytelling, astronomy lessons under clear mountain skies, and discussions about Himalayan ecology and conservation.`,
      highlights: [
        "Expert local guides with generations of mountain knowledge",
        "Customizable routes based on fitness level and interests",
        "Wildlife spotting opportunities including blue sheep and snow leopards",
        "Visit traditional villages and interact with local families",
        "Photography instruction for capturing mountain landscapes",
        "Traditional camping with local cuisine preparation",
        "Educational content about Himalayan ecology and culture",
        "Small group sizes ensuring personalized attention"
      ],
      itinerary: [
        "Day 1: Orientation, equipment check, acclimatization walk, and base camp setup",
        "Day 2-3: Progressive altitude gain through various terrain and ecosystems",
        "Day 4-5: High-altitude sections with spectacular panoramic views",
        "Day 6: Cultural immersion in traditional mountain village",
        "Day 7: Descent and celebration of successful expedition completion"
      ],
      includes: [
        "Certified local guide and porter services",
        "All camping equipment including tents and sleeping bags",
        "Three meals per day prepared by experienced camp cook",
        "Permits and fees for protected area access",
        "Basic first aid and emergency communication equipment",
        "Transportation to and from trek starting points",
        "Cultural site visits and village interaction opportunities",
        "Photography guidance and equipment protection tips"
      ],
      requirements: [
        "Moderate physical fitness with regular exercise routine",
        "Previous hiking experience recommended but not mandatory",
        "Proper trekking boots and weather-appropriate clothing",
        "Positive attitude and respect for local customs",
        "Willingness to participate in group activities and decisions",
        "Travel insurance covering high-altitude activities"
      ],
      bestSeasons: ["Spring (March-May)", "Autumn (September-November)", "Early Winter (December-January)"],
      weatherConsiderations: "Mountain weather can change rapidly. Spring offers blooming rhododendrons and clear views, autumn provides the most stable weather and clearest mountain vistas, while winter brings crisp air and possible snow at higher elevations. Summer monsoons can make trails muddy and limit visibility.",
      safetyMeasures: [
        "Daily health checks and acclimatization monitoring",
        "Emergency evacuation procedures and insurance",
        "Weather monitoring and route adjustments as needed",
        "Comprehensive first aid training for all guides",
        "Regular communication with base camp and emergency services",
        "Backup routes planned for all major treks"
      ],
      localInsights: "Our treks pass through areas inhabited by various ethnic communities including Sherpa, Tamang, and Gurung peoples. Participants learn about traditional mountain agriculture, ancient trade routes, medicinal plants, and sustainable living practices that have allowed these communities to thrive in harmony with the mountain environment for centuries."
    }
  },
  {
    id: "cultural-monastery-visits",
    title: "Cultural Monastery Visits",
    description: "Immersive experiences in active Buddhist monasteries, including meditation sessions, teachings, and interaction with monks.",
    duration: "Half day to 2 days",
    difficulty: 'Easy',
    groupSize: "2-12 people",
    price: "₹2,500/day per person",
    image: meditationImage,
    content: {
      fullDescription: `Step into the living heart of Himalayan Buddhism through carefully arranged visits to active monasteries where ancient traditions continue to flourish. These cultural experiences offer rare insights into monastic life, Buddhist philosophy, and the spiritual practices that have shaped Himalayan culture for over a millennium.

Our monastery visits are arranged in collaboration with resident monks and monastery administrators, ensuring authentic experiences that respect the sacred nature of these spiritual communities. Participants gain access to areas typically closed to casual visitors and engage in meaningful dialogue with practitioners who have dedicated their lives to spiritual development.

Each monastery visit includes guided tours of architectural treasures, explanations of Buddhist art and symbolism, and opportunities to observe or participate in daily rituals and ceremonies. The experience is enhanced by discussions with monks about Buddhist philosophy, meditation techniques, and the role of monasteries in preserving Tibetan culture.

These visits are designed to be educational and transformative rather than merely touristic. Participants learn about the practical aspects of monastic life, the preservation of ancient texts and traditions, and the ongoing challenges faced by these spiritual communities in the modern world.

The program includes meditation instruction from experienced practitioners, providing participants with practical tools for incorporating mindfulness and compassion into their daily lives. These teachings are adapted for Western audiences while maintaining their authentic Buddhist foundation.`,
      highlights: [
        "Access to restricted areas of ancient monasteries",
        "Personal meditation instruction from experienced monks",
        "Participation in daily prayer ceremonies and rituals",
        "Traditional Buddhist art and architecture explanations",
        "Manuscript viewing and calligraphy demonstrations",
        "Tea ceremonies and informal discussions with monks",
        "Insight into monastic daily life and spiritual practices",
        "Photography opportunities in stunning spiritual settings"
      ],
      itinerary: [
        "Morning: Traditional welcome ceremony and monastery introduction",
        "Mid-morning: Guided tour of temples, libraries, and sacred art",
        "Afternoon: Meditation session and spiritual instruction",
        "Late afternoon: Participation in evening prayers and rituals",
        "Evening: Community dinner and informal discussion with monks"
      ],
      includes: [
        "Monastery entrance fees and special access permissions",
        "Experienced cultural guide and translator services",
        "Meditation instruction and practice materials",
        "Traditional monastery meals when staying overnight",
        "Cultural orientation and etiquette briefing",
        "Transportation to multiple monastery locations",
        "Ceremonial scarves and appropriate offerings",
        "Educational materials about Buddhist traditions"
      ],
      requirements: [
        "Respectful attitude toward religious practices and customs",
        "Appropriate conservative dress covering arms and legs",
        "Willingness to participate in silent periods and meditation",
        "Respect for photography restrictions in sacred areas",
        "Open mind toward different spiritual and cultural perspectives",
        "Basic physical ability to walk on uneven surfaces"
      ],
      bestSeasons: ["All year", "Spring festivals (March-April)", "Autumn ceremonies (September-October)"],
      weatherConsiderations: "Monastery visits are possible year-round as most activities take place indoors. However, festivals and special ceremonies are seasonal, with major celebrations occurring during spring and autumn months.",
      safetyMeasures: [
        "Cultural sensitivity briefings before each visit",
        "Appropriate dress code enforcement and guidance",
        "Respect for monastery rules and monk schedules",
        "Emergency contact protocols with monastery authorities",
        "Health considerations for high-altitude monastery locations"
      ],
      localInsights: "Many of these monasteries serve as centers of learning preserving not only religious traditions but also traditional medicine, astronomy, art, and philosophy. Some house libraries containing rare manuscripts written on palm leaves and hand-illuminated texts that are centuries old, representing irreplaceable cultural treasures."
    }
  },
  {
    id: "traditional-craft-workshops",
    title: "Traditional Craft Workshops",
    description: "Hands-on learning experiences in traditional Himalayan crafts including thangka painting, wood carving, and textile weaving.",
    duration: "2-5 days",
    difficulty: 'Easy',
    groupSize: "3-8 people",
    price: "₹3,200/day per person",
    image: heroImage,
    content: {
      fullDescription: `Discover the intricate world of traditional Himalayan craftsmanship through immersive workshops that connect participants with master artisans who have inherited centuries-old techniques. These hands-on experiences go beyond simple craft classes to explore the cultural, spiritual, and practical significance of traditional arts in Himalayan society.

Working directly with local master craftspeople, participants learn traditional techniques that have been passed down through generations of families and monastery workshops. Each craft carries deep cultural meaning and spiritual significance, making these workshops both educational and transformative experiences.

The workshops cover various traditional crafts including thangka painting (Buddhist scroll paintings), wood carving, textile weaving, metalwork, and traditional jewelry making. Each craft requires different skills and sensitivities, allowing participants to discover their interests and talents while gaining appreciation for the patience and dedication required to master these arts.

Master artisans share not only technical skills but also the stories, traditions, and spiritual aspects associated with each craft. Participants learn about the symbolic meanings of colors, patterns, and forms, as well as the role these crafts play in religious ceremonies, daily life, and cultural preservation.

The workshop experience includes visits to local workshops and studios where these crafts are still practiced commercially, providing insight into how traditional skills adapt to modern economic realities while maintaining their authentic character.`,
      highlights: [
        "One-on-one instruction from master artisans",
        "Traditional tools and materials provided",
        "Cultural context and symbolic meaning explanations",
        "Visit to local workshops and artisan communities",
        "Completion of personal art piece to take home",
        "Understanding of traditional color preparation and techniques",
        "Insight into spiritual and cultural significance of designs",
        "Support for local artisan communities and craft preservation"
      ],
      itinerary: [
        "Day 1: Introduction to craft traditions and basic technique learning",
        "Day 2-3: Progressive skill development and personal project work",
        "Day 4: Advanced techniques and cultural significance discussions",
        "Day 5: Project completion, presentation, and artisan community visit"
      ],
      includes: [
        "Expert instruction from certified master craftspeople",
        "All materials, tools, and supplies for chosen craft",
        "Cultural background education and symbolism explanation",
        "Personal workspace and individual attention",
        "Visits to traditional workshops and artisan homes",
        "Certificate of participation and skill recognition",
        "Packaging and protection for completed artwork",
        "Basic tool kit for continuing practice at home"
      ],
      requirements: [
        "Patience and willingness to learn detailed techniques",
        "Respect for traditional methods and cultural significance",
        "Basic fine motor skills and steady hand coordination",
        "Openness to spiritual and cultural aspects of crafts",
        "Commitment to complete chosen project",
        "Appreciation for slow, meditative work processes"
      ],
      bestSeasons: ["All year", "Winter months ideal for indoor activities", "Spring and autumn for outdoor drying processes"],
      weatherConsiderations: "Most craft workshops take place in covered areas and are weather-independent. However, certain processes like natural dye preparation and textile drying work best in dry, sunny conditions.",
      safetyMeasures: [
        "Proper tool handling instruction and supervision",
        "Use of non-toxic traditional materials when possible",
        "First aid available for minor cuts or injuries",
        "Adequate lighting and ventilation in workshop spaces",
        "Regular breaks to prevent eye strain and repetitive motion issues"
      ],
      localInsights: "These traditional crafts represent living links to ancient Himalayan culture. Many techniques remain unchanged for centuries, and master artisans often come from families where these skills have been preserved for generations. By learning these crafts, participants contribute to their preservation and support artisan communities economically."
    }
  },
  {
    id: "wildlife-photography-safari",
    title: "Wildlife Photography Safari",
    description: "Specialized photography expeditions focused on capturing Himalayan wildlife including snow leopards, blue sheep, and rare birds.",
    duration: "4-8 days",
    difficulty: 'Challenging',
    groupSize: "2-6 people",
    price: "₹8,500/day per person",
    image: himalayaImage,
    content: {
      fullDescription: `Embark on an extraordinary journey to document some of the world's most elusive and magnificent wildlife in their pristine Himalayan habitat. This specialized photography safari combines expert wildlife tracking with professional photography instruction, offering participants unique opportunities to capture images of rare and endangered species.

Led by wildlife biologists and professional photographers with years of experience in Himalayan ecosystems, these safaris provide access to protected areas and private reserves where wildlife viewing opportunities are optimized. The program focuses on ethical wildlife photography practices that prioritize animal welfare and conservation.

The Himalayan region hosts an incredible diversity of wildlife adapted to extreme mountain conditions. From the legendary snow leopard to colorful high-altitude birds, participants have opportunities to photograph species found nowhere else on earth. The safari also includes education about conservation challenges and the role of photography in wildlife protection.

Each safari is timed to coincide with optimal wildlife activity periods and includes both vehicle-based and walking safaris depending on the target species and terrain. Participants learn specialized techniques for mountain wildlife photography including long lens usage, camouflage techniques, and behavior prediction.

The experience extends beyond photography to include comprehensive education about Himalayan ecosystems, conservation efforts, and the cultural relationship between local communities and wildlife. Participants contribute to ongoing research through photo documentation and behavior observations.`,
      highlights: [
        "Opportunities to photograph snow leopards and other rare cats",
        "High-altitude bird photography including golden eagles",
        "Blue sheep, ibex, and other mountain ungulates",
        "Professional instruction in wildlife photography techniques",
        "Access to exclusive wildlife viewing areas",
        "Contribution to wildlife research and conservation",
        "Education about Himalayan ecosystem conservation",
        "Small groups ensuring minimal wildlife disturbance"
      ],
      itinerary: [
        "Day 1-2: Acclimatization and equipment familiarization in lower altitudes",
        "Day 3-5: High-altitude wildlife tracking and photography sessions",
        "Day 6-7: Specialized shoots targeting specific species or behaviors",
        "Day 8: Image review, conservation discussion, and departure preparation"
      ],
      includes: [
        "Expert wildlife guide and photography instructor",
        "Specialized camera equipment rental options",
        "All permits for protected area access",
        "Accommodation ranging from lodges to research stations",
        "All meals optimized for high-altitude activities",
        "Transportation including specialized wildlife viewing vehicles",
        "Contribution to local conservation projects",
        "Digital image storage and basic processing instruction"
      ],
      requirements: [
        "Advanced photography skills and equipment familiarity",
        "Excellent physical fitness for high-altitude tracking",
        "Patience for long waiting periods and early morning starts",
        "Respect for wildlife and ethical photography practices",
        "Telephoto lens (400mm minimum recommended)",
        "Experience with manual camera settings and challenging lighting"
      ],
      bestSeasons: ["Late autumn (November-December)", "Late winter (February-March)", "Early spring (April-May)"],
      weatherConsiderations: "Wildlife activity varies by season and weather. Winter offers best snow leopard opportunities but requires extreme cold weather preparation. Spring provides diverse species activity but variable weather conditions. Clear, cold days generally offer best wildlife viewing.",
      safetyMeasures: [
        "Comprehensive high-altitude safety protocols",
        "Emergency communication equipment in remote areas",
        "Wildlife safety briefings and encounter procedures",
        "Experienced guides trained in first aid and rescue",
        "Regular safety checks and risk assessments",
        "Emergency evacuation procedures and insurance coverage"
      ],
      localInsights: "Local communities play crucial roles in wildlife conservation, often serving as guardians of traditional territories where wildlife thrives. Many guides are community members who combine traditional tracking knowledge with modern conservation science, providing unique insights into animal behavior and habitat use."
    }
  }
];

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
      fullContent: experience.content.fullDescription,
      highlights: experience.content.highlights,
      specifications: {
        "Duration": experience.duration,
        "Difficulty": experience.difficulty,
        "Group Size": experience.groupSize,
        "Price": experience.price
      },
      schedule: {
        duration: experience.duration,
        availability: "Year-round with seasonal variations",
        seasons: experience.content.bestSeasons
      },
      pricing: {
        price: experience.price,
        includes: experience.content.includes
      },
      tags: [experience.difficulty, experience.duration, experience.groupSize]
    },
    actions: {
      primary: {
        label: "Book Experience",
        action: () => {
          alert("Booking functionality will be implemented here");
        }
      },
      secondary: {
        label: "Ask Questions",
        action: () => {
          window.open(`mailto:info@choklingartahouse.com?subject=Questions about ${experience.title}`);
        }
      }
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
          window.open(`mailto:info@choklingartahouse.com?subject=Print Request for ${category.title}`);
        }
      }
    }
  };
};