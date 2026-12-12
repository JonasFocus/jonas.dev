"use client";

import { useEffect, useState } from "react";

import { AnimatePresence, motion } from "motion/react";

const DEFAULT_WORDS = [
  "Hello",
  "Bonjour",
  "नमस्ते",
  "Olá",
  "Hola",
  "Ciao",
  "こんにちは",
  "Guten Tag",
  "مرحبا",
  "Привет",
  "สวัสดี",
  "Xin chào",
];

const WORD_INTERVAL_MS = 200;
const FIRST_WORD_DELAY_MS = 350; // Slightly longer initial pause so "Hello" is clearly readable
const EXIT_DELAY_MS = 350;
const EXIT_DURATION_S = 0.85;
const TEXT_ANIM_DURATION_S = 0.22;
const CURVE_INTENSITY = 220;
const CURTAIN_EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];
const TEXT_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export interface WordsPreloaderProps {
  words?: string[];
  onComplete?: () => void;
}

export const Preloader = ({
  words = DEFAULT_WORDS,
  onComplete,
}: WordsPreloaderProps) => {
  const [index, setIndex] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const [viewport, setViewport] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const handleResize = () => {
      setViewport({ width: window.innerWidth, height: window.innerHeight });
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (isExiting) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isExiting]);

  // Wait until viewport is measured (client painted) before starting the word timer
  useEffect(() => {
    if (isExiting || words.length === 0 || viewport.width === 0) return;

    const isLastWord = index >= words.length - 1;
    const delay = isLastWord
      ? EXIT_DELAY_MS
      : index === 0
        ? FIRST_WORD_DELAY_MS
        : WORD_INTERVAL_MS;

    const timer = setTimeout(() => {
      if (isLastWord) {
        setIsExiting(true);
      } else {
        setIndex((prev) => prev + 1);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [index, isExiting, words.length, viewport.width]);

  const { width, height } = viewport;

  const flatPath = `M0 0 L${width} 0 L${width} ${height} Q${width / 2} ${height} 0 ${height} L0 0`;
  const curvedPath = `M0 0 L${width} 0 L${width} ${height - CURVE_INTENSITY} Q${width / 2} ${height + CURVE_INTENSITY} 0 ${height - CURVE_INTENSITY} L0 0`;

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {!isExiting && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Loading"
          initial={{ y: 0 }}
          exit={{
            y: "-100%",
            transition: { duration: EXIT_DURATION_S, ease: CURTAIN_EASE },
          }}
          // Solid bg-neutral-200 on SSR (width === 0) prevents the page underneath from flashing!
          className={`fixed inset-0 z-[9999] flex items-center justify-center select-none ${
            width === 0 ? "bg-neutral-200" : "bg-transparent"
          }`}
        >
          {/* Overlap both greetings in one cell so each stays centered during the transition. */}
          <div className="relative z-10 grid h-16 w-full place-items-center overflow-hidden">
            <AnimatePresence initial={false}>
              <motion.p
                key={words[index]}
                initial={{ y: 24, opacity: 0, filter: "blur(4px)" }}
                animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                exit={{ y: -24, opacity: 0, filter: "blur(4px)" }}
                transition={{
                  duration: TEXT_ANIM_DURATION_S,
                  ease: TEXT_EASE,
                }}
                className="col-start-1 row-start-1 flex items-center gap-4 text-4xl font-medium tracking-tight whitespace-nowrap text-blue-600 sm:text-5xl"
              >
                <span
                  aria-hidden="true"
                  className="size-3 shrink-0 rounded-full bg-current"
                />
                <span>{words[index]}</span>
              </motion.p>
            </AnimatePresence>
          </div>

          {width > 0 && (
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-[calc(100%+300px)] w-full fill-neutral-200"
            >
              <motion.path
                initial={{ d: flatPath }}
                animate={{ d: flatPath }}
                exit={{
                  d: [flatPath, curvedPath, flatPath],
                  transition: {
                    duration: EXIT_DURATION_S,
                    times: [0, 0.5, 1],
                    ease: CURTAIN_EASE,
                  },
                }}
              />
            </svg>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
