# World Explorer

A responsive country discovery app built with **React** and **TypeScript**. Browse 250+ countries, search by region, view details on an interactive map, and save favorites.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![SCSS](https://img.shields.io/badge/SCSS-Sass-CC6699?logo=sass&logoColor=white)

<p align="center">
  <img src="docs/screenshots/home-desktop.png" alt="World Explorer — Home" width="900" />
</p>

## Features

- **5 pages:** Home, Explore, Country Detail, Favorites, 404
- Search & filter · Quick View modal · Leaflet map
- Dark / Light theme · Georgian & English UI
- `localStorage` (theme, language, favorites) · `sessionStorage` (recent searches)
- Fully responsive — desktop nav + mobile bottom tabs

## Tech Stack

React 19 · TypeScript · Vite · React Router · Axios · SCSS · Leaflet · Context API · Custom Hooks · Material Symbols

## Pages & Screenshots

<table>
  <tr>
    <td align="center"><strong>Home</strong></td>
    <td align="center"><strong>Mobile</strong></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/home-desktop.png" alt="Home desktop" width="100%" /></td>
    <td><img src="docs/screenshots/home-mobile.png" alt="Home mobile" width="100%" /></td>
  </tr>
</table>

<table>
  <tr>
    <td align="center"><strong>Explore</strong></td>
    <td align="center"><strong>Explore mobile</strong></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/explore-desktop.png" alt="Explore desktop" width="100%" /></td>
    <td><img src="docs/screenshots/explore-mobile.png" alt="Explore mobile" width="100%" /></td>
  </tr>
</table>

<table>
  <tr>
    <td align="center"><strong>Country detail</strong></td>
    <td align="center"><strong>Map</strong></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/country-detail.png" alt="Country detail" width="100%" /></td>
    <td><img src="docs/screenshots/country-map.png" alt="Country map" width="100%" /></td>
  </tr>
</table>

<table>
  <tr>
    <td align="center"><strong>Favorites</strong></td>
    <td align="center"><strong>Quick View</strong></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/favorites.png" alt="Favorites" width="100%" /></td>
    <td><img src="docs/screenshots/modal-quick-view.png" alt="Quick view modal" width="100%" /></td>
  </tr>
</table>

## Getting Started

**Requirements:** Node.js 18+

```bash
git clone https://github.com/your-username/world-explorer.git
cd world-explorer
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

| Command | Description |
|---------|-------------|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run preview` | Preview build |

## API Sources

| Source | Data |
|--------|------|
| [world-countries](https://www.npmjs.com/package/world-countries) (jsDelivr) | Countries, borders, languages |
| [CountriesNow](https://countriesnow.space) | Population |
| [FlagCDN](https://flagcdn.com) | Flags |
| [OpenStreetMap](https://www.openstreetmap.org) | Map tiles |
| `i18n-iso-countries` | Georgian country names |

Data layer: `src/api/countriesApi.ts` (Axios + in-memory cache)

## Project Structure

```
src/
├── api/          # Axios & data fetching
├── components/   # UI (layout, countries, common)
├── contexts/     # Theme, language, favorites
├── hooks/        # localStorage, sessionStorage, debounce
├── i18n/         # KA / EN translations
├── pages/        # Route pages
├── styles/       # SCSS variables, mixins, global
├── types/        # TypeScript interfaces
└── utils/        # Formatters, country names
```

## Course Requirements

| Required | Implemented |
|----------|-------------|
| React + Hooks | Functional components, Context, custom hooks |
| React Router | 5 routes with nested layout |
| Axios API | `countriesApi.ts` |
| localStorage / sessionStorage | Theme, language, favorites, recent searches |
| Responsive + modals | Mobile/desktop layouts, Modal, Toast |
| **Bonus:** SCSS, TypeScript, Dark/Light, i18n (KA/EN), Leaflet map |

## Author

**Your Name** — React Final Project (educational use)
