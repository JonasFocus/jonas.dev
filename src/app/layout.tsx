import { Suspense } from "react";

import type { Metadata } from "next";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Toaster } from "sonner";

import { UmamiAnalytics } from "@/components/analytics/UmamiAnalytics";
import { CustomCursor } from "@/components/common/CustomCursor";
import { Elowen } from "@/components/common/Elowen";
import { Footer } from "@/components/common/Footer";
import { Navbar } from "@/components/common/Navbar";
import { NavigationProgress } from "@/components/common/NavigationProgress";
import { PreloaderWrapper } from "@/components/common/PreloaderWrapper";
import { Quote } from "@/components/common/Quote";
import { Reveal } from "@/components/common/Reveal";
import SwarmTrigger from "@/components/common/SwarmTrigger";
import { archivo } from "@/config/font";
import { AppProviders } from "@/providers/AppProviders";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL || "https://www.jonasinfocus.com"),
  alternates: {
    canonical: "https://www.jonasinfocus.com",
  },
  title: {
    default: "Jonas Bubela - Full Stack Web Developer",
    template: "%s",
  },

  description:
    "Full-stack developer in Austin, Texas. I build websites at Krevo, clinical software with ChartMe, and native Mac apps like Line.",

  openGraph: {
    type: "website",
    url: "https://www.jonasinfocus.com/",
    title: "Jonas Bubela - Full Stack Web Developer",
    description:
      "Full-stack developer in Austin, Texas. I build websites at Krevo, clinical software with ChartMe, and native Mac apps like Line.",
    siteName: "Jonas Bubela",
    images: [
      {
        url: "https://www.jonasinfocus.com/meta/og-img.png",
        width: 1200,
        height: 630,
        alt: "Jonas Bubela Portfolio Preview",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Jonas Bubela - Full Stack Web Developer",
    description:
      "Full-stack developer in Austin, Texas. I build websites at Krevo, clinical software with ChartMe, and native Mac apps like Line.",
    images: ["https://www.jonasinfocus.com/meta/og-img.png"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${archivo.className} h-full antialiased`}
      suppressContentEditableWarning
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              document.documentElement.classList.add("js");
              if (location.pathname === "/" && /^#(pricing|services|faq|planning|contact|handover|websites|saas|web-apps|technology|newsletter)$/.test(location.hash)) {
                location.replace("https://krevo.io/" + location.hash);
              }
              try {
                if (sessionStorage.getItem("has_seen_preloader") === "true") {
                  document.documentElement.dataset.preloaderSeen = "true";
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className="flex min-h-full flex-col">
        <PreloaderWrapper />
        <Suspense fallback={null}>
          <AppProviders>
            <NavigationProgress />
            <Toaster richColors position="top-right" />
            <CustomCursor />
            <Navbar />
            <Elowen placement="side" />
            {children}
            <SwarmTrigger />

            <Reveal delay={0.2}>
              <Quote />
            </Reveal>
            <Footer />
            {process.env.VERCEL && <Analytics />}
            <UmamiAnalytics />
            {process.env.NEXT_PUBLIC_ENABLE_SPEED_INSIGHTS === "true" && (
              <SpeedInsights />
            )}
          </AppProviders>
        </Suspense>
      </body>
    </html>
  );
}
