# CineList 🎬

CineList is a movie discovery and watchlist app built with **Next.js** for the CPAN 144 Group Project.
Users can browse movies, search and filter them, save them to a personal watchlist, mark them as watched and give them a star rating.
It also has a bonus **Football Stadiums** page that plays each club's anthem when you hover over a stadium.

**Team:** Michael, Andre, Matheus, Oluwapelumi

---

## Phase 1 – what's included

| Requirement | Where it is |
|---|---|
| Next.js project setup | App Router project (`app/` folder) |
| Separate folders for components, pages and assets | `components/`, `app/` (pages), `public/` (assets), `data/` (sample data) |
| Navigation between pages | `components/Navbar.js` uses Next.js `<Link>` and highlights the active page |
| At least 3 primary components | `Navbar`, `Footer`, `MovieCard`, `SearchBar`, `Poster`, `StarRating`, `MoviePicker`, `StadiumCard`, `AppShell` |
| React state + props | See **State management** below |
| Lifted state | Watchlist lives in `AppShell` (rendered by the root layout); filter state lives in the Movies page |
| At least 3 routed pages | `/`, `/movies`, `/watchlist`, `/stadiums`, `/about` |
| Interactive component on every page | See **Pages** below |
| Consistent styling | Shared colour/typography variables in `app/globals.css`; CSS Modules per component |
| Responsive design | Mobile hamburger menu, grids that collapse to 1–2 columns, media queries in every module |

## Pages

| Route | Content | Interactive component |
|---|---|---|
| `/` Home | Hero, top-rated movies, feature list | **MoviePicker** – "Pick for me" chooses a random movie you can add to your watchlist |
| `/movies` | All movies in a grid | **SearchBar** – live search, genre filter chips, sort menu; **Add to watchlist** buttons |
| `/watchlist` | Your saved movies | Mark as watched, 1–5 **StarRating**, remove, All / To watch / Watched tabs, progress bar |
| `/stadiums` | Football stadiums (bonus feature) | Hover/tap a **StadiumCard** to play the club anthem; sound on/off switch |
| `/about` | Team, tech stack, FAQ | FAQ accordion (one answer open at a time) |

## State management

- **Lifted to the layout:** `components/AppShell.js` is rendered inside `app/layout.js`, so it stays mounted across pages. It owns the `watchlist` state and the functions that change it (`toggleWatchlist`, `toggleWatched`, `rateMovie`, `clearWatchlist`).
  - `Navbar` receives `watchlistCount` as a **prop** (shows the red badge).
  - `Footer` receives `total` and `watched` as **props**.
  - Pages read the same state through the `useWatchlist()` hook.
  - The list is saved to `localStorage` so it survives a refresh.
- **Lifted to a page:** `app/movies/page.js` owns `query`, `genre` and `sort`. It passes the values *and* the setter functions to `SearchBar` as props, then uses them to filter the movies passed to each `MovieCard`.
- **Lifted to a page:** `app/stadiums/page.js` owns `soundOn` and `activeId`, so only one anthem plays at a time.
- **Local UI state:** `Navbar` (mobile menu open), `StarRating` (hover preview), `MoviePicker` (current pick), About page (open FAQ), Watchlist page (active tab).

## Folder structure

```
cinelist/
├── app/                      # Pages (Next.js App Router)
│   ├── layout.js             # Root layout – wraps every page in AppShell
│   ├── globals.css           # Shared colours, fonts, buttons
│   ├── page.js               # Home  (/)
│   ├── movies/page.js        # Movies (/movies)
│   ├── watchlist/page.js     # Watchlist (/watchlist)
│   ├── stadiums/page.js      # Stadiums (/stadiums)
│   └── about/page.js         # About (/about)
├── components/               # Reusable components (+ matching .module.css)
│   ├── AppShell.js           # Holds shared watchlist state
│   ├── Navbar.js
│   ├── Footer.js
│   ├── MovieCard.js
│   ├── MoviePicker.js
│   ├── Poster.js
│   ├── SearchBar.js
│   ├── StarRating.js
│   └── StadiumCard.js
├── data/
│   ├── movies.js             # Sample movie data
│   └── stadiums.js           # Stadium + anthem data
├── public/                   # Static assets
│   ├── stadiums/             # Stadium photos (e.g. real-madrid.jpg)
│   └── audio/                # Anthem clips (e.g. real-madrid.mp3)
└── docs/screenshots/         # Screenshots for submission
```

## Running the project

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Adding stadium photos and anthems

Put files in `public/stadiums/` and `public/audio/` using the names in `data/stadiums.js`
(for example `real-madrid.jpg` and `real-madrid.mp3`). Only use images and audio you are allowed to use.
Until a file is added, the card shows a club-colour panel and "Anthem file not added yet".

## Screenshots

| Home | Home – movie picker |
|---|---|
| ![Home](docs/screenshots/01-home.png) | ![Picker](docs/screenshots/02-home-picker-interactive.png) |

| Movies | Movies – search & filter |
|---|---|
| ![Movies](docs/screenshots/03-movies.png) | ![Filtered](docs/screenshots/04-movies-filtered-interactive.png) |

| Watchlist | Stadiums |
|---|---|
| ![Watchlist](docs/screenshots/05-watchlist-interactive.png) | ![Stadiums](docs/screenshots/06-stadiums-interactive.png) |

| About | Mobile |
|---|---|
| ![About](docs/screenshots/07-about-interactive.png) | ![Mobile menu](docs/screenshots/09-mobile-menu-open.png) |

## Coming in later phases

- Live movie data from an external API
- Movie detail pages (dynamic routes)
- More ways to organise lists
