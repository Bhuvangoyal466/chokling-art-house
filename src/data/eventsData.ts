import { DetailPopupContent } from "@/components/ui/detail-popup";
import meditationRetreatImage from "@/assets/meditationretreat.png";
import photoGraphyExpeditionImage from "@/assets/photography.png";
import cookingImage from "@/assets/cooking.png";

export interface EventDetails {
  id: string;
  title: string;
  description: string;
  duration: string;
  difficulty: 'Easy' | 'Moderate' | 'Challenging' | 'Expert';
  groupSize: string;
  price: string;
  image: string;
  content: string;
}

export const eventsData: EventDetails[] = [
  {
    id: "himalayan-meditation-retreat",
    title: "Himalayan Meditation Retreat",
    description: "A transformative 7-day journey into mindfulness practice amidst the serene Himalayan landscape, guided by experienced meditation teachers.",
    duration: "7 days, 6 nights",
    difficulty: 'Easy',
    groupSize: "2-12 people",
    price: "₹45,000 per person",
    image: meditationRetreatImage,
    content: `Escape the chaos and discover inner peace on this profound retreat for all experience levels. Led by seasoned teachers, the program combines Vipassana, loving-kindness, and Tibetan meditation techniques at sacred sites. The journey emphasizes mindful living through conscious eating, a digital detox, and a deep connection with nature. The retreat is all-inclusive, covering 6 nights' accommodation, all organic vegetarian meals, professional instruction, and transportation to practice locations.`
  },
  {
    id: "adventure-photography-expedition",
    title: "Adventure Photography Expedition",
    description: "Capture the breathtaking beauty of the Himalayas on this specialized photography tour designed for both amateur and professional photographers.",
    duration: "8 days, 7 nights",
    difficulty: 'Moderate',
    groupSize: "2-8 people",
    price: "₹65,000 per person",
    image: photoGraphyExpeditionImage,
    content: `Join professional photographers on an expedition to capture the essence of the Himalayas, designed for all skill levels. This tour provides access to carefully selected locations for dramatic landscapes and cultural portraits while teaching advanced techniques and responsible photography practices. Daily post-processing sessions will help you refine your work, ensuring you return with a portfolio-quality collection. The price includes professional instruction, all accommodation and meals, transport, and necessary permits.`
  },
  {
    id: "himalayan-cooking-masterclass",
    title: "Himalayan Cooking Masterclass",
    description: "Learn authentic Himalayan and Tibetan cooking techniques using traditional methods and local organic ingredients.",
    duration: "3 days, 2 nights",
    difficulty: 'Easy',
    groupSize: "2-10 people",
    price: "₹18,000 per person",
    image: cookingImage,
    content: `Immerse yourself in the rich culinary traditions of the Himalayas with this hands-on masterclass. Working alongside local chefs, you will learn to prepare authentic Tibetan and regional dishes using organic ingredients, some of which you'll gather on guided foraging walks. This experience goes beyond recipes to explore the stories and cultural significance behind the food. The package includes all instruction, ingredients, prepared meals, and a recipe collection to take home.`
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
      description: event.content,
      pricing: {
        price: event.price,
        period: "per person"
      },
      schedule: {
        duration: event.duration,
        availability: "Subject to weather conditions"
      },
      tags: [event.difficulty, event.duration, event.groupSize]
    },
    actions: {
      primary: {
        label: "Book Now",
        action: () => {
          window.open("https://wa.me/919888474447", "_blank");
        }
      },
      secondary: {
        label: "Inquire Details",
        action: () => {
          window.open(`mailto:thechoklingbir@gmail.com?subject=Inquiry about ${event.title}`);
        }
      }
    }
  };
};