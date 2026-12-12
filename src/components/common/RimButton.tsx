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

interface RimBaseProps {
  withArrow?: boolean;
  accent?: string;
  scale?: number;
}

export interface RimButtonProps
  extends Omit<HTMLMotionProps<"button">, "children">, RimBaseProps {
  children?: ReactNode;
}

export type RimLinkProps = LinkProps &
  Omit<HTMLMotionProps<"a">, keyof LinkProps | "children"> &
  RimBaseProps & {
    children?: ReactNode;
  };

const SPRING = { type: "spring" as const, stiffness: 500, damping: 30 };
const ARROW_SPRING = { type: "spring" as const, stiffness: 450, damping: 25 };
const PRESS = 0.96;

const ARROW_VARIANTS: Variants = {
  rest: { x: 0 },
  hover: { x: 2.5 },
};

const ARROW_STILL: Variants = {
  rest: { x: 0 },
  hover: { x: 0 },
};

const RIM = [
  "inline-flex items-center justify-center gap-[0.5em] select-none",
  "min-h-[2.9em] rounded-[0.8em] border-[1.5px] border-transparent px-[1.15em]",
  "cursor-pointer text-[calc(0.875em*var(--rim-scale,1))] leading-none font-[550] tracking-[-0.01em] whitespace-nowrap text-white",
  "[&_svg]:h-[1em] [&_svg]:w-[1em] [&_svg]:flex-none",
  "[--rim-colour:#2f66e0]",
  "[--rim-border:linear-gradient(160deg_in_oklab,#fff_0%,#c4c6ce_28%,#f7f7f9_50%,#a8aab3_74%,#e3e4e8_100%)]",
  "dark:[--rim-border:linear-gradient(160deg_in_oklab,rgb(255_255_255/0.55)_0%,rgb(255_255_255/0.12)_30%,rgb(255_255_255/0.32)_52%,rgb(0_0_0/0.45)_76%,rgb(255_255_255/0.22)_100%)]",
  "[background:linear-gradient(in_oklab,color-mix(in_oklab,var(--rim-colour),#fff_16%),color-mix(in_oklab,var(--rim-colour),#000_20%))_padding-box,var(--rim-border)_border-box]",
  "dark:[background:linear-gradient(in_oklab,color-mix(in_oklab,var(--rim-colour),#fff_12%),color-mix(in_oklab,var(--rim-colour),#000_28%))_padding-box,var(--rim-border)_border-box]",
  "[box-shadow:inset_0_1px_0_rgb(255_255_255/0.4),inset_0_-1px_0_rgb(0_0_0/0.14),0_1px_2px_rgb(0_0_0/0.08),0_0.45em_1.1em_-0.55em_color-mix(in_srgb,var(--rim-colour)_38%,transparent)]",
  "dark:[box-shadow:inset_0_1px_0_rgb(255_255_255/0.28),inset_0_-1px_0_rgb(0_0_0/0.35),0_2px_4px_rgb(0_0_0/0.35),0_0.65em_1.4em_-0.65em_color-mix(in_srgb,var(--rim-colour)_65%,#000)]",
  "transition-[filter] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none",
  "hover:not-disabled:brightness-[1.06]",
  "focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--rim-colour)]",
  "disabled:cursor-default disabled:opacity-55",
].join(" ");

const useRim = ({
  accent,
  scale,
  className,
  style,
  disabled = false,
}: {
  accent?: string;
  scale?: number;
  className?: string;
  style?: MotionStyle;
  disabled?: boolean;
}) => {
  const still = !!useReducedMotion();

  const cssVars: CSSProperties | undefined =
    accent || scale !== undefined
      ? ({
          ...(accent ? { "--rim-colour": accent } : undefined),
          ...(scale !== undefined ? { "--rim-scale": scale } : undefined),
        } as CSSProperties)
      : undefined;

  return {
    still,
    props: {
      initial: "rest",
      whileHover: disabled ? undefined : "hover",
      whileTap: disabled || still ? undefined : { scale: PRESS },
      transition: SPRING,
      className: cn(RIM, className),
      style: { ...cssVars, ...style } as MotionStyle,
    },
  };
};

const MotionArrow = ({ still }: { still: boolean }) => (
  <motion.svg
    variants={still ? ARROW_STILL : ARROW_VARIANTS}
    transition={ARROW_SPRING}
    className="h-[1em] w-[1em] flex-none"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M4 12H20M14 18L20 12L14 6"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </motion.svg>
);

const MotionLink = motion.create(Link);

export const RimButton = ({
  withArrow = false,
  accent,
  scale,
  disabled = false,
  type = "button",
  className,
  style,
  children,
  ...props
}: RimButtonProps) => {
  const { still, props: rim } = useRim({
    accent,
    scale,
    className,
    style: style as MotionStyle | undefined,
    disabled,
  });

  return (
    <motion.button type={type} disabled={disabled} {...rim} {...props}>
      {children}
      {withArrow && <MotionArrow still={still} />}
    </motion.button>
  );
};

export const RimLink = ({
  withArrow = true,
  accent,
  scale,
  className,
  style,
  children,
  ...props
}: RimLinkProps) => {
  const { still, props: rim } = useRim({
    accent,
    scale,
    className,
    style: style as MotionStyle | undefined,
  });

  return (
    <MotionLink {...rim} {...props}>
      {children}
      {withArrow && <MotionArrow still={still} />}
    </MotionLink>
  );
};

RimButton.displayName = "RimButton";
RimLink.displayName = "RimLink";

export default RimButton;
