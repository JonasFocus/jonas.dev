"use client";

import { useEffect, useState } from "react";

import { motion } from "motion/react";

import { hostGrotesk } from "@/config/font";
import { heroConfig } from "@/config/hero";

import { Reveal } from "../common/Reveal";
import { RimLink } from "../common/RimButton";
import SponsorRimLink from "../common/SponsorRimLink";
import LiquidHoverPreview from "./LiquidHoverPreview";
import { SocialLiquidPreview, SocialTrigger } from "./SocialLiquidPreview";

export const HeroInfo = () => {
  const { name, socialLinks, professions } = heroConfig;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !professions.length
    )
      return;

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % professions.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [professions.length]);

  return (
    <div className="mt-5 md:mt-20">
      <Reveal delay={0.3}>
        <div className="flex items-center justify-center gap-3 md:justify-start">
          <h1
            className={`${hostGrotesk.className} text-3xl font-bold tracking-tight`}
          >
            {name}
          </h1>
        </div>
      </Reveal>

      <Reveal delay={0.4}>
        <p className="my-2 text-center text-sm text-neutral-500 md:text-left md:text-xl">
          I&apos;m a
          <span className="text-foreground relative mx-2 border border-blue-600 px-1 py-0.5">
            {" "}
            <span className="absolute -top-0.5 -left-0.5 size-1 bg-blue-500" />
            <span className="absolute -top-0.5 -right-0.5 size-1 bg-blue-500" />
            <span className="absolute -bottom-0.5 -left-0.5 size-1 bg-blue-500" />
            <span className="absolute -right-0.5 -bottom-0.5 size-1 bg-blue-500" />
            Full Stack Developer
          </span>
          &{" "}
          <span className="relative mt-3 inline-grid h-[1.5em] min-w-[14ch] text-left align-bottom font-medium text-neutral-900 md:mt-0 md:h-auto dark:text-neutral-100">
            {professions.map((profession, i) => (
              <motion.span
                key={profession}
                initial={false}
                animate={{
                  opacity: index === i ? 1 : 0,
                  filter: index === i ? "blur(0px)" : "blur(4px)",
                  y: index === i ? 0 : 5,
                }}
                transition={{ duration: 0.3 }}
                aria-hidden={i !== index}
                className={`col-start-1 row-start-1 whitespace-nowrap ${
                  index === i ? "relative" : "pointer-events-none absolute"
                }`}
              >
                {profession}
              </motion.span>
            ))}
          </span>
        </p>
      </Reveal>

      <Reveal delay={0.4}>
        <LiquidHoverPreview />
      </Reveal>

      <Reveal delay={0.45}>
        <div className="my-4 flex items-center gap-5">
          <RimLink href="https://krevo.io/#contact">Get in touch</RimLink>
          <SponsorRimLink href={"/sponsor"} target="_blank">
            Sponsor
          </SponsorRimLink>
        </div>
      </Reveal>

      <Reveal delay={0.5}>
        <SocialLiquidPreview placement="top" className="mx-auto my-3 md:mx-0">
          <div className="flex flex-wrap items-center justify-center gap-1.5 md:justify-start">
            {socialLinks.map((item) => {
              const Icon = item.icon;
              const slug = item.name.toLowerCase();

              return (
                <SocialTrigger
                  key={item.id}
                  href={item.value}
                  icon={<Icon className="size-7" />}
                  card={{
                    id: String(item.id),
                    label: item.name,
                    src:
                      slug === "github"
                        ? "/assets/jonas.jpeg"
                        : "/projects/krevo.png",
                  }}
                />
              );
            })}
          </div>
        </SocialLiquidPreview>
      </Reveal>
    </div>
  );
};
