import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Instagram, Pause, Play } from "lucide-react";
import paragliding from "@/assets/paragliding.png";
import bir from "@/assets/gallery/monastery.jpg";
import rooftop from "@/assets/gallery/rooftop.jpg";

const profile = "https://www.instagram.com/choklingarthouse/";
const reels = [
  { id: "DdgEJMutohg", title: "Bir takes flight", cover: paragliding },
  { id: "DcdNV-2BZrO", title: "A walk through Bir", cover: bir },
  { id: "DcJKz4sAvaE", title: "At Bukhari Café", cover: rooftop },
];

// An original MP4 named after its reel ID enables inline muted playback.
const videos = import.meta.glob<string>("/src/assets/reels/*.mp4", {
  eager: true, query: "?url", import: "default",
});

export default function InstagramSection() {
  const section = useRef<HTMLElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const [index, setIndex] = useState(0);
  const [inView, setInView] = useState(false);
  const [visibleTab, setVisibleTab] = useState(!document.hidden);
  const [paused, setPaused] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [watching, setWatching] = useState(false);
  const [failedVideos, setFailedVideos] = useState<string[]>([]);
  const reel = reels[index];
  const link = `https://www.instagram.com/reel/${reel.id}/`;
  const video = !failedVideos.includes(reel.id) && videos[`/src/assets/reels/${reel.id}.mp4`];
  const active = inView && visibleTab;
  const rotating = active && !paused && !watching;

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(section.current!);
    const onVisibility = () => setVisibleTab(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  useEffect(() => {
    if (!rotating || video) return;
    const timer = window.setTimeout(() => setIndex(i => (i + 1) % reels.length), 6500);
    return () => window.clearTimeout(timer);
  }, [index, rotating, video]);

  useEffect(() => {
    if (!player.current) return;
    if (rotating) void player.current.play().catch(() => setPaused(true));
    else player.current.pause();
  }, [rotating, video]);

  function select(next: number) {
    setWatching(false);
    setIndex((next + reels.length) % reels.length);
  }

  return (
    <section ref={section} id="instagram" aria-labelledby="community-title" className="bg-secondary py-14 text-secondary-foreground md:py-20">
      <div className="container mx-auto grid max-w-5xl items-center gap-8 px-6 md:grid-cols-2 md:gap-16">
        <div>
          <h2 id="community-title" className="font-baron text-4xl leading-tight md:text-5xl">Join our community in Bir</h2>
          <p className="my-5 max-w-md text-lg">What does a day in Bir look like? Catch a flight over the valley, wander the monastery lanes, then meet us at Bukhari Café.</p>
          <a href={profile} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 underline underline-offset-4">
            <Instagram size={20} aria-hidden="true" />instagram.com/choklingarthouse
          </a>
        </div>
        <div aria-label="Featured Instagram reels" aria-roledescription="carousel" role="region" className="mx-auto w-full max-w-sm">
          <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-black text-white">
            {video && active ? (
              <video key={reel.id} ref={player} src={video} poster={reel.cover} muted playsInline controls preload="none"
                aria-label={reel.title} className="h-full w-full object-contain"
                onEnded={() => select(index + 1)}
                onError={() => setFailedVideos(ids => [...ids, reel.id])} />
            ) : watching && active ? (
              <iframe key={reel.id} src={link + "embed/"} title={reel.title} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen className="h-full w-full border-0 bg-white" />
            ) : (
              <button type="button" onClick={() => { setWatching(true); setPaused(true); }} aria-label={`Watch ${reel.title}`} className="relative h-full w-full">
                <img src={reel.cover} alt="" loading="lazy" className="h-full w-full object-cover" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <span className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full bg-white px-4 py-2 font-semibold text-black"><Play size={16} /> Watch reel</span>
              </button>
            )}
          </div>
          <div className="mt-4 flex items-center justify-between gap-2">
            <a href={link} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{reel.title}</a>
            <div className="flex items-center gap-1">
              <button type="button" aria-label="Previous reel" onClick={() => select(index - 1)} className="p-2"><ChevronLeft /></button>
              <button type="button" aria-label={paused ? "Resume carousel" : "Pause carousel"} onClick={() => { setWatching(false); setPaused(!paused); }} className="p-2">{paused ? <Play size={18} /> : <Pause size={18} />}</button>
              <button type="button" aria-label="Next reel" onClick={() => select(index + 1)} className="p-2"><ChevronRight /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
