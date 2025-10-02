import { useState } from "react";
import { Button } from "./ui/button";
import { Calendar, User, ArrowRight } from "lucide-react";
import { DetailPopup } from "./ui/detail-popup";
import { blogPostsData, getBlogDetailContent } from "@/data/blogData";

const BlogSection = () => {
  const [selectedPost, setSelectedPost] = useState<string | null>(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const handleReadMore = (postId: string) => {
    setSelectedPost(postId);
    setIsPopupOpen(true);
  };

  const handleViewAll = () => {
    // In a real application, this would navigate to a dedicated blog page
    alert("View All Stories functionality - would navigate to dedicated blog page");
  };

  const handleClosePopup = () => {
    setIsPopupOpen(false);
    setSelectedPost(null);
  };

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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {blogPostsData.map((post, index) => (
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
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="gap-2 group/btn"
                    onClick={() => handleReadMore(post.id)}
                  >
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
          <Button variant="outline" size="lg" onClick={handleViewAll}>
            View All Stories
          </Button>
        </div>
      </div>

      {/* Detail Popup */}
      {selectedPost && (
        <DetailPopup
          isOpen={isPopupOpen}
          onClose={handleClosePopup}
          content={getBlogDetailContent(selectedPost)!}
        />
      )}
    </section>
  );
};

export default BlogSection;
