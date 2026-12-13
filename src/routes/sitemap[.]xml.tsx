import { createFileRoute } from "@tanstack/react-router";
import { brand } from "@/content/site";

const paths = ["/", "/features", "/announcements", "/downloads", "/about", "/help", "/contact", "/legal"];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        // Always the official address, so every listed URL matches its page's canonical link.
        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${brand.url}${p}</loc></url>`).join("\n")}
</urlset>`;
        return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
      },
    },
  },
});
