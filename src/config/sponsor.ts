export const sponsorConfig = {
  enabled: process.env.NEXT_PUBLIC_SPONSORS_ENABLED === "true",
  price: process.env.NEXT_PUBLIC_SPONSOR_PRICE ?? "",
  xUrl: "https://krevo.io/#contact",
  githubSponsorUrl: "https://github.com/JonasFocus",
  coffeeUrl: "https://krevo.io/#contact",
  maxLogoBytes: 512 * 1024,
};
