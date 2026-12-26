import { siteUrl } from "@/config/meta";
import { getBlogs } from "@/lib/blog";
import { getProjects } from "@/lib/projects";

export default async function sitemap() {
  const [projects, posts] = await Promise.all([getProjects(), getBlogs()]);

  const routes = [
    "",
    "/projects",
    "/blog",
    ...projects.map((p) => "/projects/" + p.slug),
    ...posts.map((p) => "/blog/" + p.slug),
    "/sponsor",
    "/resume",
    "/testimonials",
    "/contact",
    "/side-quests",
    "/designs",
  ];

  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}
