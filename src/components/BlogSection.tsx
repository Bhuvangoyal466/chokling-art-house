import { Button } from "./ui/button";
import { Calendar, User, ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-himalaya.jpg";
import meditationImage from "@/assets/meditation.jpg";
import trekkingImage from "@/assets/trekking.jpg";

const blogPosts = [
  {
    title: "The Sacred Art of Thangka Painting",
    excerpt: "Discover the ancient Buddhist tradition of Thangka painting, where spirituality meets artistry in intricate mandala designs and sacred imagery.",
    author: "Tenzin Norbu",
    date: "November 28, 2024",
    readTime: "5 min read",
    category: "Culture & Art",
    image: meditationImage,
  },
  {
    title: "10 Hidden Trails Around Chokling Art House",
    excerpt: "From gentle valley walks to challenging mountain treks, explore the pristine trails that showcase the Himalayan landscape in all its glory.",
    author: "Priya Sharma",
    date: "November 15, 2024",
    readTime: "7 min read",
    category: "Adventure",
    image: trekkingImage,
  },
  {
    title: "Living in Harmony: Himalayan Sustainability",
    excerpt: "Learn how traditional Himalayan communities have practiced sustainable living for centuries, and how we honor these principles at our property.",
    author: "Karma Dolma",
    date: "November 5, 2024",
    readTime: "6 min read",
    category: "Sustainability",
    image: heroImage,
  },
];

const BlogSection = () => {
  return (
    <section id="blog" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-6">
            Stories from the Himalayas
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto mb-6" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Insights into Himalayan culture, travel tips, and stories from our mountain sanctuary
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {blogPosts.map((post, index) => (
            <article
              key={index}
              className="bg-card rounded-lg overflow-hidden shadow-card hover:shadow-elegant transition-all duration-500 hover:-translate-y-2 group"
            >
              {/* Featured Image */}
              <div className="relative overflow-hidden h-56">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-gold text-gold-foreground text-xs font-semibold rounded-full">
                    {post.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-heading font-bold text-primary mb-3 group-hover:text-gold transition-colors">
                  {post.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                  {post.excerpt}
                </p>

                {/* Meta Info */}
                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                  <div className="flex items-center gap-1">
                    <User size={14} />
                    {post.author}
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar size={14} />
                    {post.date}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">{post.readTime}</span>
                  <Button variant="ghost" size="sm" className="gap-2 group/btn">
                    Read More
                    <ArrowRight size={16} className="transition-transform group-hover/btn:translate-x-1" />
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Button variant="outline" size="lg">
            View All Stories
          </Button>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
