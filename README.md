# Buah&Co. — Next.js

Frontend prototype based on the supplied Stitch HTML. Eight App Router pages; the approved hero and story markup are converted to JSX, other sections are rebuilt as React components in the same design system.

## Run
Node.js 20.9+ (22 LTS recommended).

```bash
npm install
npm run dev
```

Open http://localhost:3000. For production: `npm run build` then `npm start`.

Copy `.env.example` to `.env.local`. Fill `NEXT_PUBLIC_WHATSAPP_NUMBER` with the official international digits (no +), and optionally put an MP4 in `public/videos/hero.mp4` and set `NEXT_PUBLIC_HERO_VIDEO=/videos/hero.mp4`. Restart dev server after changes.

## Notes
- Remote Stitch image URLs and Google Fonts require internet and may expire. Replace with approved local assets for production.
- Quiz prototype uses the four preference inputs available in the export (delivery and portion split), not the original 10-question algorithm; replace with approved questionnaire and logic.
- Pricing, promotions, business claims and contact details are not confirmed; placeholders and safe copy are used. No backend or checkout is connected.
- Home is shortened; full information is on dedicated routes. CSS motion, filtering, accordions and selections use React.
- Dependencies were not installed/build tested in the generation environment.
