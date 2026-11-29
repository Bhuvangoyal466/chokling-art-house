import lobby from "@/assets/gallery/lobby.jpg";

const people = [
  {
    name: "Gaurav Malik",
    role: "Founder & curator",
    story: "Gaurav helped shape the Art House around a simple idea: give artists a place to make and show their work in Bir. The team sourced materials locally for artists to turn into parts of the house.",
  },
  {
    name: "Mandeep",
    role: "Host",
    story: "Mandeep has hosted guests since 2022. She speaks Hindi, Punjabi and English, and shares a love of travel, photography and baking.",
  },
  {
    name: "Sarthak Dubey & Sangeeta Arya",
    role: "Artists",
    story: "Sarthak’s first commission here was for three murals. As more artists joined in, the project grew into the Art House. Sangeeta helped design the rooftop café.",
  },
];

export default function PeopleSection() {
  return (
    <section id="our-team" aria-labelledby="our-team-title" className="bg-background py-16 md:py-24">
      <div className="container mx-auto grid max-w-6xl gap-8 px-4 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 id="our-team-title" className="font-heading text-4xl font-bold text-primary md:text-5xl">
            The people behind Chokling
          </h2>
          <figure className="mt-6">
            <img src={lobby} alt="The lobby at Chokling Art House in Bir" loading="lazy" decoding="async"
              className="aspect-[4/3] w-full rounded-2xl object-cover" />
            <figcaption className="mt-2 text-sm text-muted-foreground">Inside the Art House, Bir</figcaption>
          </figure>
        </div>
        <div className="divide-y divide-border">
          {people.map(({ name, role, story }) => (
            <article key={name} className="py-5 first:pt-0">
              <p className="text-sm font-semibold text-primary">{role}</p>
              <h3 className="mt-1 font-heading text-2xl text-foreground">{name}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{story}</p>
            </article>
          ))}
          <article className="pt-5">
            <h3 className="font-heading text-2xl text-foreground">A welcome worth remembering</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              In April 2026, a guest singled out Muskan for the welcome she gave them in Bir.
              A family who stayed in 2023 thanked Syed and the team for their help during their stay.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
