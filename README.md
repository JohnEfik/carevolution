# CareVolution Healthcare: Landing Page

Landing page for CareVolution Healthcare Inc. and the CareVolution Children's Residence (ages 6–17), 7 Cottonwood Drive, Belleville, Ontario.

## Stack

Vite + React + TypeScript, Tailwind CSS v4, shadcn/ui, React Bits (SplitText), GSAP (`@gsap/react`) and Lenis smooth scroll. Icons: Lucide. Fonts: Bespoke Serif (headings, Fontshare) and Manrope (body, Google Fonts).

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Illustrations

The site uses illustrations only (no photographs), all on the theme of children and youth. They are scenes cut from one Magnific (Freepik) stock vector set by macrovector, saved as transparent WebP in `src/assets/illustrations/`. Each slot (with alt text) is listed in `src/content/illustrations.ts`. The set is free-licence Freepik content, so keep the "Illustrations designed by macrovector / Freepik" credit in the footer.

## Contact form

The form posts to FormSubmit (`src/components/site/Contact.tsx`). Confirm the receiving address before launch.
