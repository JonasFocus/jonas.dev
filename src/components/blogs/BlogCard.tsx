"use client";

import Image from "next/image";
import Link from "next/link";

import { ArrowRight } from "lucide-react";

import { heroConfig } from "@/config/hero";
import type { Blog } from "@/types/blog";

import { Heading } from "../common/Heading";

type BlogCardProps = {
  blog: Blog;
  dimmed?: boolean;
  isBlog: boolean;
  onHoverStart?: (e?: React.MouseEvent) => void;
  onHoverEnd?: () => void;
};

const BlogCard = ({
  blog,
  dimmed,
  onHoverStart,
  onHoverEnd,
}: BlogCardProps) => {
  const { slug, title, date, readTime } = blog;

  const formattedDate = new Date(`${date}T00:00:00Z`).toLocaleDateString(
    "en-US",
    {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "UTC",
    },
  );

  return (
    <Link
      href={`/blog/${slug}`}
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      onFocus={() => onHoverStart?.()}
      onBlur={onHoverEnd}
      className={`group flex flex-col gap-3 py-4 transition-all duration-300 sm:flex-row sm:items-center sm:justify-between sm:gap-8 ${
        dimmed ? "opacity-40 blur-[2px]" : "blur-0 opacity-100"
      }`}
    >
      <div className="flex min-w-0 flex-col gap-1.5">
        <time
          dateTime={date}
          className="text-xs text-neutral-500 sm:text-sm"
        >
          {formattedDate}
        </time>

        <Heading
          as="h3"
          className="mt-0 text-lg transition-colors group-hover:text-neutral-500"
        >
          {title}
        </Heading>

        <div className="mt-1 flex items-center gap-3 text-xs text-neutral-500 sm:text-sm">
          <span>{readTime}</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-2">
            <span className="relative size-5 shrink-0 overflow-hidden rounded-full ring-1 ring-neutral-200 dark:ring-neutral-800">
              <Image
                src="/assets/jonas-blog-avatar.jpg"
                alt=""
                fill
                sizes="20px"
                className="object-cover object-[40%_42%]"
              />
            </span>
            <span className="text-foreground/80 font-medium">
              {heroConfig.name}
            </span>
          </span>
        </div>
      </div>

      <div className="group-hover:text-foreground flex shrink-0 items-center gap-1 text-xs text-neutral-500 transition-colors sm:text-sm">
        <span className="whitespace-nowrap">Read</span>
        <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-1 sm:size-4" />
      </div>
    </Link>
  );
};

export { BlogCard };
