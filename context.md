# Airbnb UI Clone: Context

This project is an Airbnb-style UI clone built with Next.js 16, TypeScript and Tailwind. It is mobile-first: each page is designed at 375px first, and `md:` (768px) is the only desktop breakpoint. There are three pages: Home (`/`), Catalog (`/catalog`) and Room detail (`/rooms/[id]`). All data is local mock data in `src/data/`, and there is no backend.

## The user

The user is a traveler, on their phone, looking for a place to stay. They browse by trip type or search for a place, compare prices, and open a listing to check the photos, host, amenities and price. Their goal is to pick a place and decide how many guests to book for.

## Pages

**Home (`/`)**: The home page shows a navbar with the logo, a search bar and a user menu. Below it is a row of categories that scrolls sideways, then a grid of listing cards. While the listings load, grey placeholder cards show instead. Typing in the search bar filters the cards as you type. Picking a category filters them too. Tapping a card opens that room.

**Catalog (`/catalog`)**: The catalog lists every stay, under the same navbar as the home page. At the top of the results it shows how many stays there are and a control to sort them by price, ascending or descending. The results use the same listing cards as the home page. A map placeholder sits beside the list on desktop and below it on mobile. Typing in the navbar search filters the results as you type. The user can also change the sort order and tap a card to open that room.

**Room detail (`/rooms/[id]`)**: The room page shows a photo gallery with previous and next buttons. Below it are the title, rating, number of reviews and location, then information about the host and a grid of amenities. A booking card shows the price per night and has a guest counter. A back button returns the user to the catalog. If the id in the URL doesn't match a room, the page shows a "Room not found" message.

## Main components per view

Components marked *(shared)* are used on more than one page.

**Home**

- `Navbar` *(shared: Home, Catalog)*
  - `Logo` *(shared)*
  - `SearchBar` *(shared)*
  - `UserMenu` *(shared)*
- `CategoryFilter` (adds an "All" chip before the categories)
  - `CategoryChip`
- `ListingGrid` *(shared: Home, Catalog)*
  - `ListingCard` *(shared: Home, Catalog)*
  - `ListingCardSkeleton` *(shared: Home, Catalog)*

**Catalog**

- `Navbar` *(shared)*
  - `Logo` *(shared)*
  - `SearchBar` *(shared)*
  - `UserMenu` *(shared)*
- `ResultsHeader`
  - `SortSelect`
- `ListingGrid` *(shared)*
  - `ListingCard` *(shared)*
  - `ListingCardSkeleton` *(shared)*
- `MapPlaceholder`

The star rating and the photo placeholder are written directly inside `ListingCard`. There are no separate `StarRating` or `PhotoPlaceholder` components.

**Room detail**

- `PhotoGallery`
  - `BackButton`
- `RoomHeader`
- `HostInfo`
- `AmenitiesGrid`
- `BookingCard`
  - `GuestCounter`
- `RoomSkeleton` (shown while loading)

## State and data loading

Every page loads its mock data in a `useEffect` that runs once, on mount. It sets `isLoading` to true, waits about 1 second with `setTimeout`, then stores the data and sets `isLoading` to false. The cleanup clears the timeout. While `isLoading` is true, the page shows a loading indicator. All three pages are client components (`"use client"`), because they hold state.

**Home** (`src/app/page.tsx`)

- `listings` (`Listing[]`, starts as `[]`). It is filled with the mock rooms after the delay.
- `isLoading` (`boolean`, starts as `true`).
- `query` (`string`, starts as `""`). This is the search text. It is passed to `SearchBar` as `value` and `onChange`.
- `activeCategory` (`string | null`, starts as `null`).
- `useEffect` (mount only): the simulated load described above.
- The visible cards are computed on each render from `listings`. They are filtered by `activeCategory`, and by `query` matched case-insensitively against title and location. Typing filters the cards on every keystroke. The filtered list is not stored in state.
- `UserMenu` has its own `open` (`boolean`) and a `useEffect` that closes the menu on Escape or on a click outside it.

**Catalog** (`src/app/catalog/page.tsx`)

- `listings` (`Listing[]`, starts as `[]`).
- `isLoading` (`boolean`, starts as `true`).
- `query` (`string`, starts as `""`). This is the search text. It is passed to `Navbar`, which passes it to `SearchBar`.
- `sortOrder` (`SortOrder`, starts as `"price-asc"`).
- `useEffect` (mount only): the simulated load.
- The visible list is computed on each render. `listings` is filtered by `query` (title or location, case-insensitive), then a copy is sorted by `pricePerNight` (`[...list].sort(...)`). The state array is never sorted in place.
- Each page keeps its own `query`, so search text typed on Home is not carried over to the Catalog.

**Room detail** (`src/app/rooms/[id]/page.tsx`)

- `room` (`Room | null`, starts as `null`).
- `isLoading` (`boolean`, starts as `true`).
- `useEffect` (runs on mount and when `id` changes): it reads `id` with `useParams()`. After the delay, it calls `getRoomById(id)`, stores the result (or `null`), and sets `isLoading` to false.
- While loading, the page shows `RoomSkeleton`. If loading is done and `room` is `null`, it shows "Room not found" with a link back to the catalog.
- `PhotoGallery` has its own `index` (`number`, starts as `0`).
- `BookingCard` has its own `guests` (`number`, starts as `1`, kept between 1 and `maxGuests`).

## Data shapes

The types live in `src/types/listing.ts`. Images are placeholders: each one is a Tailwind background class, such as `"bg-sky-300"`, not an image URL.

**Category**: `id` (string), `label` (string), `icon` (string, an emoji).

**Host**: `name` (string), `avatar` (string, a Tailwind background class), `yearsHosting` (number), `isSuperhost` (boolean).

**Amenity**: `id` (string), `label` (string), `icon` (string, an emoji).

**Listing**: the summary shown on a card. Fields: `id` (string), `title` (string), `location` (string, "City, Country"), `categoryId` (string), `pricePerNight` (number), `rating` (number, 0 to 5), `reviewCount` (number), `thumbnail` (string, a Tailwind background class).

**Room**: extends Listing. It adds `images` (string array, 4 to 5 placeholders), `description` (string), `host` (Host), `amenities` (Amenity array) and `maxGuests` (number).

**SortOrder**: either `"price-asc"` or `"price-desc"`.

The mock data lives in `src/data/categories.ts` (6 categories) and `src/data/rooms.ts` (10 rooms, plus a `getRoomById(id)` helper).

## Navigation

All internal navigation uses the Next.js `<Link>` component:

- A listing card links to its room page (`/rooms/[id]`).
- The back button on the room page links to the catalog (`/catalog`).
- The logo links to the home page (`/`).
- The user menu links to Home (`/`) and the catalog (`/catalog`).

## Component specs (from screenshots)

The screenshots (375px mobile viewport) are layout references only. Build with an original brand name, logo and accent colour, and the mock data in `src/data/`. Do not reuse text or photos from the reference site.

Rules for every component: one per file in `src/components/`, under ~80 lines, Tailwind only, no UI libraries. Design mobile-first, and use `md:` (768px) as the only desktop breakpoint. Add `"use client"` only to components with state or event handlers. Left out because the brief doesn't need them: login and sign-up, wishlist hearts, share buttons, the app-download banner, promo popups, the bottom tab bar, the footer, date pickers, room-type lists and reviews.

### Adjustments from screenshots to brief

The specs started from what the screenshots show. These changes bring them in line with the brief:

1. **Separate Listing and Room types.** A card only needs summary fields, and the room page needs the full detail. `Room` extends `Listing`, so a room can be passed to a card.
2. **One desktop breakpoint.** The brief sets desktop at 768px, so every spec uses `md:` and nothing else (no `sm:`, `lg:` or `xl:`).
3. **Map below the cards on mobile.** The screenshot shows the map above the list. The brief puts it below.
4. **Room page loading state.** The brief asks for a loading state on every page, so the room page gets `isLoading`, a skeleton and a "Room not found" message.
5. **Search filters in place.** The search bar on the reference site leads to a results page. The brief wants it to filter the cards on every keystroke, so `query` lives in the page and `SearchBar` is a controlled input. It is not a form that goes to `/catalog`.
6. **Load once on mount.** Each page loads its data once. Category, search and sort work on the loaded list on each render and do not reload it. The old `HomeListings` wrapper is gone, and its state moved into the Home page.
7. **Placeholder images.** Images are Tailwind colour blocks instead of photos, so there are no image files or `next/image`.
8. **Catalog reuses the Home navbar.** The screenshot shows a compact header with a back arrow and a search summary. The brief wants the same search on the catalog, so the catalog uses `Navbar` with live search instead. `CatalogHeader` was dropped.
9. **Results header with a separate sort control.** The screenshot shows only a results count. The brief adds price sorting, so `ResultsHeader` shows the count and holds `SortSelect`, a small controlled `<select>`. This replaces the planned `ResultsToolbar`.
10. **Two-column cards on the catalog.** The screenshot shows one large card per row. From `md:` up, the catalog grid uses 2 columns so it fits beside the map (about 60% list, 40% map).
11. **One sticky header per page.** Each page wraps its header in a single sticky `div`. On Home, the navbar and the category row stick together, so the categories never slide under the navbar. `Navbar` itself is not sticky.
12. **"All" chip.** The reference has no way to clear a category. `CategoryFilter` adds an "All" chip first, and clicking the active chip also clears the filter.
13. **No `StarRating` or `PhotoPlaceholder` components.** Both are a line or two of markup, so they live inside `ListingCard`.
14. **Original brand.** The app is called "nookstay". It uses a teal accent and its own house icon, not the reference site's name, logo or colours.

### Home spec (docs/screenshots/home.png)

What the screenshot shows: a full-width pill search bar at the top, then a row of icon-and-label category chips that scrolls sideways, then stacked sections of listing cards. Each card is a rounded square photo with a title, price and rating below it. On mobile the reference has no logo or user menu at the top; both come from the brief. The reference shows cards in sideways carousels, but the brief asks for a grid, so this spec uses a grid.

Types come from `src/types/listing.ts` (see Data shapes above).

**HomePage** (`src/app/page.tsx`): holds the home page state, loads the listings and filters them.

- Props: none.
- State: `listings`, `isLoading`, `query` and `activeCategory`, plus the mount-only `useEffect` (see State and data loading). It is a client component.
- Layout: a column. First comes one sticky wrapper (`sticky top-0 z-20 bg-white shadow-sm`) holding `Navbar` and `CategoryFilter`, so they stick together. Then a `main` (`mx-auto max-w-7xl px-4 py-6`, `md:px-8 md:py-8`) holding a visually hidden `h1`, `ListingGrid`, and a centred "Show all stays" `Link` to `/catalog` under the grid. The categories come from `src/data/categories.ts`.

**Navbar** (shared with Catalog): the top bar holding the logo, the search bar and the user menu.

- Props: `{ query: string; onQueryChange: (value: string) => void }`, passed straight through to `SearchBar`.
- State: none.
- Layout: a `header` with `border-b bg-white`, holding a `nav` row (`mx-auto max-w-7xl flex items-center gap-3 px-4 py-3`, `md:px-8`). Its children, left to right, are `Logo`, `SearchBar` (in a `flex-1` wrapper) and `UserMenu`. It is not sticky itself; the page's sticky wrapper handles that. Parents: `HomePage` and `CatalogPage`.

**Logo** (shared with Catalog): the brand mark, linking to the home page.

- Props: `{ compact?: boolean }` (`compact` shows the icon without the wordmark)
- State: none.
- Layout: a `Link href="/"` (`aria-label="nookstay home"`) holding a row: a teal house icon (inline SVG) and the "nookstay" wordmark. The wordmark is `hidden md:inline` unless `compact`. Parent: `Navbar`.

**SearchBar** (shared with Catalog): a controlled, pill-shaped search input that filters the cards as you type.

- Props: `{ value: string; onChange: (value: string) => void; placeholder?: string }` (default placeholder `"Search destinations"`)
- State: none (controlled by the page). It is a client component because it has event handlers.
- Layout: a `div` with `role="search"`, styled `rounded-full border shadow-md` (and `md:mx-auto md:max-w-md`), laid out as a row: magnifier icon, then an `input type="search"` (`flex-1`) that calls `onChange(e.target.value)` on every keystroke. When `value` isn't empty, a small clear (✕) button appears and calls `onChange("")`. Parent: `Navbar`.

**UserMenu** (shared with Catalog): a round avatar/menu button that opens a small dropdown of in-app links.

- Props: `{ links?: { label: string; href: string }[] }` (default: Home `/` and Browse stays `/catalog`)
- State: `open: boolean` (`useState`). A `useEffect` closes the menu on Escape or on a click outside it, and cleans up its listeners. It is a client component. It has no login items.
- Layout: `relative`. The trigger is a `button` with `rounded-full border` holding a row of a hamburger icon and an avatar circle, with `aria-expanded`. When open, a `ul` appears below it, styled `absolute right-0 mt-2 w-48 rounded-xl shadow-lg bg-white`, with `Link`s stacked in a column. Parent: `Navbar`.

**CategoryFilter**: a row of category chips that scrolls sideways and selects one category.

- Props: `{ categories: Category[]; activeId: string | null; onChange: (id: string | null) => void }`
- State: none (controlled by `HomePage`).
- Layout: a row styled `flex gap-3 overflow-x-auto px-4 py-3 snap-x` (`md:px-8`) with the scrollbar hidden, and `role="group"`. The first chip is "All" (🏠), which is active when `activeId` is `null`. Clicking a category selects it, and clicking the active category again clears it back to `null`. Parent: `HomePage`. Children: the "All" chip, then `CategoryChip` × n.

**CategoryChip**: one selectable category pill.

- Props: `{ category: Category; isActive: boolean; onClick: () => void }`
- State: none.
- Layout: a `button` holding a row of icon and label, styled `shrink-0 snap-start rounded-full border px-4 py-2 text-sm`. When active it uses `border-neutral-900 bg-neutral-100 font-semibold`. When inactive it uses `border-neutral-200 text-neutral-600` and darkens on hover. It sets `aria-pressed`. It is a client component. Parent: `CategoryFilter`.

**ListingGrid** (shared with Catalog): lays out listing cards in a responsive grid, with skeletons while loading.

- Props: `{ listings: Listing[]; isLoading?: boolean; skeletonCount?: number; columns?: 2 | 3 }` (default `skeletonCount` is 6; `columns` is how many columns to use from `md:` up, default 3)
- State: none.
- Layout: `grid grid-cols-1 gap-x-6 gap-y-8`, plus `md:grid-cols-3` (or `md:grid-cols-2` when `columns` is 2). The full class names sit in a lookup object so Tailwind can find them. It sets `aria-busy` while loading. It renders `ListingCardSkeleton` × `skeletonCount` while loading, `ListingCard` × n otherwise, and "No stays match your search." when loading is done and the list is empty. Parents: `HomePage` (3 columns) and `CatalogPage` (2 columns).

**ListingCard** (shared with Catalog): one listing as a tappable card linking to its room page.

- Props: `{ listing: Listing }` (it links to `/rooms/${listing.id}`)
- State: none.
- Layout: a `Link` wrapping a column, with a teal focus outline. On top, a placeholder block styled `aspect-square w-full rounded-xl` with `role="img"`, using `listing.thumbnail` as its background class; it dims slightly on hover. Below it: a row with the title (truncated, `font-semibold`) and "★ rating" (two decimals, e.g. "★ 4.90") pushed apart with `justify-between`, then the location (muted), then "**$price** night". The star and the photo block are written inline; there are no `StarRating` or `PhotoPlaceholder` components. Parent: `ListingGrid`.

**ListingCardSkeleton** (shared with Catalog): a grey pulsing placeholder shaped like `ListingCard`.

- Props: none.
- State: none.
- Layout: a column of an `aspect-square rounded-xl` block and three text bars, all `bg-neutral-200 animate-pulse`. Parent: `ListingGrid`.

Home component tree:

- `HomePage` (`src/app/page.tsx`, client: `listings`, `isLoading`, `query`, `activeCategory`)
  - sticky header wrapper
    - `Navbar`
      - `Logo`
      - `SearchBar` (controlled: `value={query}`, `onChange={setQuery}`)
      - `UserMenu` (client: `open`)
    - `CategoryFilter`
      - "All" chip, then `CategoryChip` × n
  - `main`
    - `ListingGrid` (3 columns from `md:`)
      - `ListingCard` × n, or `ListingCardSkeleton` × 6 while loading
    - "Show all stays" `Link` to `/catalog`

### Catalog spec (docs/screenshots/catalog.png)

What the screenshot shows: a compact header with a back arrow, a pill summarising the search and a filter icon. Below it is a row of filter pills that scrolls sideways, then a map with price markers. A sheet over the bottom of the map shows the results count, followed by a single column of large listing cards (a rounded photo, then title, rating, location and price). The filter pills are out of scope. The compact header becomes the shared `Navbar` with live search, the map becomes a static placeholder below the cards on mobile, and price sorting comes from the brief.

**CatalogPage** (`src/app/catalog/page.tsx`): loads all rooms, filters them by the search text, sorts them by price and arranges the list and the map.

- Props: none.
- State: `listings`, `isLoading`, `query` and `sortOrder`, plus the mount-only `useEffect` (see State and data loading). The visible list is computed each render: filter `listings` by `query`, then sort a copy (`[...list].sort(...)`) by `pricePerNight`. It is a client component.
- Layout: a column. First comes a sticky wrapper (`sticky top-0 z-20 bg-white shadow-sm`) holding `Navbar`. Then a `main` (`mx-auto max-w-7xl px-4 py-6`, `md:px-8`). On mobile, `main` is a column (`flex flex-col gap-8`): a results `section` (`ResultsHeader` and `ListingGrid`), then an `aside` with `MapPlaceholder` below the cards. From `md:` up, `main` is `grid grid-cols-[3fr_2fr] items-start gap-8`: the results take about 60% on the left and the map about 40% on the right. The `aside` is `md:sticky md:top-24`, so the map stays just under the header while the cards scroll.

**Navbar / Logo / SearchBar / UserMenu**: reused unchanged from the Home spec. `SearchBar` gets `value={query}` and `onChange={setQuery}` from `CatalogPage`, so the results filter as you type.

**ResultsHeader**: shows how many stays match and holds the sort control.

- Props: `{ count: number; isLoading: boolean; sortOrder: SortOrder; onSortChange: (value: SortOrder) => void }`
- State: none.
- Layout: a row with `items-center justify-between gap-3 pb-4`. On the left is an `h1` (`text-lg font-semibold`, `aria-live="polite"`) reading "Loading stays…" while loading, then "{n} stays" ("1 stay" when there is one). On the right is `SortSelect`. Parent: `CatalogPage` (results section). Child: `SortSelect`.

**SortSelect**: a controlled dropdown for the price sort order.

- Props: `{ value: SortOrder; onChange: (value: SortOrder) => void }`
- State: none (controlled by `CatalogPage`). It is a client component because it has an event handler.
- Layout: a `label` row holding the text "Sort by" (visually hidden on mobile, shown from `md:` up) and a `select` (`rounded-lg border px-3 py-2`) with two options: "Price: low to high" (`price-asc`) and "Price: high to low" (`price-desc`). Parent: `ResultsHeader`.

**MapPlaceholder**: a grey box standing in for the map.

- Props: `{ label?: string }` (default `"Map"`)
- State: none.
- Layout: `grid place-items-center rounded-xl bg-neutral-200 text-neutral-500`, with `role="img"` and `aria-label="Map placeholder"`. It is `h-64` on mobile, below the cards, and `md:h-[calc(100vh-8rem)]` from `md:` up. Parent: the `aside` in `CatalogPage`.

**ListingGrid / ListingCard / ListingCardSkeleton**: reused unchanged from the Home spec. The catalog passes `columns={2}`.

Catalog component tree:

- `CatalogPage` (`src/app/catalog/page.tsx`, client: `listings`, `isLoading`, `query`, `sortOrder`)
  - sticky header wrapper
    - `Navbar`
      - `Logo`
      - `SearchBar` (controlled: `value={query}`, `onChange={setQuery}`)
      - `UserMenu` (client: `open`)
  - `main` (column on mobile, `3fr / 2fr` grid from `md:`)
    - results `section`
      - `ResultsHeader`
        - `SortSelect` (controlled: `value={sortOrder}`, `onChange={setSortOrder}`)
      - `ListingGrid` (`columns={2}`)
        - `ListingCard` × n, or `ListingCardSkeleton` × 6 while loading
    - `aside` (below the cards on mobile, sticky right column from `md:`)
      - `MapPlaceholder`

### Room spec (docs/screenshots/room.png)

What the screenshot shows: a full-width photo with a round back button in its top-left corner and an "n / total" counter in its bottom-right. Below it is a white sheet with rounded top corners holding a centred title, a location line, and a row with the rating on one side and the review count on the other. Then come a price block with a full-width accent button and a description. Further down is an amenities list, one row per amenity with an icon. The captured listing has no host section, so `HostInfo` comes from the brief.

**RoomPage** (`src/app/rooms/[id]/page.tsx`): reads the id from the URL, loads that room and shows it, a skeleton or a not-found message.

- Props: none.
- State: `room` and `isLoading`, plus a `useEffect` that reads `id` with `useParams<{ id: string }>()` and calls `getRoomById(id)` after the delay (see State and data loading). It is a client component.
- Layout: while loading, it shows `RoomSkeleton`. If there is no room, it shows a centred column with "Room not found" and a `Link` back to `/catalog`. Otherwise it shows `PhotoGallery` at full width, then a `px-6` wrapper with `RoomHeader`, then a body: a single column on mobile, and `md:grid md:grid-cols-[1fr_360px] md:gap-12` from `md:` up.

**RoomSkeleton**: a grey pulsing placeholder shaped like the room page.

- Props: none.
- State: none.
- Layout: a column of an `aspect-[4/3]` block, then a title bar and two text bars, all `bg-neutral-200 animate-pulse`. Parent: `RoomPage`.

**BackButton**: a round icon link back to the catalog.

- Props: `{ href?: string; label?: string }` (defaults: `"/catalog"` and `"Back to results"`; `label` is used as the `aria-label`)
- State: none.
- Layout: a `Link` styled `absolute top-4 left-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-white shadow`. Parent: `PhotoGallery` (passed in as `overlay`).

**PhotoGallery**: shows one photo at a time, with previous/next buttons and a position counter.

- Props: `{ images: string[]; title: string; overlay?: React.ReactNode }` (`images` are Tailwind background classes; `title` is used for the accessible label)
- State: `index: number` (`useState(0)`). Previous and next wrap around with modulo arithmetic. It is a client component.
- Layout: `relative aspect-[4/3] w-full overflow-hidden`, filled by a placeholder block using `images[index]` as its background class, with `role="img"` and `aria-label="{title}, photo {index+1} of {total}"`. Prev and next are round buttons centred vertically at the left and right edges, with `aria-label`s, and are hidden when there is only one image. The counter "index+1 / total" sits at `absolute bottom-3 right-3`. `overlay` goes in the top-left. Parent: `RoomPage`. Child: `BackButton`.

**RoomHeader**: shows the title, rating, review count and location.

- Props: `{ title: string; rating: number; reviewCount: number; location: string }`
- State: none.
- Layout: a centred column with `pt-6 text-center`: an `h1` (`text-2xl font-semibold`), then the location (muted), then a row with "★ rating" and "{reviewCount} reviews" separated by a divider. Parent: `RoomPage`.

**HostInfo**: introduces the host.

- Props: `{ host: Host }`
- State: none.
- Layout: a row with `items-center gap-4 border-y py-6`: a round avatar placeholder (`h-12 w-12 rounded-full`, using `host.avatar` as its background class, with the host's initial in it), then a column with "Hosted by {name}", "{yearsHosting} years hosting" and an optional "Superhost" badge. Parent: `RoomPage` (left column).

**AmenitiesGrid**: lists what the place offers, each with an icon.

- Props: `{ amenities: Amenity[]; limit?: number }` (default `limit` is 10)
- State: none.
- Layout: a section with an `h2`, then a `ul` styled `grid grid-cols-1 gap-4 md:grid-cols-2`. Each item is a row of icon and label. Parent: `RoomPage` (left column).

**BookingCard**: shows the nightly price, takes a guest count and offers a reserve button.

- Props: `{ pricePerNight: number; rating: number; reviewCount: number; maxGuests: number }`
- State: `guests: number` (`useState(1)`) and `confirmed: boolean` (`useState(false)`). There is no booking backend; clicking reserve only shows a confirmation line. It is a client component.
- Layout: a card styled `rounded-xl border p-6 shadow-lg`, with a column inside: a row with "**$price** night" on the left and "★ rating" on the right, then `GuestCounter`, then a full-width accent button (`rounded-lg py-3`), then the line "You won't be charged yet". On mobile it sits inline after the amenities. From `md:` up it goes in the right column with `sticky top-24`. Parent: `RoomPage`. Child: `GuestCounter`.

**GuestCounter**: a − / + stepper for the number of guests, kept within limits.

- Props: `{ value: number; min?: number; max: number; onChange: (n: number) => void }` (default `min` is 1)
- State: none (controlled).
- Layout: a row with `items-center justify-between`: the "Guests" label, then a row of a round "−" button, the value (`aria-live="polite"`) and a round "+" button. Each button is disabled at its limit and has an `aria-label`. Parent: `BookingCard`.

Room component tree:

- `RoomPage` (`src/app/rooms/[id]/page.tsx`, client: `room`, `isLoading`; reads `id` with `useParams`)
  - `RoomSkeleton` (while loading)
  - "Room not found" message and a `Link` to `/catalog` (when there is no match)
  - otherwise:
    - `PhotoGallery` (client: `index`)
      - `BackButton` (as overlay, links to `/catalog`)
    - `RoomHeader`
    - body (one column on mobile, two from `md:` up)
      - left column
        - `HostInfo`
        - description `<p>`
        - `AmenitiesGrid`
      - right column
        - `BookingCard` (client: `guests`, `confirmed`)
          - `GuestCounter`
