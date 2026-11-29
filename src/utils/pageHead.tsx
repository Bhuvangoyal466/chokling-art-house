import { hotelName, pageDetails } from "./seo";

// The production HTML and client-side navigation use the same head elements.
export function headElements(page: ReturnType<typeof pageDetails>) {
  const { title, description, url, image, missing, article, schema } = page;
  return [
    <title key="title">{title}</title>,
    <meta key="description" name="description" content={description} />,
    <meta key="robots" name="robots" content={missing ? "noindex, follow" : "index, follow, max-image-preview:large"} />,
    ...(!missing ? [<link key="canonical" rel="canonical" href={url} />] : []),
    ...Object.entries({ "og:type": article ? "article" : "website", "og:title": title, "og:description": description,
      "og:image": image, "og:site_name": hotelName, ...(!missing ? { "og:url": url } : {}) })
      .map(([property, content]) => <meta key={property} property={property} content={content} />),
    ...Object.entries({ "twitter:card": "summary_large_image", "twitter:title": title, "twitter:description": description, "twitter:image": image })
      .map(([name, content]) => <meta key={name} name={name} content={content} />),
    ...(!missing ? [<script key="schema" type="application/ld+json">{JSON.stringify(schema).replace(/</g, "\\u003c")}</script>] : []),
  ];
}
