import type { Metadata } from "next";

import { Container } from "@/components/common/Container";
import { Reveal } from "@/components/common/Reveal";
import { EditorHero } from "@/components/setup/EditorHero";
import { SetupGuide } from "@/components/setup/SetupGuide";
import { Separator } from "@/components/ui/separator";
import { setupSections } from "@/lib/setup";
import { generateContentMetadata } from "@/lib/stats/seo";

export function generateMetadata(): Metadata {
  return generateContentMetadata({
    title: "Setup Guide - VS Code Configuration",
    description:
      "Explore my development environment, editor configuration, tools, and setup guide.",
    image: "/meta/og-img.png",
    path: "/setup",
    type: "website",
  });
}

export default function Page() {
  return (
    <Container className="mt-5 px-4 md:px-6 lg:px-0">
      <Reveal>
        <EditorHero />
        <Separator className="my-5 mt-10" />
      </Reveal>

      <Reveal delay={0.1}>
        <SetupGuide sections={setupSections} />
      </Reveal>
    </Container>
  );
}
