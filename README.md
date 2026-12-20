# Hidden Trails website

The public website for the Hidden Trails app. Next.js (App Router), TypeScript, Tailwind CSS and
shadcn/ui. Every page is static, so it needs no server, database or secrets.

## Run it

```sh
npm ci
npm run dev        # http://localhost:3000
npm run lint
npm run typecheck
npm run build
```

Needs Node 20.9 or newer.

## Deploy on Vercel

Import the repository and keep the detected Next.js settings. Once the live domain is attached,
optionally set `NEXT_PUBLIC_SITE_URL` (for example `https://hiddentrails.bt`). Without it, links for
search engines and social previews use the production domain Vercel reports.

## Where things are

| Path | What |
| --- | --- |
| `src/app/globals.css` | Design tokens. Colours and type come from the mobile app's theme |
| `src/components/site/` | Page sections, header and footer |
| `src/components/app/` | The app screens shown in the phones, rebuilt from the React Native styles |
| `src/data/` | Snapshot of real data: ten treks, the Druk Path route, 24 stamps, six species |
| `src/assets/` | Illustrations and logo from the app, and wildlife photos |

## Before changing content

- Only show what the app can do. Screens are rebuilt by hand, so update them when the app changes.
- When the app is released, replace the two "Coming soon" boxes in `src/components/site/download.tsx`
  with store links, and change the hero and header buttons.
- Wildlife photos are Creative Commons licensed. Keep `/credits` in step with `src/data/species.ts`.
