import { Suspense } from "react";

import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ArrowLeft } from "lucide-react";
import rehypeSlug from "rehype-slug";

import { RelatedBlogs } from "@/components/blogs/RelatedBlogs";
import { Container } from "@/components/common/Container";
import { Heading } from "@/components/common/Heading";
import { Separator } from "@/components/ui/separator";
import { heroConfig } from "@/config/hero";
import { getBlogBySlug, getBlogs } from "@/lib/blog";
import { generateContentMetadata } from "@/lib/stats/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const blogs = await getBlogs();

  return blogs
    .filter((blog) => blog.isPublished)
    .map((blog) => ({
      slug: blog.slug,
    }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const result = await getBlogBySlug(slug);

  if (!result || !result.blog.isPublished) {
    return {
      title: "Blog Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const { blog } = result;

  return generateContentMetadata({
    title: blog.title,
    description: blog.desc,
    image: blog.image,
    path: `/blog/${slug}`,
    type: "article",
    publishedTime: blog.date,
    tags: blog.tags,
  });
}

async function BlogContent({ params }: Props) {
  const { slug } = await params;
  const result = await getBlogBySlug(slug);

  if (!result || !result.blog.isPublished) {
    notFound();
  }

  const { blog, content } = result;

  const allBlogs = await getBlogs();
  const publishedBlogs = allBlogs.filter((item) => item.isPublished);

  const formattedDate = new Date(`${blog.date}T00:00:00Z`).toLocaleDateString(
    "en-US",
    {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "UTC",
    },
  );

  return (
    <Container className="mt-5 px-4 md:px-6 lg:px-0">
      <div className="mx-auto max-w-2xl">
        <Link
          href="/blog"
          className="text-muted-foreground hover:text-foreground inline-flex items-center gap-2 text-sm transition-colors"
        >
          <ArrowLeft className="size-4" />
          All blogs
        </Link>

        <header className="mt-10">
          <time
            dateTime={blog.date}
            className="text-muted-foreground block text-sm"
          >
            {formattedDate}
          </time>

          <Heading
            as="h1"
            className="mt-3 text-3xl leading-tight font-semibold tracking-tight sm:text-4xl"
          >
            {blog.title}
          </Heading>

          <p className="text-muted-foreground mt-3 text-sm">{blog.readTime}</p>

          <div className="mt-6 flex items-center gap-3">
            <div className="relative size-9 shrink-0 overflow-hidden rounded-full ring-1 ring-neutral-200 dark:ring-neutral-800">
              <Image
                src="/assets/jonas-blog-avatar.jpg"
                alt={heroConfig.name}
                fill
                sizes="36px"
                priority
                className="object-cover object-[40%_42%]"
              />
            </div>
            <span className="text-foreground text-sm font-medium">
              {heroConfig.name}
            </span>
          </div>
        </header>

        <Separator className="my-8" />

        <article id="blog-content" className="project-content">
          <MDXRemote
            source={content}
            options={{
              mdxOptions: {
                rehypePlugins: [rehypeSlug],
              },
            }}
          />
        </article>

        <RelatedBlogs
          currentSlug={blog.slug}
          currentTags={blog.tags}
          blogs={publishedBlogs}
        />
      </div>
    </Container>
  );
}

export default function BlogPage({ params }: Props) {
  return (
    <Suspense fallback={null}>
      <BlogContent params={params} />
    </Suspense>
  );
}
