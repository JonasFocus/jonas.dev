"use client";

import { useEffect, useRef, useState } from "react";

import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

import styles from "./Elowen.module.css";

// Hold the quiet poses longer, with a quick blink between them.
const routine = [
  ["sit", 4700],
  ["blink", 180],
  ["sit", 3100],
  ["smile", 750],
  ["loaf", 3500],
  ["drink", 4200],
  ["loaf", 2600],
  ["sleep", 8900],
  ["loaf", 1800],
  ["roll", 3400],
  ["loaf", 1400],
] as const;

type Pose = (typeof routine)[number][0];

export function Elowen({ placement }: { placement: "side" | "profile" }) {
  const button = useRef<HTMLButtonElement>(null);
  const [idlePose, setPose] = useState<Pose>("sit");
  const [pets, setPets] = useState(0);

  const reduced = usePrefersReducedMotion();
  const pose = reduced ? "sit" : pets ? "smile" : idlePose;

  useEffect(() => {
    if (!pets) return;
    const timer = window.setTimeout(() => setPets(0), 1600);
    return () => window.clearTimeout(timer);
  }, [pets]);

  useEffect(() => {
    const element = button.current;
    if (!element || reduced || pets) return;
    let visible = false;
    let timer: number;
    let index = 0;

    function next() {
      const [frame, duration] = routine[index];
      setPose(frame);
      index = (index + 1) % routine.length;
      timer = window.setTimeout(next, duration);
    }

    function sync() {
      window.clearTimeout(timer);
      if (visible && !document.hidden) next();
    }

    // The profile perch scrolls away on small screens. Only animate a visible cat.
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(element);
    document.addEventListener("visibilitychange", sync);
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [pets, reduced]);

  return (
    <button
      type="button"
      ref={button}
      className={`${styles.perch} ${styles[placement]}`}
      data-pose={pose}
      data-cursor="native"
      aria-label="Pet Elowen, Jonas’s ragdoll cat"
      onClick={() => setPets((count) => count + 1)}
    >
      <span aria-hidden="true" className={styles.sprite} />
      {pose === "sleep" && (
        <span aria-hidden="true" className={styles.nap}>
          z
        </span>
      )}
      {pose === "drink" && (
        <svg
          className={styles.water}
          aria-hidden="true"
          viewBox="0 0 64 64"
          shapeRendering="crispEdges"
        >
          <path className={styles.tongue} fill="#ff97a1" d="M12 46h2v2h-2z" />
          <path
            className={styles.ripple}
            fill="#b5ffff"
            d="M6 47h3v1H6zM17 47h3v1h-3zM9 48h8v1H9z"
          />
          <path
            className={styles.ripple}
            fill="#f9ffff"
            d="M5 46h2v1H5zM18 46h1v1h-1z"
          />
        </svg>
      )}
      <span aria-hidden="true" className={styles.name}>
        Elowen
      </span>
      {pets > 0 && (
        <svg
          key={pets}
          className={styles.heart}
          aria-hidden="true"
          viewBox="0 0 11 10"
          shapeRendering="crispEdges"
        >
          <path
            fill="#852f52"
            d="M1 1h1V0h3v1h1V0h3v1h1v1h1v4h-1v1H9v1H8v1H7v1H4V9H3V8H2V7H1V6H0V2h1z"
          />
          <path
            fill="#ff7396"
            d="M1 2h1V1h2v1h1v1h1V2h1V1h2v1h1v3H9v1H8v1H7v1H6v1H5V8H4V7H3V6H2V5H1z"
          />
          <path fill="#fff2de" d="M2 2h2v1H3v1H2z" />
        </svg>
      )}
    </button>
  );
}
