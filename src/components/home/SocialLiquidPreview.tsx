"use client";

import {
  createContext,
  type FocusEvent,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
  type SyntheticEvent,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";

import Image from "next/image";

import { AnimatePresence, motion } from "motion/react";

import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

type Placement = "top" | "bottom" | "auto";

export interface SocialCard {
  id: string;
  label: string;
  src: string;
  lightSrc?: string;
  darkSrc?: string;
  rotate?: number;
}

export interface SocialLiquidPreviewProps {
  placement?: Placement;
  children: ReactNode;
  className?: string;
}

export interface SocialTriggerProps {
  card: SocialCard;
  icon: ReactNode;
  href?: string;
  className?: string;
}

interface Anchor {
  x: number;
  y: number;
  w: number;
  h: number;
  containerW: number;
}

interface PreviewContextValue {
  activeId: string | null;
  open: (card: SocialCard, el: HTMLElement) => void;
  scheduleClose: () => void;
}

const CARD_W = 240;
const CARD_H = 148;
const GAP = 14;
const SEED = 26;
const STRETCH = 22;
const CLOSE_DELAY = 100;
const FLIP_MARGIN = 8;

const SPRING = {
  type: "spring" as const,
  stiffness: 320,
  damping: 25,
  mass: 0.85,
};

const SURFACE = "bg-neutral-200 dark:bg-neutral-800";
const LIFT =
  "shadow-[0_12px_32px_-8px_rgba(0,0,0,0.22)] dark:shadow-[0_14px_36px_-6px_rgba(0,0,0,0.65)]";

const EMPTY_ANCHOR: Anchor = { x: 0, y: 0, w: 0, h: 0, containerW: 0 };

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

const PreviewContext = createContext<PreviewContextValue | null>(null);

const GooeyFilter = ({ id }: { id: string }) => (
  <svg
    aria-hidden="true"
    focusable="false"
    className="pointer-events-none absolute size-0"
  >
    <defs>
      <filter id={id} x="-25%" y="-150%" width="150%" height="400%">
        <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur" />
        <feColorMatrix
          in="blur"
          type="matrix"
          values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -10"
          result="goo"
        />
        <feComposite in="SourceGraphic" in2="goo" operator="atop" />
      </filter>
    </defs>
  </svg>
);

export const SocialTrigger = ({
  card,
  icon,
  href,
  className,
}: SocialTriggerProps) => {
  const ctx = useContext(PreviewContext);
  if (!ctx) {
    throw new Error(
      "SocialTrigger must be rendered inside <SocialLiquidPreview>",
    );
  }

  const active = ctx.activeId === card.id;
  const show = (e: SyntheticEvent<HTMLElement>) =>
    ctx.open(card, e.currentTarget);

  const shared = {
    "data-social-preview-trigger": "",
    "aria-label": card.label,
    onPointerEnter: (e: PointerEvent<HTMLElement>) => {
      if (e.pointerType === "mouse") show(e);
    },
    onPointerLeave: (e: PointerEvent<HTMLElement>) => {
      if (e.pointerType === "mouse") ctx.scheduleClose();
    },
    onFocus: (e: FocusEvent<HTMLElement>) => {
      if (e.currentTarget.matches(":focus-visible")) show(e);
    },
    onBlur: ctx.scheduleClose,
    onClick: (e: MouseEvent<HTMLElement>) => {
      if (active) return;
      if (href) e.preventDefault();
      show(e);
    },
    className: cn(
      "group relative inline-flex cursor-pointer items-center justify-center rounded-lg p-1.5 transition-colors duration-150 outline-none select-none motion-reduce:transition-none",
      "text-[#909092] hover:bg-neutral-200/80 hover:text-neutral-950",
      "dark:hover:bg-neutral-800/80 dark:hover:text-white",
      active &&
        "bg-neutral-200 text-neutral-950 dark:bg-neutral-800 dark:text-white",
      className,
    ),
  };

  const content = (
    <span
      aria-hidden="true"
      className="flex size-7 shrink-0 items-center justify-center"
    >
      {icon}
    </span>
  );

  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" {...shared}>
      {content}
    </a>
  ) : (
    <button type="button" {...shared}>
      {content}
    </button>
  );
};

const SocialLiquidPreview = ({
  placement = "top",
  children,
  className,
}: SocialLiquidPreviewProps) => {
  const still = usePrefersReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const filterId = `social-goo-${useId().replace(/:/g, "")}`;

  const [active, setActive] = useState<SocialCard | null>(null);
  const [anchor, setAnchor] = useState<Anchor>(EMPTY_ANCHOR);

  const cancelClose = useCallback(() => clearTimeout(timer.current), []);

  const close = useCallback(() => {
    cancelClose();
    setActive(null);
  }, [cancelClose]);

  const scheduleClose = useCallback(() => {
    cancelClose();
    timer.current = setTimeout(() => setActive(null), CLOSE_DELAY);
  }, [cancelClose]);

  const open = useCallback(
    (card: SocialCard, el: HTMLElement) => {
      cancelClose();
      const container = box.current;
      if (!container) return;

      const c = container.getBoundingClientRect();
      const w = el.getBoundingClientRect();
      setAnchor({
        x: w.left - c.left,
        y: w.top - c.top,
        w: w.width,
        h: w.height,
        containerW: c.width,
      });
      setActive(card);
    },
    [cancelClose],
  );

  useEffect(() => cancelClose, [cancelClose]);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    const onDown = (e: Event) => {
      const target = e.target as Element | null;
      if (!target?.closest("[data-social-preview-trigger]")) close();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", close);
    document.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", close);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [active, close]);

  const ctx = useMemo<PreviewContextValue>(
    () => ({ activeId: active?.id ?? null, open, scheduleClose }),
    [active, open, scheduleClose],
  );

  const centerX = anchor.x + anchor.w / 2;
  const centerY = anchor.y + anchor.h / 2;
  const originX = centerX - CARD_W / 2;
  const originY = centerY - CARD_H / 2;

  const cardX = clamp(originX, 0, Math.max(0, anchor.containerW - CARD_W));
  const below =
    placement === "bottom" ||
    (placement === "auto" && anchor.y < CARD_H + GAP + FLIP_MARGIN);
  const cardY = below ? anchor.y + anchor.h + GAP : anchor.y - CARD_H - GAP;

  const seedX = centerX - SEED / 2;
  const seedY = centerY - SEED / 2;

  const pose = (card: SocialCard, ghost: boolean) => ({
    initial: {
      opacity: ghost ? 1 : 0,
      x: originX,
      y: originY,
      scale: 0.16,
      rotate: 0,
    },
    animate: {
      opacity: 1,
      x: cardX,
      y: cardY,
      scale: 1,
      rotate: card.rotate ?? 0,
    },
    exit: {
      opacity: 0,
      x: originX,
      y: originY,
      scale: 0.16,
      rotate: 0,
      transition: still
        ? { duration: 0 }
        : { duration: ghost ? 0.22 : 0.15, ease: "easeInOut" as const },
    },
    transition: still ? { duration: 0 } : SPRING,
    style: { width: CARD_W, height: CARD_H },
  });

  const themed = !!(active?.lightSrc && active.darkSrc);

  return (
    <PreviewContext.Provider value={ctx}>
      <div ref={box} className={cn("relative w-fit", className)}>
        <GooeyFilter id={filterId} />

        {!still && (
          <div
            aria-hidden="true"
            style={{ filter: `url(#${filterId})` }}
            className="pointer-events-none absolute inset-0 z-10 overflow-visible"
          >
            <AnimatePresence>
              {active && (
                <div key={active.id}>
                  <motion.div
                    initial={{ opacity: 1 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, transition: { duration: 0.15 } }}
                    style={{
                      left: anchor.x,
                      top: anchor.y,
                      width: anchor.w,
                      height: anchor.h,
                    }}
                    className={cn("absolute rounded-lg", SURFACE)}
                  />

                  <motion.div
                    initial={{
                      opacity: 1,
                      x: seedX,
                      y: seedY,
                      scaleX: 1,
                      scaleY: 1,
                    }}
                    animate={{
                      opacity: [1, 1, 0],
                      x: seedX,
                      y: below ? seedY + STRETCH : seedY - STRETCH,
                      scaleX: 0.65,
                      scaleY: 1.9,
                    }}
                    exit={{ opacity: 0, scaleX: 0.4, scaleY: 0.4 }}
                    transition={{
                      duration: 0.42,
                      times: [0, 0.55, 1],
                      ease: "easeOut",
                    }}
                    style={{ width: SEED, height: SEED }}
                    className={cn(
                      "absolute top-0 left-0 rounded-full",
                      SURFACE,
                    )}
                  />

                  <motion.div
                    {...pose(active, true)}
                    className={cn("absolute top-0 left-0 rounded-xl", SURFACE)}
                  />
                </div>
              )}
            </AnimatePresence>
          </div>
        )}

        <AnimatePresence>
          {active && (
            <motion.div
              key={`sharp-${active.id}`}
              aria-hidden="true"
              {...pose(active, false)}
              className={cn(
                "pointer-events-none absolute top-0 left-0 z-40 rounded-xl p-1.5",
                LIFT,
                still && cn("ring-1 ring-black/5 dark:ring-white/15", SURFACE),
              )}
            >
              <div className="relative size-full overflow-hidden rounded-lg bg-neutral-100 dark:bg-neutral-800">
                {themed ? (
                  <>
                    <Image
                      src={active.lightSrc!}
                      alt=""
                      fill
                      sizes={`${CARD_W}px`}
                      className="object-cover object-top dark:hidden"
                    />
                    <Image
                      src={active.darkSrc!}
                      alt=""
                      fill
                      sizes={`${CARD_W}px`}
                      className="hidden object-cover object-top dark:block"
                    />
                  </>
                ) : (
                  <Image
                    src={active.src}
                    alt=""
                    fill
                    sizes={`${CARD_W}px`}
                    className="object-cover object-top"
                  />
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="relative z-20">{children}</div>
      </div>
    </PreviewContext.Provider>
  );
};

export { SocialLiquidPreview };
