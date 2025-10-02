import heroImage from "@/assets/heroimg2.png";
import meditationImage from "@/assets/meditation.jpg";
import trekkingImage from "@/assets/trekking.jpg";
import himalayaImage from "@/assets/hero-himalaya.jpg";
import { DetailPopupContent } from "@/components/ui/detail-popup";

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
  content: {
    fullContent: string;
    tags: string[];
    relatedPosts: string[];
  };
}

export const blogPostsData: BlogPost[] = [
  {
    id: "thangka-painting",
    title: "The Sacred Art of Thangka Painting",
    excerpt: "Discover the ancient Buddhist tradition of Thangka painting, where spirituality meets artistry in intricate mandala designs and sacred imagery.",
    author: "Tenzin Norbu",
    date: "November 28, 2024",
    readTime: "5 min read",
    category: "Culture & Art",
    image: meditationImage,
    content: {
      fullContent: `Thangka painting represents one of the most sophisticated and spiritually significant art forms in Tibetan Buddhist culture. These intricate scroll paintings serve not merely as decorative art but as powerful meditation aids, teaching tools, and sacred objects that bridge the physical and spiritual worlds.

The word "thangka" comes from the Tibetan word meaning "thing that one unrolls." These portable paintings were traditionally created on cotton or silk and could be easily transported by nomadic communities across the high plateaus of Tibet. Each thangka tells a story, whether depicting the life of Buddha, various bodhisattvas, or complex mandala designs that represent the universe itself.

At Chokling Art House, we are privileged to witness the continuation of this ancient tradition. Local artists, trained in monasteries and art schools, spend months creating each piece. The process begins with preparing the canvas, applying sizing made from rabbit skin glue, and creating a perfectly smooth surface. The artist then sketches the composition using traditional proportions and measurements that have been passed down through generations.

The pigments used in thangka painting are traditionally mineral-based, creating colors that can last for centuries. Lapis lazuli creates the deep blues, cinnabar produces vibrant reds, and gold leaf adds luminous highlights. Each color has symbolic meaning: blue represents the infinite sky of wisdom, red symbolizes compassion and power, while gold signifies the enlightened mind.

The creation of a thangka is considered a form of meditation in itself. Artists must maintain pure intentions and often recite mantras while working. Many paintings include texts and mantras written in gold or silver, adding another layer of spiritual significance to the artwork.

For visitors to our region, observing thangka painting offers a unique window into the living tradition of Tibetan Buddhism. The patience, skill, and devotion required to create these masterpieces reflect the same qualities cultivated in Buddhist practice: mindfulness, compassion, and the pursuit of wisdom.

We encourage guests to visit local studios where they can witness this remarkable art form being created and even participate in basic painting workshops, gaining hands-on appreciation for this sacred tradition.`,
      tags: ["Thangka", "Buddhist Art", "Tibetan Culture", "Meditation", "Sacred Art", "Traditional Crafts"],
      relatedPosts: ["himalayan-sustainability", "hidden-trails"]
    }
  },
  {
    id: "hidden-trails",
    title: "10 Hidden Trails Around Chokling Art House",
    excerpt: "From gentle valley walks to challenging mountain treks, explore the pristine trails that showcase the Himalayan landscape in all its glory.",
    author: "Priya Sharma",
    date: "November 15, 2024",
    readTime: "7 min read",
    category: "Adventure",
    image: trekkingImage,
    content: {
      fullContent: `The Himalayas surrounding Chokling Art House offer some of the most spectacular and diverse trekking experiences in the world. From gentle morning walks through rhododendron forests to challenging multi-day expeditions, our location provides access to trails that range from beginner-friendly to expert-level adventures.

**1. Sunrise Ridge Trail (1 hour, Easy)**
Begin your day with this gentle 2km walk that leads to a perfect sunrise viewpoint. The trail winds through terraced fields and pine forests, offering panoramic views of snow-capped peaks. Best undertaken between 5:30-7:00 AM.

**2. Monastery Loop (2 hours, Easy-Moderate)**
This cultural trek combines natural beauty with spiritual exploration. The 4km circular route visits three small monasteries, each offering unique architectural styles and peaceful meditation spaces. Monks often welcome respectful visitors for tea and conversation.

**3. Rhododendron Valley (3 hours, Moderate)**
During spring (March-May), this trail transforms into a natural gallery of blooming rhododendrons in shades of red, pink, and white. The 6km trail descends into a hidden valley where these magnificent trees create a colorful canopy overhead.

**4. Waterfall Circuit (4 hours, Moderate)**
This adventure leads to three pristine waterfalls, each with distinct characteristics. The trail includes stream crossings, rocky scrambles, and forest paths. Swimming is possible in natural pools during warmer months.

**5. Alpine Meadow Trek (5 hours, Moderate-Challenging)**
Ascend through multiple climate zones to reach high-altitude meadows carpeted with wildflowers during summer. This 8km trek offers opportunities to spot blue sheep, snow leopards' tracks, and rare high-altitude birds.

**6. Ancient Trade Route (6 hours, Challenging)**
Follow sections of the historic trans-Himalayan trade route once used by merchants carrying goods between Tibet and India. Stone markers, rest houses ruins, and spectacular mountain vistas mark this historically significant path.

**7. Sacred Lake Pilgrimage (7 hours, Challenging)**
This demanding 12km trek leads to a high-altitude sacred lake considered holy by both Buddhists and Hindus. The pristine alpine environment and spiritual significance make this challenging journey deeply rewarding.

**8. Forest Temple Trail (2.5 hours, Easy-Moderate)**
Discover hidden forest temples and meditation caves used by hermit monks for centuries. This mystical trail combines natural beauty with spiritual heritage, winding through old-growth forests and past sacred springs.

**9. Village Heritage Walk (3.5 hours, Moderate)**
Experience traditional Himalayan village life while enjoying spectacular mountain views. This cultural trek visits working farms, traditional houses, and local craftspeople, offering insights into centuries-old ways of life.

**10. Peak Challenge (Full Day, Expert)**
For experienced trekkers, this 15km high-altitude challenge leads to a 4,200m summit offering 360-degree views of major Himalayan peaks. Requires excellent fitness, proper acclimatization, and mountain experience.

**Safety and Preparation:**
All treks require appropriate footwear, weather protection, and sufficient water. Our experienced local guides provide safety briefings, cultural context, and ensure minimal environmental impact. Weather conditions can change rapidly in mountain environments, so flexibility and preparation are essential.

**Best Seasons:**
Spring (March-May) offers blooming flowers and clear skies. Autumn (September-November) provides the clearest mountain views and stable weather. Summer brings lush vegetation but occasional afternoon rain. Winter treks are possible but require special preparation.`,
      tags: ["Trekking", "Adventure", "Hiking", "Nature", "Mountains", "Local Guides", "Outdoor Activities"],
      relatedPosts: ["thangka-painting", "himalayan-sustainability"]
    }
  },
  {
    id: "himalayan-sustainability",
    title: "Living in Harmony: Himalayan Sustainability",
    excerpt: "Learn how traditional Himalayan communities have practiced sustainable living for centuries, and how we honor these principles at our property.",
    author: "Karma Dolma",
    date: "November 5, 2024",
    readTime: "6 min read",
    category: "Sustainability",
    image: heroImage,
    content: {
      fullContent: `Sustainability in the Himalayas is not a modern concept but an ancient way of life that has allowed communities to thrive in harmony with one of the world's most challenging environments for over a millennium. At Chokling Art House, we have learned from these time-tested practices and integrated them into our operations, creating a model of responsible tourism that respects both the environment and local culture.

**Traditional Wisdom in Practice**

Himalayan communities have always understood that survival depends on working with nature rather than against it. Traditional architecture uses local materials like stone, timber, and mud, creating buildings that are naturally insulated and blend seamlessly with the landscape. Our property reflects these principles, using locally sourced materials and traditional construction techniques that require minimal energy for heating and cooling.

Water management has been crucial for Himalayan survival. Ancient irrigation systems, terraced farming, and rainwater harvesting techniques maximize the use of precious water resources. We've implemented these traditional methods alongside modern water conservation technologies, achieving a 40% reduction in water consumption compared to conventional hospitality operations.

**Energy from the Elements**

The Himalayas offer abundant renewable energy sources, and traditional communities have always utilized these gifts. Solar energy is captured using both ancient passive solar design principles and modern photovoltaic systems. Our property generates 70% of its electricity from solar panels positioned according to traditional knowledge of seasonal sun patterns.

Wind power, historically used for prayer wheels and grain grinding, now contributes to our renewable energy mix. Micro-hydro systems, following designs used by mountain communities for centuries, harness the power of mountain streams to generate clean electricity.

**Food Systems and Agriculture**

Traditional Himalayan agriculture practices polyculture, growing multiple crops together to maximize yield while maintaining soil health. Our kitchen garden follows these principles, producing herbs, vegetables, and grains using ancient companion planting techniques. We source 80% of our food from local organic farms within a 50km radius, supporting traditional farming communities while reducing transportation emissions.

Food preservation methods developed to survive harsh winters are still practiced today. Fermentation, drying, and storage techniques allow communities to maintain nutrition year-round without refrigeration. Our kitchen incorporates these methods, reducing energy consumption while offering guests authentic flavors and nutrition.

**Waste as Resource**

In traditional Himalayan culture, nothing is wasted. Organic matter becomes compost, animal waste fuels cooking fires, and even human waste is carefully composted to fertilize crops. We've implemented comprehensive waste management systems based on these principles, achieving zero waste to landfill through composting, recycling, and creative reuse programs.

Building materials are recycled and repurposed across generations. Old timber finds new life in construction projects, stone is quarried and reused multiple times, and metal items are repaired rather than replaced. This circular economy approach minimizes resource extraction and environmental impact.

**Community Integration**

Sustainability in the Himalayas is inherently community-focused. Decisions are made collectively, resources are shared, and knowledge is passed down through generations. We operate as part of this community network, employing local residents, purchasing from local businesses, and contributing to community development projects.

Our staff training programs focus on traditional ecological knowledge alongside modern sustainability practices. This approach ensures that ancient wisdom is preserved while adapting to contemporary challenges like climate change and increasing tourism pressure.

**Climate Adaptation**

Himalayan communities have always adapted to extreme climate variability, but climate change presents new challenges. Traditional knowledge about weather patterns, seasonal timing, and crop selection provides valuable insights for adaptation strategies.

We work with local communities to document and preserve traditional ecological knowledge while supporting adaptation efforts. This includes developing climate-resilient crops, improving water storage systems, and creating economic opportunities that don't depend solely on climate-sensitive activities.

**The Future of Himalayan Sustainability**

As global attention focuses on sustainability, the Himalayas offer valuable lessons about living within planetary boundaries. The integration of traditional wisdom with modern technology creates powerful solutions for environmental challenges.

At Chokling Art House, we see ourselves as custodians of both cultural and environmental heritage. Our commitment extends beyond our property to supporting regional sustainability initiatives, contributing to research on traditional ecological knowledge, and demonstrating that responsible tourism can benefit both visitors and local communities.

Every guest who chooses to stay with us becomes part of this sustainability story, experiencing firsthand how ancient wisdom and modern innovation can create a harmonious relationship with nature.`,
      tags: ["Sustainability", "Traditional Knowledge", "Environmental Conservation", "Community", "Renewable Energy", "Organic Farming"],
      relatedPosts: ["thangka-painting", "hidden-trails"]
    }
  }
];

export const getBlogDetailContent = (postId: string): DetailPopupContent | null => {
  const post = blogPostsData.find(p => p.id === postId);
  if (!post) return null;

  return {
    type: 'blog',
    title: post.title,
    subtitle: post.excerpt,
    mainImage: post.image,
    content: {
      fullContent: post.content.fullContent,
      tags: post.content.tags,
      metadata: {
        author: post.author,
        date: post.date,
        readTime: post.readTime,
        category: post.category
      }
    },
    relatedItems: post.content.relatedPosts.map(relatedId => {
      const relatedPost = blogPostsData.find(p => p.id === relatedId);
      return relatedPost ? {
        title: relatedPost.title,
        image: relatedPost.image,
        link: `#blog-${relatedPost.id}`
      } : {
        title: "Related Article",
        image: himalayaImage,
        link: "#"
      };
    }),
    actions: {
      primary: {
        label: "Share Article",
        action: () => {
          if (navigator.share) {
            navigator.share({
              title: post.title,
              text: post.excerpt,
              url: window.location.href
            });
          }
        }
      },
      secondary: {
        label: "Save for Later",
        action: () => {
          localStorage.setItem(`saved-blog-${post.id}`, JSON.stringify(post));
        }
      }
    }
  };
};