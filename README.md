# The Black Swan — production redesign

Иммерсивный сайт Black Swan в Москве. Построен на Next.js App Router, TypeScript и GSAP.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`. Production check: `npm run build && npm start`.

## Content and assets

- Venue copy, room names, contacts, booking destination and menu data were captured from the public official website `bspubshop.ru` on 18 August 2026.
- `public/official/` contains local copies of photographs served by the official Tilda site. No aggregator imagery is used.
- `public/data/menu.json` is a static snapshot of the official Tilda product catalog. Re-run the content import before launch if the venue changes prices.
- `public/video/black-swan.mp4` — оптимизированная web-версия предоставленного фонового ролика; `black-swan-poster.png` показывается до начала воспроизведения.
- Booking routes to the official ReMarked widget on the current site. Set `NEXT_PUBLIC_BOOKING_URL` if the venue provides a direct production booking URL.

## Performance and accessibility

Фоновое видео воспроизводится без звука, циклически и с poster-кадром. `prefers-reduced-motion` отключает сложные reveal-переходы. Добавлены семантическая навигация, видимый фокус, skip-link, содержательные alt-тексты и адаптивная типографика.

## Deployment

Set variables from `.env.example`, then deploy to any Node-compatible host or Vercel.
