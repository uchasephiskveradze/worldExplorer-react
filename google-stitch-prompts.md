# World Explorer — Google Stitch Design Prompts

Use these prompts in Google Stitch to generate the visual design for the React final project app.

**Recommended order:** Run Prompt 0 first, then Prompts 1–8. Optional: Prompts 9–10 and Light mode variants.

---

## 0. Master Style Prompt

Run this first to establish the global visual language for all screens.

```
Design a modern travel / country discovery web app called "World Explorer".

Style:
- Clean, premium, minimal UI
- Soft gradients, rounded corners (12–20px), subtle shadows
- Primary accent: blue (#2563EB light / #3B82F6 dark)
- Secondary accent: cyan/teal
- Typography: modern sans-serif (Inter / SF Pro style)
- Plenty of whitespace, card-based layout
- Glassmorphism header with blur
- Smooth hover states, friendly but professional look

Theme:
- Dark mode first (background #0F172A, surfaces #1E293B)
- Also show how it looks in light mode (background #F4F7FB, white cards)

Responsive:
- Desktop 1440px primary
- Must work on tablet (768px) and mobile (375px)

Language:
- Georgian UI labels (მთავარი, აღმოაჩინე, ფავორიტები)
- Support KA/EN toggle and Dark/Light theme toggle in header

Do NOT use Bootstrap/Material look — custom, unique design.
```

---

## 1. Header + Footer (Global Layout)

```
Design a sticky top navigation bar and footer for "World Explorer" country discovery app.

Header (left to right):
- Logo: globe icon + text "World Explorer"
- Nav links: "მთავარი" (Home), "აღმოაჩინე" (Explore), "ფავორიტები" (Favorites) with small badge count "3"
- Right actions: language toggle button "KA", theme toggle sun/moon icon button
- Sticky, semi-transparent blurred background, bottom border
- Active nav link highlighted in primary blue

Footer:
- Simple, minimal
- Text: "World Explorer — React Final Project"
- Secondary muted text: "API: REST Countries"
- Full width, top border, centered or space-between layout

Dark theme. Desktop 1440px. Also show mobile version with stacked/wrapped navigation.
```

---

## 2. Home Page (`/`)

```
Design the Home page for "World Explorer" — a country discovery web app. Dark theme, desktop 1440px.

Sections top to bottom:

1) HERO SECTION
- Large headline in Georgian: "აღმოაჩინე მსოფლიო"
- Subtitle: "გაეცანი ქვეყნებს, მათ კულტურას, ენებს და ისტორიას ერთ ადგილას"
- Primary CTA button: "დაიწყე მოგზაურობა"
- Soft gradient hero background (blue/teal tones)
- On the right or below: 3 stat cards in a row:
  - "195" + label "ქვეყანა"
  - "5" + label "რეგიონი"
  - "∞" + label "აღმოჩენა"

2) FEATURED COUNTRIES
- Section title: "რჩეული ქვეყნები"
- Grid of 6 country cards (4 columns desktop, responsive)
- Each card: flag image top, heart favorite button top-right on flag, country name, region, population number, two buttons: "სწრაფი ნახვა" (ghost) and "დეტalები" (primary)

3) RECENT SEARCHES
- Section title: "ბოლო ძიებები"
- Horizontal pill/chip tags: Georgia, Japan, France, Brazil

Include header and footer. Modern card hover elevation. Clean spacing.
```

---

## 3. Explore Page (`/explore`)

```
Design the Explore / Catalog page for "World Explorer" country app. Dark theme, desktop 1440px.

Page content:
- Page title: "ქვეყნების კატალოგი"
- Subtitle: "195 შედეგი" (results count, muted text)

Filter bar (horizontal):
- Wide search input with placeholder "მოძებნე ქვეყანა..."
- Dropdown select on the right: "ყველა რეგიონი" with region options

Main content:
- Responsive grid of country cards (same design as home page)
- Show 8–12 cards with flags: Georgia, USA, Japan, France, Germany, Brazil, Australia, India
- Each card: flag, favorite heart icon, name, region, population, "სწრაფი ნახვა" + "დეტalები" buttons

Also design 3 empty/loading states as small variants:
- Loading: centered spinner + "იტვირთება..."
- No results: "შედეგი ვერ მოიძებნა"
- Error: red muted message "მონაცემების ჩატვირთვა ვერ მოხერხდა"

Include global header and footer. Search-focused, catalog/browse feel.
```

---

## 4. Country Detail Page (`/country/:code`)

```
Design a Country Detail page for "World Explorer" app. Dark theme, desktop 1440px.

Top:
- Back link: "← უკან"

Two-column layout (left visual, right info):

LEFT COLUMN:
- Large country flag card with rounded corners and shadow
- Small coat of arms below the flag (optional secondary image)

RIGHT COLUMN:
- Country name large: "Georgia"
- Official name smaller muted: "საქართველო"
- Favorite button with heart: "♡ ფავორიტებში"

Info grid (2 columns of stat cards):
- დედაქალაქი: Tbilisi
- რეგიონი: Asia
- ქვე-რეგიონი: Western Asia
- მოსახლეობა: 3,688,600
- ფართობი: 69,700 km²
- ენები: Georgian
- ვალუტები: Georgian Lari (GEL)
- დროის სარტყელი: UTC+04:00

Borders section:
- Title: "საზღვრები"
- Row of clickable chips: RU, TR, AM, AZ

Bottom primary button: "რუკაზე ნახვა"

Cards should feel like a dashboard. Include header/footer.
Mobile version: single column stack.
```

---

## 5. Favorites Page — Empty State

```
Design empty Favorites page for "World Explorer" app. Dark theme, desktop 1440px.

- Page title: "ჩემი ფავორიტები"
- Count: "0"

Center empty state card:
- Large outline heart icon
- Title: "ფავორიტები ცარიელია"
- Subtitle: "დაამატე ქვეყნები გულის ღილაკით"
- Primary button: "დაიწყე მოგზაურობა"

Include header (Favorites nav active) and footer. Calm, inviting empty state — not sad.
```

---

## 6. Favorites Page — Filled State

```
Design filled Favorites page for "World Explorer" app. Dark theme, desktop 1440px.

- Page title: "ჩემი ფავორიტები"
- Count: "4"

Vertical list of favorite country rows (not grid). Each row:
- Small flag thumbnail (left)
- Country name (clickable, bold) + region below (muted)
- "წაშლა" ghost button (right)

Example items:
- Georgia — Asia
- Japan — Asia
- France — Europe
- Brazil — Americas

Rows are card-like with subtle border, hover highlight.
Include header (Favorites active with badge) and footer.
```

---

## 7. Quick View Modal

```
Design a modal dialog overlay for "World Explorer" app — Quick View country popup. Dark theme.

Background: dimmed blurred overlay (60% black)

Centered modal card (max width ~480px):
- Header row: title "Georgia" + close X button
- Large flag image (rounded)
- Key-value rows with dividers:
  - დედაქალაქი: Tbilisi
  - რეგიონი: Asia
  - მოსახლეობა: 3,688,600
- Full-width primary button at bottom: "დეტalები"

Modal should have scale-in animation feel, elevated shadow, rounded 20px corners.
Show it over a blurred Explore page background.
```

---

## 8. 404 Page

```
Design a 404 Not Found page for "World Explorer" app. Dark theme, desktop 1440px, centered layout.

- Huge "404" in primary blue
- Text: "გვერდი ვერ მოიძებნა"
- Primary button: "მთავარზე დაბრუნება"

Minimal, centered vertically. Include header and footer.
Friendly but simple — no heavy illustration needed.
```

---

## 9. Toast Notification (Optional)

```
Design a small toast notification component for "World Explorer" app. Dark theme.

- Floating pill at bottom center of screen
- Text: "ფავორიტებში დაემატა"
- Subtle shadow, rounded full pill shape
- Surface color slightly elevated from background
- Show over a blurred page background

Also show variant: "ფავორიტებიდან წაიშალა"
Small, non-intrusive, auto-dismiss feel.
```

---

## 10. Country Card Component (Standalone)

```
Design a reusable Country Card component for "World Explorer" app. Dark theme.

Card structure:
- Top: 16:10 flag image area, rounded top corners
- Heart favorite button floating top-right on flag (outline heart, filled when active)
- Body padding:
  - Country name (bold)
  - Region (small muted text)
  - Population (accent color, bold)
  - Two buttons row: "სწრაფი ნახვა" (outline/ghost) + "დეტalები" (primary filled)

Show 3 variants side by side:
1) Default
2) Hover (elevated shadow, slight lift)
3) Favorited (red filled heart)

Rounded 12px card, border, subtle shadow. Export as component for grid reuse.
```

---

## Light Mode Variant (Add to any prompt)

Append this to any prompt when you need a light theme version:

```
Same design but light theme: white/light gray background (#F4F7FB), white cards, dark text (#1A2332), same blue primary accent.
```

---

## Usage Tips

1. Run **Prompt 0** first to lock in the design system.
2. Generate pages **1–8** one at a time.
3. If Stitch supports references, attach the previous screen and add: `Same style as previous screen.`
4. **Loading, Error, and Toast** states are optional — they can be styled in code if not generated.
5. After designs are ready, share screenshots or exports to integrate into the React project.

---

## Screen Checklist

| # | Screen | Route | Required |
|---|--------|-------|----------|
| 0 | Master style | — | Yes |
| 1 | Header + Footer | Global | Yes |
| 2 | Home | `/` | Yes |
| 3 | Explore | `/explore` | Yes |
| 4 | Country Detail | `/country/:code` | Yes |
| 5 | Favorites (empty) | `/favorites` | Yes |
| 6 | Favorites (filled) | `/favorites` | Yes |
| 7 | Quick View Modal | Overlay | Yes |
| 8 | 404 | `*` | Yes |
| 9 | Toast | Overlay | Optional |
| 10 | Country Card | Component | Optional |
