import type { MetadataRoute } from "next";

/* Buat mesin pencari: landing & halaman publik boleh di-index, isi app
   (perlu login), API, admin, & halaman dev jangan. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/admin", "/dev/", "/auth/"] },
    sitemap: "https://www.honixjlpt.com/sitemap.xml",
    host: "https://www.honixjlpt.com",
  };
}
