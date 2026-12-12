import { Suspense } from "react";

import { Container } from "@/components/common/Container";
import { Reveal } from "@/components/common/Reveal";
import { Blog } from "@/components/home/Blog";
import { Experience } from "@/components/home/Experience";
import { Github } from "@/components/home/Github";
import { Hero } from "@/components/home/Hero";
import InsightsCard from "@/components/home/InsightCard";
import { Personal } from "@/components/home/Personal";
import { Projects } from "@/components/home/Projects";
import { Setup } from "@/components/home/Setup";
import { SkillsCarousel } from "@/components/home/SkillsCarousel";
import { Spotify } from "@/components/home/Spotify";
import { Tools } from "@/components/home/Tools";
import { SponsorsCard } from "@/components/sponsors/SponsorsCard";
import { Testimonial } from "@/components/testimonials/Testimonial";
import { heroConfig } from "@/config/hero";
import { pageMetaData, siteConfig } from "@/config/meta";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: heroConfig.name,
  jobTitle: "Full-Stack Developer",
  homeLocation: { "@type": "City", name: "Austin, TX" },
  url: siteConfig.url,
  description: pageMetaData["/"].description,
  sameAs: heroConfig.socialLinks
    .filter((item) => item.value.startsWith("https://"))
    .map((item) => item.value),
};

const Page = async () => {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Container className="mt-5 px-4 md:px-6 lg:px-0">
        <Hero />

        <Reveal delay={0.5}>
          <Spotify track={null} />
        </Reveal>

        <Reveal delay={0.6}>
          <SkillsCarousel />
        </Reveal>

        <Projects />

        <Reveal delay={0.1}>
          <Experience />
        </Reveal>

        <Reveal delay={0.1}>
          <Github />
        </Reveal>

        <Suspense fallback={null}>
          <SponsorsCard />
        </Suspense>

        <InsightsCard />

        <Testimonial />

        <Blog />

        <Tools />

        <Setup />
        <Personal />
      </Container>
    </>
  );
};

export default Page;
