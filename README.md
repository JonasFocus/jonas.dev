# Jonas Bubela

Personal portfolio for [www.jonasinfocus.com](https://www.jonasinfocus.com).
Adapted from [Devfolio v2 by igmoni](https://github.com/igmoni/devfolio-v2/tree/b7c47ff26e9e5c04a9b464072c46a4761caf9560).
Krevo handles project inquiries and owner sign-in. The services release is archived at the tag `services-final-2026-12-12`.

## Development

Use Node 24 and run `npm ci`, then `npm run dev`. No database or API credentials are needed to view the portfolio. For verification run `npm run lint`, `npm run typecheck`, `npm run build`, `npm audit`, `npx playwright install chromium` and `npm test`.

## Editing

- Profile, links, tools and experience live under `src/config`. The introduction is in `src/components/home/LiquidHoverPreview.tsx`.
- Edit published projects and posts under `src/data`. The sitemap and RSS feed follow the published MDX entries.
- The lists under `src/lib` hold books, movies, gear, testimonials and editor settings. Keep personal claims and quotes accurate.
- Replace `public/assets/jonas.jpeg` to switch portraits. The crop is in HeroAvatar. The generated Austin panorama is `public/assets/austin.webp`. Regenerate the PDF with `python3 scripts/resume.py` using ReportLab.

## Optional services

See `.env.example`. Use only portfolio credentials. Keep production credentials out of preview builds.
GitHub activity reads public contributions and repositories. Spotify displays metadata only. Use its authorization and callback routes locally in development to obtain a refresh token.
WakaTime and Vercel visitor statistics are optional. Review public activity details before enabling them.
Sponsorships default to closed. Enabling them requires a separate Postgres database with the Prisma migrations applied, Dodo test credentials, product price, verified webhook and Blob storage. Test the full checkout and claim flow in a sandbox before switching to live payments.
