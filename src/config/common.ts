import { CircleUserRound, ScrollText } from "lucide-react";

import { Blog } from "@/svgs/essentials/Blog";
import { Home } from "@/svgs/essentials/Home";
import { Project } from "@/svgs/essentials/Project";
import { Sponsor } from "@/svgs/essentials/Sponsor";
import { Github } from "@/svgs/socials/Github";
import { Globe } from "lucide-react";

export const navItems = [
  { id: 1, name: "Home", icon: Home, value: "/" },
  { id: 2, name: "Projects", icon: Project, value: "/projects" },
  { id: 3, name: "Blog", icon: Blog, value: "/blog" },
  { id: 4, name: "Resume", icon: ScrollText, value: "/resume" },
  { id: 5, name: "Contact", icon: CircleUserRound, value: "/contact" },
  { id: 6, name: "Sponsor", icon: Sponsor, value: "/sponsor" },
];

export const navSocialLinks = [
  {
    id: 1,
    name: "Github",
    icon: Github,
    value: "https://github.com/JonasFocus",
  },
  { id: 2, name: "Krevo", icon: Globe, value: "https://krevo.io" },
];

export const footerLinks = [
  { name: "Home", href: "/" },
  { name: "Projects", href: "/projects" },
  { name: "Blog", href: "/blog" },
  { name: "Sponsor", href: "/sponsor" },
  { name: "Resume", href: "/resume" },
  { name: "Testimonials", href: "/testimonials" },
  { name: "Claim seat", href: "/sponsor/claim" },
  { name: "Contact", href: "/contact" },
  { name: "Side Quests", href: "/side-quests" },
  { name: "Designs", href: "/designs" },
  { name: "RSS Feed", href: "/blog/feed.xml" },
];
