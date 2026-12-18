# nookstay: Airbnb-style UI clone

A mobile-first booking UI built with Next.js 16 (App Router), TypeScript and Tailwind CSS. It uses an original brand ("nookstay") and local mock data; there is no backend.

## How to run

```bash
npm install
npm run dev      # http://localhost:3000
```

Other scripts:

```bash
npm run build    # production build
npm run start    # serve the production build
npm run lint     # ESLint
```

## Pages

| Route | What it does |
| --- | --- |
| `/` | Home. A navbar with live search, a category filter row and a grid of listing cards, with skeleton cards while data loads. |
| `/catalog` | All stays, with a results count, a price sort (low to high or high to low), the same listing cards and a map placeholder. |
| `/rooms/[id]` | Room detail. A photo gallery with previous/next, the title, rating, reviews and location, host info, an amenities grid and a booking card with a guest counter. Includes a back link to the catalog and a "Room not found" state. |

Design is mobile-first: the 375px layout comes first, and `md:` (768px) adds the desktop layout.

## Project structure

```text
src/
  app/          # Routes: page.tsx (Home), catalog/, rooms/[id]/
  components/   # One small component per file
  data/         # Mock categories and rooms
  types/        # Listing, Room and related types
docs/screenshots/  # Mobile reference screenshots used for the specs
```

## More detail

See [context.md](context.md) for the project brief: the user, each page, the components per view, state and data loading, data shapes, navigation, and the component specs written from the screenshots.
