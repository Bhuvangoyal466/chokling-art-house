import { readFile, writeFile, mkdir, rm } from "node:fs/promises";
import { dirname, join } from "node:path";
import { cloneElement, createElement as h } from "react";
import { renderToStaticMarkup as html } from "react-dom/server";
import { createServer } from "vite";

const template = await readFile("dist/index.html", "utf8");
const manifest = JSON.parse(await readFile("dist/.vite/manifest.json", "utf8"));
const server = await createServer({ mode: "production", server: { middlewareMode: true, hmr: false }, appType: "custom" });
try {
  const { blogPostsData } = await server.ssrLoadModule("/src/data/blogData.ts");
  const { headElements } = await server.ssrLoadModule("/src/utils/pageHead.tsx");
  const { origin, hotelName, pageDetails, stayDescription, storiesDescription } = await server.ssrLoadModule("/src/utils/seo.ts");
  const posts = blogPostsData.map(post => {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(post.id)) throw Error("Invalid story slug: " + post.id);
    const asset = manifest[post.image.replace(/^\//, "")];
    if (post.image.startsWith("/src/") && !asset) throw Error("Missing built image: " + post.image);
    return { ...post, image: asset ? "/" + asset.file : post.image };
  });
  const link = (label, href) => h("a", { href }, label);
  const list = stories => h("ul", null, ...stories.map(post => h("li", { key: post.id }, link(post.title, "/blogs/" + post.id))));
  const pages = [];
  async function page(path, body, post) {
    const details = pageDetails(path, post);
    if (!details.missing) pages.push(details.url);
    const head = headElements(details).map(element => element.type === "script"
      ? html(h("script", { type: "application/ld+json", "data-rh": "true", dangerouslySetInnerHTML: { __html: element.props.children } }))
      : html(cloneElement(element, { "data-rh": "true" }))).join("\n");
    const file = join("dist", path === "/" ? "index.html" : path.slice(1) + ".html");
    await mkdir(dirname(file), { recursive: true });
    const content = html(h("main", { className: "container mx-auto px-4 py-12" }, body));
    await writeFile(file, template.replace("<!--page-head-->", () => head)
      .replace('<div id="root"></div>', () => '<div id="root">' + content + '</div>'));
  }
  await page("/", h("div", null, h("h1", null, hotelName + " in Bir, Himachal Pradesh"), h("p", null, stayDescription),
    h("address", null, "Bir Colony, Bir, Himachal Pradesh 176077 · ", link("+91 9888474447", "tel:+919888474447")),
    link("Check rooms and availability", "https://bookingengine.stayflexi.com/?hotel_id=23963"),
    h("h2", null, "Stories from Bir Billing"), list(posts.slice(0, 3)), link("All Bir Billing travel guides", "/blogs")));
  await page("/blogs", h("div", null, link(hotelName, "/"), h("h1", null, "Bir Billing travel stories"), h("p", null, storiesDescription), list(posts)));
  for (const post of posts) {
    await page("/blogs/" + post.id, h("article", null, link(hotelName, "/"), " / ", link("Stories", "/blogs"),
      h("h1", null, post.title), h("p", null, post.author + " · " + post.date), h("img", { src: post.image, alt: post.title }),
      ...post.content.fullContent.split(/\n\s*\n/).map((p, i) => h("p", { key: i }, p)),
      link("Check room availability at Chokling Art House", "https://bookingengine.stayflexi.com/?hotel_id=23963"),
      list(posts.filter(other => post.content.relatedPosts.includes(other.id)))), post);
  }
  await page("/404", h("div", null, h("h1", null, "Page not found"), link("Return to Chokling Art House", "/")));
  await writeFile("dist/sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + pages.map(url => "  <url><loc>" + url + "</loc></url>").join("\n") + "\n</urlset>\n");
  await writeFile("dist/robots.txt", "User-agent: *\nAllow: /\n\nSitemap: " + origin + "/sitemap.xml\n");
  await rm("dist/.vite/manifest.json");
  console.log("Generated searchable HTML for " + pages.length + " canonical pages.");
} finally {
  await server.close();
}
