"use client";

import type { CSSProperties, ReactNode } from "react";

import Link, { type LinkProps } from "next/link";

import {
  type HTMLMotionProps,
  motion,
  type MotionStyle,
  useReducedMotion,
  type Variants,
} from "motion/react";

import { cn } from "@/lib/utils";

export type SponsorRimLinkProps = LinkProps &
  Omit<HTMLMotionProps<"a">, keyof LinkProps | "children"> & {
    scale?: number;
    heartColor?: string;
    children?: ReactNode;
  };

const SPRING = { type: "spring" as const, stiffness: 500, damping: 30 };
const HEART_SPRING = { type: "spring" as const, stiffness: 450, damping: 20 };
const PRESS = 0.96;

const HEART_VARIANTS: Variants = {
  rest: { scale: 1 },
  hover: { scale: 1.18 },
};

const HEART_STILL: Variants = {
  rest: { scale: 1 },
  hover: { scale: 1 },
};

const SPONSOR_RIM = [
  "inline-flex items-center justify-center gap-[0.5em] select-none",
  "min-h-[2.9em] rounded-[0.8em] border-[1.5px] border-transparent px-[1.15em]",
  "cursor-pointer text-[calc(0.875em*var(--rim-scale,1))] leading-none font-[550] tracking-[-0.01em] whitespace-nowrap",
  "text-neutral-900 dark:text-neutral-100",
  "[&_svg]:h-[1.05em] [&_svg]:w-[1.05em] [&_svg]:flex-none",
  "[--heart-colour:#ec4899]",
  "[--rim-border:linear-gradient(160deg_in_oklab,#e5e7eb_0%,#9ca3af_28%,#f3f4f6_50%,#6b7280_74%,#d1d5db_100%)]",
  "dark:[--rim-border:linear-gradient(160deg_in_oklab,rgb(255_255_255/0.35)_0%,rgb(255_255_255/0.08)_30%,rgb(255_255_255/0.2)_52%,rgb(0_0_0/0.6)_76%,rgb(255_255_255/0.15)_100%)]",
  "[background:linear-gradient(in_oklab,#ffffff,#f3f4f6)_padding-box,var(--rim-border)_border-box]",
  "dark:[background:linear-gradient(in_oklab,#27272a,#18181b)_padding-box,var(--rim-border)_border-box]",
  "[box-shadow:inset_0_1px_0_rgb(255_255_255/0.9),inset_0_-1px_0_rgb(0_0_0/0.06),0_1px_2px_rgb(0_0_0/0.06),0_0.45em_1.1em_-0.55em_rgb(0_0_0/0.14)]",
  "dark:[box-shadow:inset_0_1px_0_rgb(255_255_255/0.14),inset_0_-1px_0_rgb(0_0_0/0.45),0_2px_4px_rgb(0_0_0/0.4),0_0.65em_1.4em_-0.65em_color-mix(in_srgb,var(--heart-colour)_28%,#000)]",
  "transition-[filter] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none",
  "hover:not-disabled:brightness-[0.98] dark:hover:not-disabled:brightness-[1.12]",
  "focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--heart-colour)]",
].join(" ");

const MotionLink = motion.create(Link);

export const SponsorRimLink = ({
  scale,
  heartColor,
  className,
  style,
  children = "Sponsor",
  ...props
}: SponsorRimLinkProps) => {
  const still = !!useReducedMotion();

  const cssVars: CSSProperties | undefined =
    heartColor || scale !== undefined
      ? ({
          ...(heartColor ? { "--heart-colour": heartColor } : undefined),
          ...(scale !== undefined ? { "--rim-scale": scale } : undefined),
        } as CSSProperties)
      : undefined;

  return (
    <MotionLink
      initial="rest"
      whileHover="hover"
      whileTap={still ? undefined : { scale: PRESS }}
      transition={SPRING}
      className={cn(SPONSOR_RIM, className)}
      style={{ ...cssVars, ...style } as MotionStyle}
      {...props}
    >
      <motion.svg
        variants={still ? HEART_STILL : HEART_VARIANTS}
        transition={HEART_SPRING}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="text-[color:var(--heart-colour)]"
      >
        <path
          d="M19.5 12.572l-7.5 7.428l-7.5 -7.428a5 5 0 1 1 7.5 -6.566a5 5 0 1 1 7.5 6.572"
          fill="currentColor"
          fillOpacity="0.2"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </motion.svg>
      <span>{children}</span>
    </MotionLink>
  );
};

SponsorRimLink.displayName = "SponsorRimLink";

export default SponsorRimLink;
