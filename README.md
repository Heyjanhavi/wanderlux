# Wanderlux — Luxury Travel Agency Website

A premium, fully responsive travel agency website built with pure HTML, CSS, and JavaScript. Designed with a luxury editorial aesthetic — deep navy, gold accents, Cormorant Garamond serif display font, and smooth animations.

---

## 🌍 Live Pages

| Page | File | Description |
|------|------|-------------|
| Home | `index.html` | Hero, search, destinations grid, packages preview, testimonials, CTA |
| About Us | `about.html` | Story, team, values, awards |
| Destinations | `destinations.html` | Filterable destination cards + photo gallery |
| Packages | `packages.html` | Package cards with pricing, tabbed filter, comparison table |
| Contact Us | `contact.html` | Validated contact form, FAQ accordion, office locations |

---

## 🚀 Features

### Core
- ✅ 5 complete pages with consistent nav + footer
- ✅ Fully responsive — mobile, tablet, desktop
- ✅ Navigation: fixed navbar with scroll effect, mobile hamburger menu
- ✅ Footer: links, social icons, newsletter signup

### Home Page
- ✅ Full-screen cinematic hero with parallax zoom animation
- ✅ Integrated search bar (destination, date, travellers)
- ✅ Animated counter stats (15,000+ travellers, 85+ destinations, etc.)
- ✅ 12-column masonry-style destinations grid
- ✅ Package cards with features and pricing
- ✅ Testimonials carousel with navigation dots
- ✅ Why Us section with icon cards
- ✅ Full-bleed CTA banner

### Destinations Page
- ✅ Filter by region: All / Asia / Europe / Pacific / Americas / Africa
- ✅ Responsive card grid with hover effects
- ✅ Photo gallery with lightbox viewer (click any image)

### Packages Page
- ✅ Category tab filter: Luxury / Cultural / Adventure / Wellness / Honeymoon
- ✅ Detailed package cards with spec tables, features, ratings
- ✅ Pricing comparison table

### Contact Page
- ✅ Full contact form with client-side validation
- ✅ Required field checking with inline error messages
- ✅ Email format validation
- ✅ Consent checkbox validation
- ✅ Success state after submission
- ✅ FAQ accordion section
- ✅ Office locations grid

### Design & UX
- ✅ Scroll-reveal animations on all sections
- ✅ Hover micro-interactions (destination cards, package cards, buttons)
- ✅ CSS custom properties for consistent theming
- ✅ Google Fonts: Cormorant Garamond + DM Sans
- ✅ Custom gold scrollbar

---

## 📁 File Structure

```
wanderlux/
├── index.html          — Home page
├── about.html          — About Us
├── destinations.html   — Destinations + Gallery
├── packages.html       — Travel Packages
├── contact.html        — Contact + FAQ
├── css/
│   └── style.css       — Complete design system + all styles
├── js/
│   ├── components.js   — Shared nav & footer (injected dynamically)
│   └── main.js         — All interactive functionality
└── README.md
```

---

## 🛠️ Tech Stack

- **HTML5** — Semantic markup
- **CSS3** — Custom properties, Grid, Flexbox, animations, `clamp()` for fluid typography
- **Vanilla JavaScript** — No frameworks or dependencies
- **Google Fonts** — Cormorant Garamond + DM Sans
- **Unsplash** — High-quality travel imagery (CDN, no download required)

---

## 🌐 Deployment

### Netlify (Recommended)
1. Drag and drop the `wanderlux/` folder to [netlify.com/drop](https://app.netlify.com/drop)
2. Your site is live instantly with a free URL

### GitHub Pages
1. Push to a GitHub repository
2. Go to **Settings → Pages**
3. Set source to `main` branch, root folder
4. Your site will be at `https://yourusername.github.io/wanderlux/`

### Local Preview
Simply open `index.html` in any modern browser — no build step or server required.

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Primary Navy | `#0a0f1e` |
| Gold Accent | `#c9a84c` |
| Gold Light | `#e4c87a` |
| Cream Text | `#faf7f0` |
| Muted Text | `#8a95aa` |
| Display Font | Cormorant Garamond |
| Body Font | DM Sans |

---

## 📱 Responsive Breakpoints

| Breakpoint | Layout |
|------------|--------|
| `< 480px` | Single column, stacked CTAs |
| `< 768px` | Mobile nav (hamburger), single column cards |
| `< 900px` | 2-column grid, stacked about/contact sections |
| `< 1100px` | Condensed destinations grid |
| `≥ 1100px` | Full desktop layout |

---

## ✍️ Author

**Wanderlux** — Built as a web development assignment project.  
Design: Luxury editorial aesthetic with a dark navy + gold palette.

---

*All images sourced from [Unsplash](https://unsplash.com) under the Unsplash License.*
