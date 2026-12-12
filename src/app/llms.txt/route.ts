import { experience } from "@/config/experience";
import { heroConfig } from "@/config/hero";
import { pageMetaData, siteConfig } from "@/config/meta";
import { getBlogs } from "@/lib/blog";
import { getProjects } from "@/lib/projects";

export async function GET() {
  const [projects, blogs] = await Promise.all([getProjects(), getBlogs()]);
  const baseUrl = siteConfig.url;

  const profileLines = heroConfig.socialLinks.map((item) => {
    const label = item.name === "X-1" ? "X" : item.name;
    if (item.value.startsWith("mailto:")) {
      return `- Email: ${item.value.replace(/^mailto:/, "")}`;
    }
    return `- ${label}: ${item.value}`;
  });

  const projectLines = projects.map((project) => {
    const links = [`${baseUrl}/projects/${project.slug}`];
    if (project.live) links.push(`Live: ${project.live}`);
    if (project.githubLink) links.push(`GitHub: ${project.githubLink}`);
    return `- [${project.shortTitle}](${links[0]}): ${project.description}${links.length > 1 ? ` (${links.slice(1).join(", ")})` : ""}`;
  });

  const experienceLines = experience.map(
    (item) =>
      `- ${item.post} at ${item.company} (${item.duration}, ${item.place}): ${item.description}`,
  );

  const blogLines = blogs.map(
    (blog) => `- [${blog.title}](${baseUrl}/blog/${blog.slug}): ${blog.desc}`,
  );

  const body = `# ${heroConfig.name}

> ${pageMetaData["/"].description}

## About

- Name: ${heroConfig.name}
- Role: Full Stack Developer, ${heroConfig.professions.join(", ")}
- Website: ${baseUrl}
- Summary: ${heroConfig.description}

## Projects

${projectLines.join("\n")}

- [All Projects](${baseUrl}/projects)

## Experience

${experienceLines.join("\n")}

- [Work Experience](${baseUrl}/work)

## Blog

${blogLines.join("\n")}

- [All Blog Posts](${baseUrl}/blog)
- [RSS Feed](${baseUrl}/blog/feed.xml)

## Pages

- [Home](${baseUrl})
- [Resume](${baseUrl}/resume)
- [Contact](${baseUrl}/contact)
- [Sponsor](${baseUrl}/sponsor)
- [Testimonials](${baseUrl}/testimonials)
- [Gears](${baseUrl}/gears)
- [Setup](${baseUrl}/setup)
- [Books](${baseUrl}/books)
- [Movies](${baseUrl}/movies)
- [Designs](${baseUrl}/designs)
- [Side Quests](${baseUrl}/side-quests)

## How to Reach Me

- [Contact Form](${baseUrl}/contact)
${profileLines.join("\n")}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
