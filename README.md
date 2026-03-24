# ACOP Vita — Adarsh College of Pharmacy Website

Modern React + Vite rebuild of [acopvita.edu.in](https://www.acopvita.edu.in)

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open browser at http://localhost:5173
```

## Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
acop-vita/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx      # Sticky navbar with dropdowns
│   │   ├── Topbar.jsx      # Top contact bar
│   │   ├── Footer.jsx      # Full footer with links
│   │   └── UI.jsx          # Shared UI components
│   ├── pages/
│   │   ├── HomePage.jsx    # Full home page
│   │   └── InnerPages.jsx  # All 20+ inner pages
│   ├── App.jsx             # Router + page switching
│   ├── data.js             # All real image URLs + content
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
└── package.json
```

## Image Loading

All images are served via `images.weserv.nl` CORS proxy so that
photos from `acopvita.edu.in` load correctly in any browser.

Real image sources:
- Gallery: `acopvita.edu.in/assets/images/gallery/1-6.jpg`
- Events: `acopvita.edu.in/assets/images/events/`
- News: `manage.acopvita.edu.in/uploads/news_events/`
- Accreditations: `acopvita.edu.in/assets/images/img/Picture1-12.png`

## Pages Included

- Home (hero slider, news ticker, highlights, video tour, testimonials, news, map)
- About Trust / Institute / Founder / President / Exec Director / Principal / HOD
- D. Pharmacy / B. Pharmacy / M. Pharmacy
- Students / Startup & Innovation / Training & Placement / Alumni
- Governance / Approvals / Recruitment
- Contact Us (D.Pharm & B.Pharm)
- IQAC
- News & Events (all 10 real articles)
- Photo Gallery

## Tech Stack

- React 18
- Vite 5
- Pure CSS (no Tailwind, no UI library)
- Google Fonts: DM Sans + Playfair Display
