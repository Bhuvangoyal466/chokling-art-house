import { useEffect, useRef, useState } from "react";

interface FeaturedReel {
  title: string;
  permalink: string;
  videoUrl: string;
}

// Pair each selected Instagram permalink with its first-party video export.
const featuredReels: FeaturedReel[] = [];
const profileUrl = "https://www.instagram.com/choklingarthouse/reels/";

function ReelCard({ reel }: { reel: FeaturedReel }) {
  const player = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const video = player.current;
    if (!video) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.intersectionRatio >= 0.5);
      if (entry.isIntersecting) setLoaded(true);
    }, { threshold: [0, 0.5] });
    observer.observe(video);
    const syncPlayback = () => {
      if (visible && !document.hidden && !motion.matches) {
        void video.play().catch(() => {});
      } else {
        video.pause();
      }
    };
    syncPlayback();
    document.addEventListener("visibilitychange", syncPlayback);
    motion.addEventListener("change", syncPlayback);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncPlayback);
      motion.removeEventListener("change", syncPlayback);
    };
  }, [visible, loaded]);

  return (
    <article>
      <video ref={player} src={loaded ? reel.videoUrl : undefined} muted loop playsInline
        preload="none" controls aria-label={reel.title}
        className="aspect-[9/16] w-full rounded-xl bg-black object-cover" />
      <a href={reel.permalink} target="_blank" rel="noopener noreferrer"
        className="mt-2 inline-block text-primary underline">{reel.title} on Instagram</a>
    </article>
  );
}

export default function InstagramSection() {
  return (
    <section id="instagram" aria-labelledby="instagram-heading" className="bg-muted/40 py-16">
      <div className="container mx-auto px-4 text-center">
        <h2 id="instagram-heading" className="font-baron text-4xl text-primary">Chokling on Instagram</h2>
        {featuredReels.length > 0 && (
          <div className="mx-auto mt-8 grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featuredReels.slice(0, 4).map(reel => <ReelCard key={reel.permalink} reel={reel} />)}
          </div>
        )}
        <a href={profileUrl} target="_blank" rel="noopener noreferrer"
          className="mt-6 inline-block rounded-full bg-primary px-6 py-3 text-primary-foreground">
          Watch @choklingarthouse reels
        </a>
      </div>
    </section>
  );
}
