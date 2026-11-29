import type { BlogPost } from "@/data/blogData";

export const origin = "https://www.choklingarthouse.com";
export const hotelName = "Chokling Art House";
export const stayDescription = "Stay opposite Chokling Monastery in Bir, Himachal Pradesh. Explore private rooms, shared dorms and the rooftop café at Chokling Art House.";
export const storiesDescription = "Plan your stay in Bir Billing with stories about local cafés, Tibetan monasteries, mountain walks and paragliding from Chokling Art House.";

export function pageDetails(path: string, post?: BlogPost) {
  const home = path === "/";
  const listing = path === "/blogs";
  const missing = !home && !listing && !post;
  const url = new URL(post ? "/blogs/" + post.id : listing ? "/blogs" : "/", origin).href;
  const title = post ? post.title + " | " + hotelName : home ? "Chokling Art House | Rooms & Dorms near Chokling Monastery, Bir"
    : listing ? "Bir Billing Travel Stories & Local Guides | Chokling Art House" : "Page not found | Chokling Art House";
  const description = post?.excerpt ?? (home ? stayDescription : listing ? storiesDescription : "Find rooms, local guides and stories from Bir.");
  const image = new URL(post?.image || "/heroimg2.png", origin).href;
  const hotel = { "@type": "Hotel", "@id": origin + "/#hotel", name: hotelName, alternateName: "Chokling ArtHouse - The Treasure of Himalayas",
    url: origin + "/", image, description, telephone: "+91 9888474447", email: "thechoklingbir@gmail.com",
    address: { "@type": "PostalAddress", streetAddress: "Peme Awam Choegar Gyurme Ling Monastery, Bir Colony", addressLocality: "Bir",
      addressRegion: "Himachal Pradesh", postalCode: "176077", addressCountry: "IN" }, sameAs: ["https://www.instagram.com/choklingarthouse/"] };
  const routeSchema = post ? {
    "@type": "BlogPosting", headline: post.title, description, image, mainEntityOfPage: url,
    author: { "@type": post.author === hotelName ? "Organization" : "Person", name: post.author },
    publisher: { "@type": "Organization", name: hotelName, url: origin + "/" },
    datePublished: Number.isFinite(Date.parse(post.date)) ? new Date(post.date).toISOString().slice(0, 10) : undefined,
  } : { "@type": "CollectionPage", name: title, url, description };
  const trail = [{ name: hotelName, item: origin + "/" }, { name: "Stories", item: origin + "/blogs" }];
  if (post) trail.push({ name: post.title, item: url });
  const breadcrumbs = { "@type": "BreadcrumbList", itemListElement: trail.map((entry, i) => ({ "@type": "ListItem", position: i + 1, ...entry })) };
  const schema = { "@context": "https://schema.org", "@graph": home ? [hotel] : [routeSchema, breadcrumbs] };
  return { missing, url, title, description, image, schema, article: Boolean(post) };
}
