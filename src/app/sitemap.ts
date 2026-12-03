import type { MetadataRoute } from "next";

const SITUS = "https://www.honixjlpt.com";

/* Cuma halaman yang bisa dibuka tanpa login (lihat publicPaths di proxy.ts).
   Halaman app lain gak dimasukin — mesin pencari bakal ke-redirect ke /login. */
export default function sitemap(): MetadataRoute.Sitemap {
  const halaman: [string, MetadataRoute.Sitemap[number]["changeFrequency"], number][] = [
    ["/", "weekly", 1],
    ["/premium", "monthly", 0.8],
    ["/login", "yearly", 0.5],
    ["/kontak", "yearly", 0.4],
    ["/privasi", "yearly", 0.3],
    ["/terms-and-conditions", "yearly", 0.3],
    ["/refund-policy", "yearly", 0.3],
  ];
  return halaman.map(([p, changeFrequency, priority]) => ({ url: `${SITUS}${p === "/" ? "" : p}`, changeFrequency, priority }));
}
