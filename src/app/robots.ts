import { siteUrl } from "@/config/meta";

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/sponsor/claim"],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
