# Elementum — React

A clean React conversion of the Elementum landing page.

## Getting Started

```bash
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Avatar.jsx          # Reusable circular avatar
│   ├── Header.jsx          # Nav with mobile hamburger
│   ├── Hero.jsx            # Hero section with avatar collage
│   ├── ProgressSections.jsx # Two feature rows (Tomorrow / See how)
│   ├── Offers.jsx          # Interactive offer selector
│   ├── Testimonials.jsx    # Customer quote with avatar ring
│   └── Newsletter.jsx      # Email signup + footer
├── data.js                 # Shared constants (NAV, PORTRAITS, OFFERS)
├── index.css               # CSS variables + utility classes
├── App.jsx                 # Page layout + state
└── main.jsx                # React entry point
```

## Tech Stack

- React 18
- Vite 5
- No UI library — plain inline styles + CSS variables
- Google Fonts: Archivo Black + Inter
