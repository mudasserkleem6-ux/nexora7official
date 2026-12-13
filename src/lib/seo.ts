import { brand } from "@/content/site";

/**
 * Per-page head tags. Canonical and og:url are added once, in the root route.
 * `image` is a site-relative path to a 1200x630 picture the page itself shows.
 */
export function seo(title: string, description: string, image?: { path: string; alt: string }) {
  const url = image ? `${brand.url}${image.path}` : undefined;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      ...(url && image
        ? [
            { property: "og:image", content: url },
            { property: "og:image:width", content: "1200" },
            { property: "og:image:height", content: "630" },
            { property: "og:image:alt", content: image.alt },
            { name: "twitter:image", content: url },
          ]
        : []),
    ],
  };
}
