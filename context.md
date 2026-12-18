# Project context

<!-- User description: to be written by the project owner. -->

## Component specs (from screenshots)

Source screenshots (375px mobile viewport, captured 2026-12-17): `docs/screenshots/home.png`, `docs/screenshots/catalog.png`, `docs/screenshots/room.png`. They are layout references only. Use an original brand name, logo and accent colour, and placeholder listing data from `src/data/`. Do not reuse text or photos from the reference site.

Ground rules for every component:

- One component per file in `src/components/`, under ~80 lines.
- Tailwind classes only. No UI libraries and no CSS modules.
- Mobile-first: design at 375px, then widen the grid with `sm:` and `lg:` breakpoints.
- Add `"use client"` only to components that hold state or handle events. Pages stay Server Components unless they need state.
- Left out (outside the brief): login and sign-up, wishlist hearts, share button, the "get the app" banner, promo toasts, the bottom tab bar, the footer, the date-picker calendar, room-type lists and reviews.

### Shared types (`src/types/listing.ts`)

```ts
export type Category = {
  id: string;
  label: string;
  icon: string; // emoji or path to a local SVG
};

export type Host = {
  name: string;
  avatarUrl: string;
  yearsHosting: number;
  isSuperhost: boolean;
};

export type Listing = {
  id: string;
  title: string;
  location: string;        // "City, Country"
  categoryId: string;
  pricePerNight: number;   // whole currency units
  rating: number;          // 0–5, one decimal
  reviewCount: number;
  images: string[];        // at least 1
  description: string;
  host: Host;
  amenities: Amenity[];
  maxGuests: number;
};

export type Amenity = {
  id: string;
  label: string;
  icon: string;
};

export type SortOrder = "price-asc" | "price-desc";
```

### Shared component

**ListingCard** (`ListingCard.tsx`): shows one listing as a tappable card that links to its room page.

- Props: `{ listing: Listing; href: string }`
- State: none.
- Layout: a `Link` wrapping a column. On top, an image with `aspect-square rounded-xl object-cover` (the first image only; the reference has a carousel there, which is out of scope). Below it, a text block: a row with the title (truncated, `font-semibold`) on the left and "★ rating" on the right; then the location in muted text; then "**$price** night".
- Parent: `ListingGrid`. Children: none.

**ListingCardSkeleton** (`ListingCardSkeleton.tsx`): a grey placeholder with the same shape as `ListingCard`, shown while data loads.

- Props: none.
- State: none.
- Layout: an `aspect-square rounded-xl` block followed by three text bars, all `bg-neutral-200 animate-pulse`.

**ListingGrid** (`ListingGrid.tsx`): lays out listing cards in a responsive grid and swaps in skeletons while loading.

- Props: `{ listings: Listing[]; isLoading?: boolean; skeletonCount?: number }` (default `skeletonCount` is 6)
- State: none.
- Layout: `grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`. While `isLoading`, it renders `skeletonCount` × `ListingCardSkeleton`. If the list is empty and not loading, it shows a short empty-state message.
- Parent: `HomePage` or `CatalogPage`. Children: `ListingCard` / `ListingCardSkeleton`.

---

### 1. Home (`src/app/page.tsx`)

Reference layout: a pill-shaped search bar with a magnifier icon pinned at the top, then a row of category chips (icon and label) that scrolls sideways, then sections of listing cards.

**Navbar** (`Navbar.tsx`): the sticky top bar holding the brand mark and the search bar.

- Props: `{ children?: React.ReactNode }` (the slot for `SearchBar`)
- State: none.
- Layout: `sticky top-0 z-20 bg-white border-b`. Inside is a row with `px-4 py-3`. The brand mark shows on `sm:` and up. On mobile, the search bar fills the full width.
- Parent: `HomePage`. Children: `SearchBar`.

**SearchBar** (`SearchBar.tsx`): a pill search input that sends the user to the catalog with the typed destination.

- Props: `{ defaultValue?: string; action?: string }` (default `action` is `"/catalog"`)
- State: `query: string` (`useState`). This component is a client component.
- Layout: a `form` with `role="search"`, styled `rounded-full shadow-md border` and laid out as a row: magnifier icon, `input` (`flex-1`, placeholder "Where to?"), then a round accent-colour submit button. On submit it calls `router.push(\`/catalog?q=${encodeURIComponent(query)}\`)`.
- Parent: `Navbar`. Children: none.

**CategoryFilter** (`CategoryFilter.tsx`): a row of category chips that scrolls sideways and sets the active category.

- Props: `{ categories: Category[]; activeId: string | null; onChange: (id: string | null) => void }`
- State: none (controlled by the parent).
- Layout: `flex gap-3 overflow-x-auto px-4 py-3 snap-x` with the scrollbar hidden. The first chip is "All" (`id = null`). The parent renders it below `Navbar`, and it sticks just under it.
- Parent: `HomeListings`. Children: `CategoryChip`.

**CategoryChip** (`CategoryChip.tsx`): one selectable category pill.

- Props: `{ category: Category; isActive: boolean; onClick: () => void }`
- State: none.
- Layout: a `button` holding a row of icon and label, `rounded-full border px-4 py-2 shrink-0 snap-start`. When active it gets `border-neutral-900 bg-neutral-100 font-semibold`, plus `aria-pressed`.
- Parent: `CategoryFilter`.

**HomeListings** (`HomeListings.tsx`): the client wrapper that owns the selected category, filters the listings and fakes a loading delay.

- Props: `{ categories: Category[]; listings: Listing[] }`
- State:
  - `activeCategory: string | null` (`useState(null)`)
  - `isLoading: boolean` (`useState(true)`)
  - `useEffect`: set `isLoading` to true, then false after about 600 ms with `setTimeout`. It runs on mount and whenever `activeCategory` changes. The cleanup clears the timeout.
- Layout: a column holding `CategoryFilter` and then a `main` with `px-4 py-6` that contains `ListingGrid` (filtered by `categoryId`).
- Parent: `HomePage`. Children: `CategoryFilter`, `ListingGrid`.

**Home tree**

```
HomePage (src/app/page.tsx, server)
├── Navbar
│   └── SearchBar            (client)
└── HomeListings             (client: activeCategory, isLoading)
    ├── CategoryFilter
    │   └── CategoryChip × n
    └── ListingGrid
        └── ListingCard × n  | ListingCardSkeleton × 6
```

---

### 2. Catalog (`src/app/catalog/page.tsx`)

Reference layout: a compact header with a back arrow, a pill summarising the search and a filter icon. Below it is a single column of large listing cards, each a rounded photo with title, rating, location and price underneath. The map is behind a toggle in the reference; here it is a static placeholder panel.

**CatalogHeader** (`CatalogHeader.tsx`): the top bar with a back link and a summary of the current search.

- Props: `{ query: string }`
- State: none.
- Layout: `sticky top-0 z-20 bg-white border-b` with a row inside: a back `Link` to `/` (circular icon button), then the search summary pill (`flex-1 rounded-full border text-center`, showing the query or "Anywhere").
- Parent: `CatalogPage`. Children: none.

**ResultsToolbar** (`ResultsToolbar.tsx`): shows how many results there are and lets the user sort by price.

- Props: `{ count: number; sort: SortOrder; onSortChange: (s: SortOrder) => void }`
- State: none (controlled).
- Layout: a row with `justify-between items-center px-4 py-3`. On the left, "{count} stays" (`text-sm font-semibold`). On the right, a labelled `select` with the options "Price: low to high" and "Price: high to low".
- Parent: `CatalogResults`.

**MapPlaceholder** (`MapPlaceholder.tsx`): a grey panel that stands in for the map.

- Props: `{ label?: string }` (default is `"Map coming soon"`)
- State: none.
- Layout: `rounded-xl bg-neutral-200 grid place-items-center text-neutral-500`. On mobile it is `h-48` and sits above the list. From `lg:` up it is `sticky top-20 h-[calc(100vh-6rem)]`.
- Parent: `CatalogResults`.

**CatalogResults** (`CatalogResults.tsx`): the client wrapper that filters by query, sorts by price, and arranges the list and the map.

- Props: `{ listings: Listing[]; query: string }`
- State:
  - `sort: SortOrder` (`useState("price-asc")`)
  - `isLoading: boolean` plus a `useEffect` with the same fake delay as `HomeListings`, so both pages share the same loading pattern.
  - Results are derived with `useMemo`: filter by `query` (case-insensitive match on `location` or `title`), then sort by `pricePerNight`.
- Layout: a column holding `ResultsToolbar`, then a body that is a column on mobile and `lg:grid lg:grid-cols-[1fr_40%] lg:gap-6` on wider screens. The `ListingGrid` goes in the left column and `MapPlaceholder` in the right; on mobile the map stacks first.
- Parent: `CatalogPage`. Children: `ResultsToolbar`, `ListingGrid`, `MapPlaceholder`.

**CatalogPage** reads `searchParams.q`. In this Next.js version `searchParams` is a Promise, so it must be awaited. The page passes the query down along with the data from `src/data/`.

**Catalog tree**

```
CatalogPage (src/app/catalog/page.tsx, server; awaits searchParams)
├── CatalogHeader
└── CatalogResults           (client: sort, isLoading)
    ├── ResultsToolbar
    ├── MapPlaceholder
    └── ListingGrid
        └── ListingCard × n  | ListingCardSkeleton × n
```

---

### 3. Room detail (`src/app/rooms/[id]/page.tsx`)

Reference layout: a full-bleed photo at the top, with a round back button over its top-left corner and an "n / total" counter at the bottom-right. Below it is a white sheet with rounded top corners holding the centred title, a location line and a rating/review-count row. Then come a description, an amenities list with an icon on each row, and a price block with a full-width accent button. On mobile the price block sits inline; on desktop the reference puts it in a sticky sidebar.

**BackButton** (`BackButton.tsx`): a round icon link that returns to the catalog.

- Props: `{ href?: string; label?: string }` (defaults are `"/catalog"` and `"Back to results"`; `label` is used as the `aria-label`)
- State: none.
- Layout: a `Link` styled `absolute top-4 left-4 z-10 h-9 w-9 rounded-full bg-white shadow grid place-items-center`, laid over the gallery.
- Parent: `PhotoGallery` (passed in as an overlay) or the page wrapper.

**PhotoGallery** (`PhotoGallery.tsx`): shows one photo at a time with previous/next controls and a position counter.

- Props: `{ images: string[]; alt: string; overlay?: React.ReactNode }`
- State: `index: number` (`useState(0)`). Previous and next wrap around with modulo arithmetic. It is a client component.
- Layout: `relative aspect-[4/3] w-full overflow-hidden` with an `Image` filling it (`object-cover`). Prev and next are round `button`s centred vertically at the left and right edges, with `aria-label`s, and are hidden when there is only one image. The counter pill "index+1 / length" sits `absolute bottom-3 right-3`. `overlay` (the `BackButton`) goes in the top-left.
- Parent: `RoomPage`. Children: `BackButton` (through `overlay`).

**RoomHeader** (`RoomHeader.tsx`): shows the listing title, rating and location.

- Props: `{ title: string; rating: number; reviewCount: number; location: string }`
- State: none.
- Layout: a centred column with `px-6 pt-6 text-center`. It has an `h1` (`text-2xl font-semibold`), then the location in muted text, then a row with "★ rating" and "reviewCount reviews" separated by a divider.
- Parent: `RoomPage`.

**HostInfo** (`HostInfo.tsx`): introduces the host with an avatar and a short summary of their hosting.

- Props: `{ host: Host }`
- State: none.
- Layout: a row with `items-center gap-4 py-6 border-y`: a round avatar (`h-12 w-12 rounded-full`), then a column with "Hosted by {name}" and "{yearsHosting} years hosting", plus a "Superhost" badge if applicable.
- Parent: `RoomPage`.

**AmenitiesGrid** (`AmenitiesGrid.tsx`): lists what the place offers, each with an icon.

- Props: `{ amenities: Amenity[]; limit?: number }` (default `limit` is 10)
- State: none.
- Layout: a section with an `h2` ("What this place offers"), then a `ul` styled `grid grid-cols-1 gap-4 sm:grid-cols-2`. Each `li` is a row of icon and label.
- Parent: `RoomPage`.

**GuestCounter** (`GuestCounter.tsx`): a stepper that adds or removes guests within a min/max range.

- Props: `{ value: number; min?: number; max: number; onChange: (n: number) => void }` (default `min` is 1)
- State: none (controlled).
- Layout: a row with `justify-between items-center`. On the left is the "Guests" label; on the right, a round "−" `button`, the value, then a round "+" `button`. Each button is `disabled` at its limit and has an `aria-label`. The value has `aria-live="polite"`.
- Parent: `BookingCard`.

**BookingCard** (`BookingCard.tsx`): shows the nightly price, takes a guest count and offers a reserve button.

- Props: `{ pricePerNight: number; rating: number; reviewCount: number; maxGuests: number }`
- State: `guests: number` (`useState(1)`). It is a client component. The reserve button has no booking backend; clicking it only shows a confirmation line inline (`useState` boolean).
- Layout: a card styled `rounded-xl border shadow-lg p-6` with a column inside: a row with "**$price** night" on the left and "★ rating" on the right, then `GuestCounter`, then a full-width `rounded-lg` accent button with `py-3`, then the line "You won't be charged yet". On mobile it sits inline after the amenities. From `lg:` up it goes in the right column with `sticky top-24`.
- Parent: `RoomPage`. Children: `GuestCounter`.

**RoomPage** awaits `params` (a Promise in this Next.js version), looks up the listing by `id` in `src/data/`, and calls `notFound()` if it is missing.

- Layout: a column: `PhotoGallery` at full width, then `div.px-6` with `RoomHeader`, then `lg:grid lg:grid-cols-[1fr_380px] lg:gap-12`. The left column holds `HostInfo`, the description `p` and `AmenitiesGrid`; the right column holds `BookingCard`.

**Room tree**

```
RoomPage (src/app/rooms/[id]/page.tsx, server; awaits params)
├── PhotoGallery             (client: index)
│   └── BackButton           (overlay → /catalog)
├── RoomHeader
└── div.grid (lg: 2 columns)
    ├── left column
    │   ├── HostInfo
    │   ├── <p> description
    │   └── AmenitiesGrid
    └── right column
        └── BookingCard      (client: guests, confirmed)
            └── GuestCounter
```
