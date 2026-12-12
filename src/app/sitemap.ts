import { getProjects } from "@/lib/projects";
import { getBlogs } from "@/lib/blog";
export default async function sitemap() {
  const [projects, posts] = await Promise.all([getProjects(), getBlogs()]);
  const baseUrl = "https://www.jonasinfocus.com";

  const routes = [
    "",
    "/projects",
    "/blog",
    "/work",
    ...projects.map((p) => "/projects/" + p.slug),
    ...posts.map((p) => "/blog/" + p.slug),
    "/sponsor",
    "/resume",
    "/testimonials",

    "/gears",
    "/setup",
    "/contact",
    "/side-quests",
    "/books",
    "/movies",
    "/designs",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}
