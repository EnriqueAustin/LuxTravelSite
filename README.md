# Aurora Luxe Travel

A production-ready, visually stunning single-page website for **Aurora Luxe Travel** — a fictional ultra-premium, concierge-level travel brand.

Built with **Next.js**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

---

## Features

- **Futuristic luxury design** — dark mode, glassmorphism, neon gradients, animated aurora blobs, conic-border animations
- **Fully responsive** — mobile-first, beautiful on iPhone through 4K desktop
- **8 polished sections** — Navbar, Hero, Destinations, Experiences, Membership, Testimonials, Concierge Form, Footer
- **Micro-interactions** — hover shimmer, card tilt, scroll-reveal, animated borders, glow effects
- **Destination detail modals** — click any destination card for rich details
- **Client-side form validation** — with tasteful toast notification on submit
- **Active section highlighting** in navbar while scrolling
- **Floating mobile CTA** — appears on scroll, hides near contact form
- **SEO optimised** — metadata, OpenGraph, semantic HTML, aria labels
- **Accessibility** — keyboard navigation, focus states, ARIA labels, contrast ratios

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Tech Stack

| Technology     | Purpose                          |
| -------------- | -------------------------------- |
| Next.js 15     | React framework, App Router      |
| TypeScript     | Type safety                      |
| Tailwind CSS 4 | Utility-first styling            |
| Framer Motion  | Scroll & entrance animations     |
| next/image     | Optimised remote image loading   |

## Image Credits

All images are sourced from [Unsplash](https://unsplash.com) and used under the [Unsplash License](https://unsplash.com/license) (free to use). No API key required — images are loaded via direct URLs.

Photographers are credited through the Unsplash platform. See the footer of the site for the attribution note.

## Project Structure

```
src/
├── app/
│   ├── globals.css       # Design system, animations, utilities
│   ├── icon.svg          # Favicon
│   ├── layout.tsx        # Root layout with SEO metadata
│   └── page.tsx          # Main page (all sections)
├── components/
│   ├── Navbar.tsx         # Sticky glass navbar
│   ├── Hero.tsx           # Full-viewport hero
│   ├── DestinationGrid.tsx # 6-card grid + detail modal
│   ├── ExperienceList.tsx  # Alternating experience layout
│   ├── Tiers.tsx          # 3 membership tiers
│   ├── Testimonials.tsx   # Cards + mobile carousel
│   ├── ConciergeForm.tsx  # Validated contact form
│   ├── Footer.tsx         # Minimal premium footer
│   ├── FloatingCTA.tsx    # Mobile floating button
│   └── ui/
│       ├── SectionReveal.tsx # Scroll-triggered animation
│       └── Toast.tsx       # Success notification
├── data/                  # Mock data (typed)
├── lib/                   # Utilities
└── types/                 # TypeScript interfaces
```

## License

This is a fictional brand created for demonstration purposes. All code is provided as-is.
