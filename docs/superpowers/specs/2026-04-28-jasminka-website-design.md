# Jasminka Shiatsu Website — Design Specification

**Date:** 2026-04-28
**Framework:** Astro 6 + Tailwind CSS
**Approach:** Hybrid — Stitch HTML for structural reference, clean Astro + Tailwind implementation using design tokens

---

## 1. Overview

Single-page bilingual website for Jasminka, a shiatsu practitioner in Zagreb, Croatia. Mobile-first design faithful to 4 Google Stitch prototypes. All sections live on one scrollable Home page with smooth anchor navigation.

**Goals:**
- Convert visitors into consultation/treatment bookings
- Build trust through personal story, educational content, and service clarity
- Serve both Croatian (primary) and English (secondary) audiences

---

## 2. Project Structure

```
src/
├── i18n/
│   ├── index.ts          # i18n config, getLangFromUrl, useTranslations
│   ├── hr.ts             # Croatian translations
│   └── en.ts             # English translations
├── layouts/
│   └── Layout.astro      # Base HTML shell (lang, meta, fonts, global styles)
├── components/
│   ├── Header.astro      # Nav bar + language toggle + mobile menu
│   ├── Hero.astro        # Hero section with CTA
│   ├── AboutShiatsu.astro # What is Shiatsu, How it works, For whom
│   ├── AboutMe.astro     # Personal story / transformation narrative
│   ├── Problems.astro    # "Shiatsu može pružiti podršku kod…" list
│   ├── Services.astro    # Pricing cards / treatment packages
│   ├── FAQ.astro         # Accordion-style Q&A
│   ├── Contact.astro     # Form + WhatsApp/phone/email/Instagram links
│   └── Footer.astro      # Copyright, social links, back-to-top
├── pages/
│   ├── index.astro       # Croatian (default, lang="hr")
│   └── en/
│       └── index.astro   # English (lang="en")
└── styles/
    └── global.css        # Tailwind directives + custom properties from Stitch tokens
```

---

## 3. Design Tokens

### Colors (from Stitch design system)

| Token | Hex | Tailwind Name | Usage |
|-------|-----|---------------|-------|
| Surface | `#fbf9f4` | `surface` | Page background |
| Surface Dim | `#dbdad5` | `surface-dim` | Subtle background shifts |
| Surface Container | `#f0eee9` | `surface-container` | Card backgrounds |
| Surface Container High | `#eae8e3` | `surface-container-high` | Elevated surfaces |
| Primary (Sage) | `#585e4d` | `sage` | Primary actions, key brand moments |
| Primary Container | `#707765` | `sage-container` | Hover states |
| Secondary (Beige) | `#6b5c4c` | `warm-beige` | Secondary elements |
| Secondary Container | `#f4dfcb` | `warm-beige-container` | Warm backgrounds |
| Tertiary (Gold) | `#725737` | `muted-gold` | Premium highlights, borders |
| Tertiary Container | `#8c6f4d` | `muted-gold-container` | Hover accents |
| On Surface | `#1b1c19` | `on-surface` | Main text (charcoal-olive, never pure black) |
| On Surface Variant | `#454840` | `on-surface-variant` | Secondary text |
| Outline | `#767870` | `outline` | Borders, dividers |
| Outline Variant | `#c6c7be` | `outline-variant` | Subtle borders |
| Error | `#ba1a1a` | `error` | Form validation errors |

### Typography

| Level | Font | Size | Weight | Line Height | Letter Spacing |
|-------|------|------|--------|-------------|----------------|
| headline-xl | Noto Serif | 48px | 400 | 1.2 | -0.02em |
| headline-lg | Noto Serif | 36px | 400 | 1.3 | — |
| headline-md | Noto Serif | 24px | 500 | 1.4 | — |
| body-lg | Manrope | 18px | 400 | 1.6 | — |
| body-md | Manrope | 16px | 400 | 1.6 | — |
| label-sm | Manrope | 12px | 600 | 1.2 | 0.05em |

### Spacing

| Token | Value |
|-------|-------|
| Base unit | 8px |
| Container max | 1200px |
| Gutter | 24px |
| Section padding | 120px vertical |
| Stack sm | 16px |
| Stack md | 32px |
| Stack lg | 64px |

### Border Radii

- `sm`: 0.25rem
- `default`: 0.5rem
- `md`: 0.75rem
- `lg`: 1rem
- `xl`: 1.5rem
- `full`: 9999px (pills only)

---

## 4. Component Architecture

### 4.1 Header (`Header.astro`)

- Fixed/sticky top bar
- Transparent background → solid `surface` on scroll (via IntersectionObserver)
- Left: "Jasminka" brand name in Noto Serif
- Right: Horizontal nav links (desktop) / Hamburger menu (mobile)
- Language toggle (HR | EN) — active language underlined
- Nav items: O Shiatsu, O Meni, Usluge, FAQ, Kontakt
- Mobile: overlay menu, pure vanilla JS toggle
- Smooth scroll anchor links to `#about-shiatsu`, `#about-me`, `#services`, `#faq`, `#contact`

### 4.2 Hero (`Hero.astro`)

**Stitch reference:** Screen `61cf5b09` (Home)

- Full-width section with placeholder hero image
- Headline: "Vrati se svom tijelu. Oslobodi stres, napetost i iscrpljenost kroz Shiatsu."
- Subheadline: "Holistički tretmani za fizičku, emocionalnu i energetsku ravnotežu u Zagrebu."
- Two CTA buttons: "Rezerviraj tretman" (primary/sage) + "Besplatne konzultacije" (ghost/gold border)
- CTA anchors link to `#contact`

### 4.3 About Shiatsu (`AboutShiatsu.astro`)

**Stitch reference:** Screen `61cf5b09` (Home, lower section)

- Three scannable blocks with icons: "Što je Shiatsu?", "Kako djeluje?", "Za koga je?"
- Soft illustration or icon for each block
- Section ID: `#about-shiatsu`

### 4.4 About Me (`AboutMe.astro`)

**Stitch reference:** Screen `9395316b` (O meni / About Me)

- Core narrative: "Od korporativne iscrpljenosti do rada koji iscjeljuje."
- 20 years office burnout → personal healing journey → training credibility
- Placeholder portrait image
- Warm, personal tone — not clinical
- Section ID: `#about-me`

### 4.5 Problems (`Problems.astro`)

**Stitch reference:** Screen `61cf5b09` (Home, problems/benefits section)

- Heading: "Shiatsu može pružiti podršku kod:"
- Icon list: Burnout, Nesanica, Bolovi u leđima i vratu, Anksioznost, Hormonalna ravnoteža, Probavne tegobe, Oporavak i prevencija
- Content rule: always "može pružiti podršku kod…" — never "liječi" or "pomaže kod…"

### 4.6 Services (`Services.astro`)

**Stitch reference:** Screen `b74f06f3` (Usluge i Cijene)

- Pricing cards:
  - 60 min Shiatsu — 35€
  - Paket 5 tretmana — 150€
  - 30 min tretman — 20€
  - Facial rejuvenation shiatsu
- Student and pensioner discounts noted
- First session guidance callout
- Cards use `surface-container` background with ambient shadow on hover
- Section ID: `#services`

### 4.7 FAQ (`FAQ.astro`)

**Source:** Content from PROJECT.md (no dedicated Stitch screen)

- Accordion-style Q&A
- Questions:
  - Kako izgleda tretman?
  - Što obući?
  - Koliko tretmana trebam?
  - Je li bolno?
  - Tko može primiti Shiatsu?
- ARIA expanded/controls for accessibility
- Section ID: `#faq`

### 4.8 Contact (`Contact.astro`)

**Stitch reference:** Screen `f8e53d8f` (Kontakt / Booking)

- Contact form fields: Name, Email, Phone (optional), Message, preferred treatment type (dropdown)
- Form action: `mailto:` with `enctype="text/plain"` for v1 (no backend required). Can be upgraded to Formspree/Netlify Forms later.
- HTML5 native validation + Tailwind focus states (sage glow)
- Success state: inline thank-you message
- Direct contact links: WhatsApp, Phone, Email, Instagram
- Google Maps embed or static map image
- Section ID: `#contact`

### 4.9 Footer (`Footer.astro`)

- Copyright notice
- Social links (Instagram, WhatsApp)
- Back-to-top link
- Bilingual content

---

## 5. i18n Strategy

**Routing:**
- `/` → Croatian (default)
- `/en/` → English
- `hreflang` alternate links for SEO

**Implementation:**
- `src/i18n/hr.ts` and `src/i18n/en.ts` — each exports a flat object keyed by section
- `src/i18n/index.ts` — `getLangFromUrl()` and `useTranslations(lang)` helpers
- All visible text comes from translation files — no hardcoded strings in components
- Content follows AGENTS.md rule: "može pružiti podršku kod…" not "liječi"

**Language toggle:**
- Minimalist text switch (HR | EN) in Header
- Links to the corresponding language route

---

## 6. Technical Details

### Dependencies to add

- `@astrojs/tailwind` — Tailwind CSS integration
- `tailwindcss` — Utility-first CSS
- `@astrojs/sitemap` — Sitemap generation

### Fonts

- Google Fonts loaded via `<link>` tags in Layout.astro:
  - Noto Serif (400, 500)
  - Manrope (400, 600)
- Font `display=swap` for performance

### Animations

- CSS-only transitions (no JS animation library)
- Subtle fade-in on scroll using `IntersectionObserver` (adds `.visible` class)
- `prefers-reduced-motion` media query: sets `animation: none`, `transition: none`, and skips IntersectionObserver fade-ins entirely

### Accessibility (WCAG AA)

- Semantic HTML: `<nav>`, `<main>`, `<section>`, `<article>`
- Skip-to-content link
- Descriptive `alt` text on all images
- Color contrast verified against Stitch palette
- Focus-visible outlines on all interactive elements
- FAQ accordion: proper ARIA attributes (`aria-expanded`, `aria-controls`)

### SEO

- Per-language `<title>` and `<meta description>` in Layout
- Open Graph tags
- `hreflang` alternate links
- Structured data: LocalBusiness + Person JSON-LD schema
- Auto-generated sitemap via `@astrojs/sitemap`

### Images

- Placeholder images (Unsplash/stock) for initial build
- Image slots defined with exact dimensions for future photo swap
- Astro `<Image>` component for optimization

---

## 7. Stitch Screen Reference

| Screen | ID | Maps To |
|--------|----|---------|
| Home - Shiatsu Zagreb | `61cf5b09d308466a944693baaebb9dd0` | Hero + AboutShiatsu + Problems |
| O meni / About Me | `9395316b12de43628d2b6ad05d803760` | AboutMe |
| Usluge i Cijene | `b74f06f3402a4f60b10e85b98313f382` | Services |
| Kontakt / Booking | `f8e53d8f8286444f999d0e92f9325698` | Contact |

All screens are mobile (780px width) from Stitch project `1165762028820005265`.

---

## 8. Content Rules

- Avoid medical claims. Use "može pružiti podršku kod…" not "liječi" or "pomaže kod…"
- Croatian is the primary language; English is secondary
- Tone: warm, personal, empathetic — not clinical
- Never use pure black (`#000000`) — use `on-surface` (`#1b1c19`)
- Section dividers use soft background color shifts, never hard lines
