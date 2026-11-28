const reels = ["DdgEJMutohg", "DcdNV-2BZrO", "DcJKz4sAvaE"];

export default function InstagramSection() {
  return (
    <section id="instagram" aria-labelledby="instagram-heading" className="bg-muted/40 py-16">
      <div className="container mx-auto px-4 text-center">
        <h2 id="instagram-heading" className="font-baron text-4xl text-primary">Chokling on Instagram</h2>
        <div className="mx-auto mt-8 grid max-w-6xl gap-6 lg:grid-cols-3">
          {reels.map((id, index) => {
            const permalink = `https://www.instagram.com/reel/${id}/`;
            const title = `Chokling Art House reel ${index + 1}`;
            return (
              <article key={id} className="mx-auto w-full max-w-sm">
                <iframe
                  src={`${permalink}embed/`}
                  title={title}
                  loading="lazy"
                  allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                  allowFullScreen
                  className="h-[min(680px,165vw)] w-full rounded-xl border bg-white"
                />
                <a href={permalink} target="_blank" rel="noopener noreferrer"
                  aria-label={`Watch ${title} on Instagram`}
                  className="mt-2 inline-block text-primary underline">
                  Watch on Instagram
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
