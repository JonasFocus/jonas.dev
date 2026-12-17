import { Github } from "@/svgs/socials/Github";
import { Globe, Mail } from "lucide-react";

export const heroConfig = {
  name: "Jonas Bubela",
  description: "Full-stack developer based in Austin, TX.",
  professions: ["Product Builder", "UI Designer", "Web App Builder"],
  socialLinks: [
    {
      id: 1,
      name: "Github",
      icon: Github,
      value: "https://github.com/JonasFocus",
    },
    { id: 2, name: "Krevo", icon: Globe, value: "https://krevo.io" },
    { id: 3, name: "Contact", icon: Mail, value: "https://krevo.io/#contact" },
  ],
};
