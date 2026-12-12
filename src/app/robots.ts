export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin", "/sponsor/claim"],
      },
    ],
    sitemap: "https://www.jonasinfocus.com/sitemap.xml",
  };
}
