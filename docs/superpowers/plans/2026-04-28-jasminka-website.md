# Jasminka Shiatsu Website — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a single-page bilingual shiatsu practitioner website (Croatian + English) faithful to 4 Google Stitch prototypes.

**Architecture:** Astro 6 static site with Tailwind CSS. Single-page with scrollable sections. i18n via translation files with two routes (`/` for HR, `/en/` for EN). Mobile-first from Stitch prototypes, desktop breakpoints added after. Hybrid approach: Stitch HTML for structural reference, clean Astro + Tailwind implementation.

**Tech Stack:** Astro 6, Tailwind CSS, TypeScript, Google Fonts (Noto Serif, Manrope), Material Symbols icons

**Stitch Reference Files:** `docs/stitch-reference/` contains the original HTML for each screen.

---

## File Structure

```
src/
├── i18n/
│   ├── index.ts              # getLangFromUrl(), useTranslations() helpers
│   ├── hr.ts                 # Croatian translation object
│   └── en.ts                 # English translation object
├── layouts/
│   └── Layout.astro          # Base HTML: lang, meta, fonts, global CSS
├── components/
│   ├── Header.astro          # Fixed nav + language toggle + mobile menu
│   ├── Hero.astro            # Hero section with CTA buttons
│   ├── AboutShiatsu.astro    # What is Shiatsu + image
│   ├── Benefits.astro        # 3-card benefits grid (Stress, Pain, Insomnia)
│   ├── VisualInterlude.astro # Full-width quote over image
│   ├── AboutMe.astro         # Personal story + bento transformation grid
│   ├── Services.astro        # Pricing bento grid + conditions icons + testimonial
│   ├── FAQ.astro             # Accordion Q&A
│   ├── Contact.astro         # Form + direct contact cards + map + Instagram
│   ├── Footer.astro          # 3-column footer + bottom mobile nav
│   └── MobileNav.astro       # Fixed bottom nav bar (mobile only)
├── pages/
│   ├── index.astro           # Croatian (lang="hr")
│   └── en/
│       └── index.astro       # English (lang="en")
└── styles/
    └── global.css            # Tailwind directives + custom utilities
```

---

### Task 1: Project Setup & Tailwind Configuration

**Files:**
- Modify: `package.json`
- Create: `tailwind.config.mjs`
- Create: `src/styles/global.css`
- Modify: `astro.config.mjs`

- [ ] **Step 1: Install dependencies**

```bash
pnpm dlx astro add tailwind sitemap --yes
```

Expected: `@astrojs/tailwind`, `tailwindcss`, `@astrojs/sitemap` added to dependencies.

- [ ] **Step 2: Configure `tailwind.config.mjs` with Stitch design tokens**

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        surface: '#fbf9f4',
        'surface-dim': '#dbdad5',
        'surface-container': '#f0eee9',
        'surface-container-low': '#f5f3ee',
        'surface-container-high': '#eae8e3',
        'surface-container-highest': '#e4e2dd',
        'surface-container-lowest': '#ffffff',
        'surface-bright': '#fbf9f4',
        'surface-variant': '#e4e2dd',
        'surface-tint': '#5a614f',
        primary: '#585e4d',
        'primary-container': '#707765',
        'primary-fixed': '#dee5cf',
        'primary-fixed-dim': '#c2c9b4',
        secondary: '#6b5c4c',
        'secondary-container': '#f4dfcb',
        'secondary-fixed': '#f4dfcb',
        'secondary-fixed-dim': '#d7c3b0',
        tertiary: '#725737',
        'tertiary-container': '#8c6f4d',
        'tertiary-fixed': '#ffddb7',
        'tertiary-fixed-dim': '#e4c199',
        'on-surface': '#1b1c19',
        'on-surface-variant': '#454840',
        'on-primary': '#ffffff',
        'on-primary-container': '#f9ffea',
        'on-primary-fixed': '#171d10',
        'on-primary-fixed-variant': '#424939',
        'on-secondary': '#ffffff',
        'on-secondary-container': '#716252',
        'on-secondary-fixed': '#241a0e',
        'on-secondary-fixed-variant': '#524436',
        'on-tertiary': '#ffffff',
        'on-tertiary-container': '#fffbff',
        'on-tertiary-fixed': '#2a1801',
        'on-tertiary-fixed-variant': '#5a4224',
        'inverse-surface': '#30312e',
        'inverse-on-surface': '#f2f1ec',
        'inverse-primary': '#c2c9b4',
        'on-background': '#1b1c19',
        outline: '#767870',
        'outline-variant': '#c6c7be',
        error: '#ba1a1a',
        'error-container': '#ffdad6',
        'on-error': '#ffffff',
        'on-error-container': '#93000a',
        background: '#fbf9f4',
      },
      fontFamily: {
        'headline-xl': ['Noto Serif', 'serif'],
        'headline-lg': ['Noto Serif', 'serif'],
        'headline-md': ['Noto Serif', 'serif'],
        'body-lg': ['Manrope', 'sans-serif'],
        'body-md': ['Manrope', 'sans-serif'],
        'label-sm': ['Manrope', 'sans-serif'],
      },
      fontSize: {
        'headline-xl': ['48px', { lineHeight: '1.2', letterSpacing: '-0.02em', fontWeight: '400' }],
        'headline-lg': ['36px', { lineHeight: '1.3', fontWeight: '400' }],
        'headline-md': ['24px', { lineHeight: '1.4', fontWeight: '500' }],
        'body-lg': ['18px', { lineHeight: '1.6', fontWeight: '400' }],
        'body-md': ['16px', { lineHeight: '1.6', fontWeight: '400' }],
        'label-sm': ['12px', { lineHeight: '1.2', letterSpacing: '0.05em', fontWeight: '600' }],
      },
      spacing: {
        'unit': '8px',
        'stack-sm': '16px',
        'stack-md': '32px',
        'stack-lg': '64px',
        'section-padding': '120px',
        'container-max': '1200px',
        'gutter': '24px',
      },
      borderRadius: {
        DEFAULT: '0.25rem',
        lg: '0.5rem',
        xl: '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
        full: '9999px',
      },
    },
  },
  plugins: [],
}
```

- [ ] **Step 3: Create `src/styles/global.css`**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  html {
    scroll-behavior: smooth;
  }
  body {
    min-height: max(884px, 100dvh);
  }
  ::selection {
    background-color: #dee5cf;
    color: #171d10;
  }
}

@layer utilities {
  .organic-shape {
    border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
  }
}

@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
  }
}
```

- [ ] **Step 4: Update `astro.config.mjs`**

```js
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://shiatsuzagreb.hr',
  integrations: [
    tailwind(),
    sitemap({
      i18n: {
        defaultLocale: 'hr',
        locales: { hr: 'hr-HR', en: 'en' },
      },
    }),
  ],
  i18n: {
    defaultLocale: 'hr',
    locales: ['hr', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
```

- [ ] **Step 5: Verify dev server starts**

Run: `pnpm run dev`
Expected: Server starts on `localhost:4321` without errors.

- [ ] **Step 6: Commit**

```bash
git add -A && git commit -m "feat: project setup with Tailwind config and Astro i18n"
```

---

### Task 2: i18n Translation Files

**Files:**
- Create: `src/i18n/hr.ts`
- Create: `src/i18n/en.ts`
- Create: `src/i18n/index.ts`

- [ ] **Step 1: Create `src/i18n/hr.ts`**

This file contains all Croatian UI strings. Key structure:

```ts
const hr = {
  meta: {
    title: 'Shiatsu Zagreb | Od burnouta do ravnoteže',
    description: 'Holistički shiatsu tretmani za fizičku, emocionalnu i energetsku ravnotežu u Zagrebu.',
  },
  nav: {
    home: 'Početna',
    about: 'Shiatsu',
    treatments: 'Tretmani',
    contact: 'Kontakt',
    book: 'Rezerviraj',
    location: 'Lokacija',
  },
  hero: {
    welcome: 'DOBRODOŠLI',
    headline: 'Od burnouta do ravnoteže kroz Shiatsu.',
    subheadline: 'Pronađite mir u samom srcu Zagreba. Tradicionalna japanska vještina dodira za vašu modernu ravnotežu.',
    ctaBook: 'Rezerviraj tretman',
    ctaLearn: 'Saznaj više',
  },
  aboutShiatsu: {
    label: 'ŠTO JE SHIATSU',
    headline: 'Što je Shiatsu?',
    quote: '"Liječenje dodirom koje sluša."',
    description: 'Shiatsu je holistička metoda koja potječe iz Japana, a temelji se na principima tradicionalne kineske medicine. Kroz nježan pritisak palčevima, dlanovima i laktovima, potičemo prirodnu sposobnost tijela na samoiscijeljenje.',
  },
  benefits: {
    headline: 'Dobrobiti tretmana',
    subtitle: 'Put do cjelovitog zdravlja',
    stress: { title: 'Stres i tjeskoba', description: 'Otpuštanje nakupljene napetosti i smirenje živčanog sustava.' },
    pain: { title: 'Bolovi u leđima', description: 'Ublažavanje kroničnih bolova u vratu, ramenima i kralježnici.' },
    insomnia: { title: 'Nesanica', description: 'Poboljšanje kvalitete sna i duboka relaksacija cijelog tijela.' },
  },
  interlude: {
    quote: '"U tišini dodira, tijelo pronalazi svoj vlastiti glas."',
    attribution: 'U TIŠINI DODIRA, TIJELO PRONALAZI SVOJ VLASTITI GLAS',
  },
  aboutMe: {
    label: 'MOJA PRIČA',
    headline: 'Put od nemira do prisutnosti.',
    quote: '"Shiatsu nije samo tehnika; to je dijalog dodirom koji vraća tijelo u stanje prirodne ravnoteže."',
    story1: 'Dugi niz godina provela sam u korporativnom svijetu, ignorirajući tihe signale koje mi je tijelo slalo. Izgaranje (burnout) nije došlo odjednom; bio je to polagani proces gubitka veze sa sobom, sve dok se tijelo jednostavno nije ugasilo.',
    discovery: {
      headline: 'Otkrivanje Shiatsua',
      description: 'Moj put iscjeljenja počeo je prvim Shiatsu tretmanom. Prvi put nakon mnogo godina, osjetila sam duboku tišinu unutar sebe. Taj trenutak prisutnosti promijenio je moju karijeru i životnu filozofiju.',
      hours: '500+',
      hoursLabel: 'Sati edukacije',
      years: '8 god.',
      yearsLabel: 'Iskustva',
    },
    philosophy: {
      headline: 'Filozofija prisutnosti',
      description: 'Vjerujem da iscjeljenje počinje onog trenutka kada prestanemo bježati od sebe i dopustimo dodir koji sluša.',
    },
    grounding: {
      headline: 'Zemljana Energija',
      description: 'Moj pristup je profesionalan, ali duboko suosjećajan. Fokusiram se na uzemljenje – pomažem klijentima da ponovno osjete čvrsto tlo pod nogama, smanjujući buku modernog života.',
    },
    closingQuote: 'Iscjeljenje nije destinacija, već povratak kući — u vlastito tijelo.',
    closingAttribution: 'POVRATAK KUĆI',
  },
  services: {
    label: 'TRETMANI I CIJENE',
    headline: 'Pronađite svoj mir.',
    subtitle: 'Shiatsu je holistički pristup koji potiče samoiscjeljenje tijela kroz svjestan dodir i prisutnost.',
    shiatsu60: {
      title: '60 min Shiatsu',
      price: '35€',
      description: 'Potpuni tretman cijelog tijela usmjeren na deblokadu energetskih kanala i duboko opuštanje mišića.',
      cta: 'Rezerviraj',
    },
    shiatsu30: {
      title: '30 min',
      subtitle: 'Ciljani tretman',
      price: '20€',
      description: 'Idealno za vrat, ramena ili lumbalni dio.',
    },
    package5: {
      badge: 'Najbolja ponuda',
      title: '5 Tretmana',
      price: '150€',
      description: 'Uštedite 25€ na paketu.',
    },
    facial: {
      title: 'Facial Rejuvenation',
      description: 'Shiatsu tehnike za lice koje potiču cirkulaciju, tonus i prirodni sjaj.',
      price: 'Po upitu',
    },
    conditions: {
      headline: 'Kada Shiatsu pomaže?',
      stress: 'Stres',
      burnout: 'Burnout',
      insomnia: 'Nesanica',
      pain: 'Bol',
      emotions: 'Emocije',
    },
    testimonial: {
      quote: '"Nakon samo jednog Shiatsu tretmana, moj kronični bol u leđima je nestao. Nevjerojatno iskustvo mira."',
      attribution: '— Marija J., Zagreb',
    },
  },
  faq: {
    headline: 'Česta pitanja',
    items: [
      { q: 'Što odjenuti za Shiatsu?', a: 'Shiatsu se izvodi preko odjeće. Molimo ponesite udobnu, pamučnu odjeću i čiste čarape.' },
      { q: 'Koliko često trebam dolaziti?', a: 'Za kronične tegobe preporučuje se serija od 5 tretmana jednom tjedno.' },
      { q: 'Je li Shiatsu bolan?', a: 'Ne. Pritisak je prilagođen svakom klijentu. Može biti intenzivan, ali nikada ne bi trebao biti bolan.' },
      { q: 'Tko može primiti Shiatsu?', a: 'Shiatsu je pogodan za sve dobi. Kontraindikacije uključuju akutne upale, temperaturu ili teška srčana oboljenja.' },
      { q: 'Kako izgleda tretman?', a: 'Tretman započinje kratkim razgovorom, nakon čega slijedi tretman na futonu u ugodnoj atmosferi. Klijent je odjeven cijelo vrijeme.' },
    ],
  },
  contact: {
    headline: 'Kontaktirajte nas',
    subtitle: 'Pronađite svoj mir u srcu Zagreba. Rezervirajte termin ili nam pošaljite upit.',
    formTitle: 'Pošaljite poruku',
    nameLabel: 'Ime i Prezime',
    namePlaceholder: 'Ana Anić',
    emailLabel: 'Email adresa',
    emailPlaceholder: 'ana@email.com',
    serviceLabel: 'Usluga',
    serviceOptions: ['Shiatsu Tretman (60 min)', 'Shiatsu Tretman (30 min)', 'Paket 5 tretmana', 'Facial Rejuvenation', 'Konzultacije'],
    messageLabel: 'Poruka',
    messagePlaceholder: 'Kako vam možemo pomoći?',
    submit: 'Pošalji upit',
    emailTitle: 'Email',
    emailValue: 'info@shiatsuzagreb.hr',
    phoneTitle: 'Telefon',
    phoneValue: '+385 91 123 4567',
    whatsappTitle: 'Brzi odgovor putem WhatsApp-a',
    whatsappSubtitle: 'Dostupni smo za vaša pitanja radnim danom 09-19h.',
    locationHeadline: 'Gdje se nalazimo',
    locationName: 'Shiatsu Zagreb',
    locationAddress: 'Ulica Miramarska 12, Zagreb',
    locationNote: 'Nalazimo se u mirnom dvorištu u blizini Glavnog kolodvora. Parking osiguran za klijente.',
    instagramHandle: '@shiatsuzagreb',
  },
  footer: {
    tagline: 'Prostor za iscjeljenje, mir i povratak sebi u centru grada.',
    address: 'Medulićeva ulica, 10000 Zagreb.',
    navigation: 'Navigacija',
    followUs: 'Pratite nas',
    copyright: '© 2024 Shiatsu Zagreb Wellness. Sva prava pridržana.',
  },
} as const;

export default hr;
```

- [ ] **Step 2: Create `src/i18n/en.ts`**

Same structure as `hr.ts` with all strings translated to English. (Full translation object — 1:1 key mapping with `hr.ts`.)

- [ ] **Step 3: Create `src/i18n/index.ts`**

```ts
import hr from './hr';
import en from './en';

const translations = { hr, en } as const;

export type Lang = keyof typeof translations;

export function getLangFromUrl(url: URL): Lang {
  const [, lang] = url.pathname.split('/');
  if (lang in translations) return lang as Lang;
  return 'hr';
}

export function useTranslations(lang: Lang) {
  return translations[lang];
}
```

- [ ] **Step 4: Verify TypeScript compiles**

Run: `pnpm dlx astro check`
Expected: No type errors in i18n files.

- [ ] **Step 5: Commit**

```bash
git add src/i18n/ && git commit -m "feat: add i18n translation files for HR and EN"
```

---

### Task 3: Base Layout

**Files:**
- Modify: `src/layouts/Layout.astro`
- Delete: `src/components/Welcome.astro`
- Delete: `src/assets/astro.svg`
- Delete: `src/assets/background.svg`

- [ ] **Step 1: Delete Astro boilerplate files**

Delete `src/components/Welcome.astro`, `src/assets/astro.svg`, `src/assets/background.svg`.

- [ ] **Step 2: Rewrite `src/layouts/Layout.astro`**

```astro
---
import '../styles/global.css';
import type { Lang } from '../i18n';
import { useTranslations } from '../i18n';

interface Props {
  lang: Lang;
}

const { lang } = Astro.props;
const t = useTranslations(lang);
const altLang = lang === 'hr' ? 'en' : 'hr';
const altPath = lang === 'hr' ? '/en/' : '/';
---

<!doctype html>
<html lang={lang} class="scroll-smooth">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content={t.meta.description} />
    <title>{t.meta.title}</title>
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Noto+Serif:ital,wght@0,400;0,500;0,700;1,400&family=Manrope:wght@400;500;600;700&display=swap" rel="stylesheet" />
    <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
    <link rel="alternate" hreflang={lang} href={Astro.url.origin + Astro.url.pathname} />
    <link rel="alternate" hreflang={altLang} href={Astro.url.origin + altPath} />
  </head>
  <body class="bg-background text-on-background font-body-md">
    <slot />
  </body>
</html>

<style is:global>
  .material-symbols-outlined {
    font-variation-settings: 'FILL' 0, 'wght' 300, 'GRAD' 0, 'opsz' 24;
  }
</style>
```

- [ ] **Step 3: Verify dev server renders empty page**

Run: `pnpm run dev`
Expected: Empty page at `localhost:4321` with correct `<html lang="hr">` and Google Fonts loaded.

- [ ] **Step 4: Commit**

```bash
git add -A && git commit -m "feat: base layout with fonts, i18n support, and global styles"
```

---

### Task 4: Header Component

**Files:**
- Create: `src/components/Header.astro`

- [ ] **Step 1: Create `src/components/Header.astro`**

Reference: `docs/stitch-reference/home.html` lines 119-135 (TopAppBar structure) and `services.html` lines 114-130.

The header has:
- Fixed position, backdrop blur, semi-transparent background
- Left: hamburger icon (mobile) + brand name "Shiatsu Zagreb" in italic serif
- Right (desktop): nav links to sections via anchors
- Far right: language toggle (HR | EN), active language underlined
- Mobile: hamburger opens overlay menu
- Scroll behavior: transparent initially, solid on scroll

Component accepts `lang` prop. Uses `t.nav.*` for link labels. Language toggle links to the alternate language route.

Include a `<script>` tag for:
1. Mobile menu toggle (hamburger click)
2. Scroll detection to add solid background class

- [ ] **Step 2: Verify header renders at top of page**

Run: `pnpm run dev`
Expected: Fixed header with "Shiatsu Zagreb" brand, nav links, and HR | EN toggle visible.

- [ ] **Step 3: Commit**

```bash
git add src/components/Header.astro && git commit -m "feat: header with nav, language toggle, and mobile menu"
```

---

### Task 5: Hero Section

**Files:**
- Create: `src/components/Hero.astro`

- [ ] **Step 1: Create `src/components/Hero.astro`**

Reference: `docs/stitch-reference/home.html` lines 138-163 (Hero Section).

Structure:
- Relative container, `min-h-[751px]`, flex center
- Background image (placeholder) with gradient overlay from left (`bg-gradient-to-r from-background via-background/40 to-transparent`)
- Content: label text, `<h1>` headline, `<p>` subheadline, two CTA buttons
- Primary CTA: `bg-primary text-on-primary rounded-full`, links to `#contact`
- Ghost CTA: `border border-outline text-primary rounded-full`, links to `#about-shiatsu`
- Uses Unsplash placeholder image: `https://images.unsplash.com/photo-1580619305218-8423a7ef79b4?w=1200` (zen garden)

All text from `t.hero.*`.

- [ ] **Step 2: Verify hero renders below header**

Expected: Full-width hero with image, headline, and two buttons.

- [ ] **Step 3: Commit**

```bash
git add src/components/Hero.astro && git commit -m "feat: hero section with CTA buttons"
```

---

### Task 6: About Shiatsu Section

**Files:**
- Create: `src/components/AboutShiatsu.astro`

- [ ] **Step 1: Create `src/components/AboutShiatsu.astro`**

Reference: `docs/stitch-reference/home.html` lines 165-186.

Structure:
- Section ID: `about-shiatsu`
- Background: `bg-surface-container-low`, padding `py-section-padding`
- 12-column grid: image (5 cols) + text (7 cols)
- Image: placeholder with `organic-shape` decorative element behind, `rounded-3xl`, aspect 4:5
- Text: label, `<h2>`, italic quote, description paragraph
- Unsplash placeholder: `https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800` (shiatsu treatment)

All text from `t.aboutShiatsu.*`.

- [ ] **Step 2: Verify section renders**

Expected: Two-column layout (image left, text right) on desktop; stacked on mobile.

- [ ] **Step 3: Commit**

```bash
git add src/components/AboutShiatsu.astro && git commit -m "feat: about shiatsu section"
```

---

### Task 7: Benefits Section

**Files:**
- Create: `src/components/Benefits.astro`

- [ ] **Step 1: Create `src/components/Benefits.astro`**

Reference: `docs/stitch-reference/home.html` lines 188-223 (Benefits Bento Grid).

Structure:
- Background: `bg-background`, padding `py-section-padding`
- Centered heading + subtitle
- 3-column grid of cards
- Each card: `bg-surface-container` (or variant), `rounded-[2rem]`, centered content, icon circle, title, description
- Icons (Material Symbols): `air` (Stress), `healing` (Pain), `bedtime` (Insomnia)
- Hover: `hover:shadow-lg transition-all`

All text from `t.benefits.*`.

- [ ] **Step 2: Verify 3 cards render**

Expected: Three benefit cards in a row (desktop), stacked (mobile).

- [ ] **Step 3: Commit**

```bash
git add src/components/Benefits.astro && git commit -m "feat: benefits section with 3 cards"
```

---

### Task 8: Visual Interlude Section

**Files:**
- Create: `src/components/VisualInterlude.astro`

- [ ] **Step 1: Create `src/components/VisualInterlude.astro`**

Reference: `docs/stitch-reference/home.html` lines 226-237.

Structure:
- `h-[530px]`, relative, overflow-hidden
- Background image (water/ripple placeholder) with `bg-primary/20` overlay
- Centered text: italic serif quote + uppercase label-sm attribution
- Text color: white
- Unsplash placeholder: `https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200` (water)

All text from `t.interlude.*`.

- [ ] **Step 2: Verify full-width interlude renders**

Expected: Full-width image with centered white text overlay.

- [ ] **Step 3: Commit**

```bash
git add src/components/VisualInterlude.astro && git commit -m "feat: visual interlude quote section"
```

---

### Task 9: About Me Section

**Files:**
- Create: `src/components/AboutMe.astro`

- [ ] **Step 1: Create `src/components/AboutMe.astro`**

Reference: `docs/stitch-reference/about-me.html` lines 131-221.

Structure (3 sub-sections):
1. **Practitioner Hero**: 12-col grid, text (7 cols) + portrait image (5 cols) with organic-shape blur behind. Label, `<h1>`, italic quote, story paragraph.
2. **Transformation Bento** (on `bg-surface-container-low`): Grid with discovery card (2 cols, stats: 500+ hours, 8 years), philosophy card (1 col), image block, grounding card (2 cols with organic-shape icon).
3. **Closing Quote**: Centered, max-width 800px, quote icon, headline-lg quote, uppercase attribution.

All text from `t.aboutMe.*`. Portrait placeholder: `https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800` (wellness practitioner).

- [ ] **Step 2: Verify about me section renders**

Expected: Practitioner intro + bento grid transformation + closing quote.

- [ ] **Step 3: Commit**

```bash
git add src/components/AboutMe.astro && git commit -m "feat: about me section with transformation bento grid"
```

---

### Task 10: Services Section

**Files:**
- Create: `src/components/Services.astro`

- [ ] **Step 1: Create `src/components/Services.astro`**

Reference: `docs/stitch-reference/services.html` lines 131-252.

Structure (4 sub-sections):
1. **Services Header**: Text + image side-by-side, label, `<h1>`, description.
2. **Pricing Bento Grid**: 12-col grid with 4 service cards:
   - 60 min Shiatsu (8 cols): title, price, description, book button
   - 30 min (4 cols): `bg-secondary-container`, title, price, description
   - 5-session package (4 cols): `bg-tertiary-fixed`, badge, title, price, savings note
   - Facial Rejuvenation (8 cols): text + image side-by-side
3. **Conditions Supported**: 5 icon circles in a row (Stress, Burnout, Insomnia, Pain, Emotions)
4. **Testimonial**: `bg-primary rounded-[40px]` card with avatar, quote, attribution

All text from `t.services.*`. Section ID: `services`.

- [ ] **Step 2: Verify services section renders**

Expected: Pricing bento grid + conditions icons + testimonial card.

- [ ] **Step 3: Commit**

```bash
git add src/components/Services.astro && git commit -m "feat: services section with pricing, conditions, and testimonial"
```

---

### Task 11: FAQ Section

**Files:**
- Create: `src/components/FAQ.astro`

- [ ] **Step 1: Create `src/components/FAQ.astro`**

Reference: `docs/stitch-reference/services.html` lines 254-270 (FAQ in services screen).

Structure:
- Section ID: `faq`
- Max-width 800px, centered
- Centered `<h2>` headline
- Accordion: each item has clickable question header + collapsible answer
- Items separated by `border-b border-outline-variant`
- ARIA: `aria-expanded`, `aria-controls` on question; `role="region"` on answer
- Include `<script>` for toggle behavior: click toggles `aria-expanded`, shows/hides answer panel

All text from `t.faq.*`. Iterate over `t.faq.items` array.

- [ ] **Step 2: Verify accordion opens/closes**

Expected: Clicking a question expands/collapses the answer. ARIA attributes update correctly.

- [ ] **Step 3: Commit**

```bash
git add src/components/FAQ.astro && git commit -m "feat: FAQ accordion section with ARIA"
```

---

### Task 12: Contact Section

**Files:**
- Create: `src/components/Contact.astro`

- [ ] **Step 1: Create `src/components/Contact.astro`**

Reference: `docs/stitch-reference/contact.html` lines 132-244.

Structure:
- Section ID: `contact`
- Centered headline + subtitle
- 12-col grid: form area (7 cols) + sidebar (5 cols)
- **Form** (`bg-surface-container-low rounded-2xl`): name, email, service dropdown, message textarea, submit button. Bottom-border-only inputs (`border-b border-outline-variant`). `formaction="mailto:info@shiatsuzagreb.hr"` with `enctype="text/plain"`.
- **Contact cards**: email card, phone card (border style), WhatsApp card (`bg-secondary-container/30`, green button)
- **Sidebar**: location map placeholder image + address card overlay, walking note, Instagram 2x2 image grid with hover zoom

All text from `t.contact.*`.

- [ ] **Step 2: Verify form and contact cards render**

Expected: Form with styled inputs, contact cards, map placeholder, Instagram grid.

- [ ] **Step 3: Commit**

```bash
git add src/components/Contact.astro && git commit -m "feat: contact section with form, map, and Instagram grid"
```

---

### Task 13: Footer & Mobile Nav

**Files:**
- Create: `src/components/Footer.astro`
- Create: `src/components/MobileNav.astro`

- [ ] **Step 1: Create `src/components/Footer.astro`**

Reference: `docs/stitch-reference/home.html` lines 240-265.

Structure:
- `bg-[#EFEFE9]`, top border, 3-column grid
- Col 1: Brand name, tagline, address
- Col 2: Navigation links
- Col 3: Social links (Instagram, Email icons)
- Copyright at bottom
- All text from `t.footer.*`.

- [ ] **Step 2: Create `src/components/MobileNav.astro`**

Reference: `docs/stitch-reference/home.html` lines 267-278 (BottomNavBar).

Structure:
- Fixed bottom, `md:hidden`
- `bg-[#7D8471] rounded-t-2xl`
- Two buttons: Book (calendar icon) + Location (pin icon)
- Links to `#contact` and map section
- All text from `t.nav.book` and `t.nav.location`.

- [ ] **Step 3: Verify footer and mobile nav render**

Expected: 3-column footer at bottom, mobile nav bar visible only on small screens.

- [ ] **Step 4: Commit**

```bash
git add src/components/Footer.astro src/components/MobileNav.astro && git commit -m "feat: footer and mobile bottom nav"
```

---

### Task 14: Compose Pages

**Files:**
- Modify: `src/pages/index.astro`
- Create: `src/pages/en/index.astro`

- [ ] **Step 1: Rewrite `src/pages/index.astro`**

```astro
---
import Layout from '../layouts/Layout.astro';
import Header from '../components/Header.astro';
import Hero from '../components/Hero.astro';
import AboutShiatsu from '../components/AboutShiatsu.astro';
import Benefits from '../components/Benefits.astro';
import VisualInterlude from '../components/VisualInterlude.astro';
import AboutMe from '../components/AboutMe.astro';
import Services from '../components/Services.astro';
import FAQ from '../components/FAQ.astro';
import Contact from '../components/Contact.astro';
import Footer from '../components/Footer.astro';
import MobileNav from '../components/MobileNav.astro';
---

<Layout lang="hr">
  <Header lang="hr" />
  <main class="pt-20">
    <Hero lang="hr" />
    <AboutShiatsu lang="hr" />
    <Benefits lang="hr" />
    <VisualInterlude lang="hr" />
    <AboutMe lang="hr" />
    <Services lang="hr" />
    <FAQ lang="hr" />
    <Contact lang="hr" />
  </main>
  <Footer lang="hr" />
  <MobileNav lang="hr" />
</Layout>
```

- [ ] **Step 2: Create `src/pages/en/index.astro`**

Same structure as `index.astro` but with `lang="en"` passed to every component.

- [ ] **Step 3: Verify both routes render**

Run: `pnpm run dev`
Expected: Full page at `/` with all sections in Croatian. Full page at `/en/` with all sections in English.

- [ ] **Step 4: Commit**

```bash
git add src/pages/ && git commit -m "feat: compose HR and EN pages with all sections"
```

---

### Task 15: Scroll Animations & Accessibility

**Files:**
- Modify: `src/styles/global.css`
- Modify: `src/layouts/Layout.astro`

- [ ] **Step 1: Add fade-in animation styles to `src/styles/global.css`**

Add to `@layer utilities`:

```css
.fade-in {
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.6s ease-out, transform 0.6s ease-out;
}
.fade-in.visible {
  opacity: 1;
  transform: translateY(0);
}
```

- [ ] **Step 2: Add skip-to-content link in `Layout.astro`**

```html
<a href="#main-content" class="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:bg-primary focus:text-on-primary focus:px-4 focus:py-2 focus:rounded">
  Skip to content
</a>
```

Add `id="main-content"` to `<main>` in the page files.

- [ ] **Step 3: Add IntersectionObserver script in `Layout.astro`**

```html
<script>
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll('.fade-in').forEach((el) => observer.observe(el));
</script>
```

- [ ] **Step 4: Verify animations and skip link**

Expected: Sections fade in as you scroll. Skip link appears on Tab press. `prefers-reduced-motion` disables animations.

- [ ] **Step 5: Commit**

```bash
git add -A && git commit -m "feat: scroll animations, skip-to-content, and reduced-motion support"
```

---

### Task 16: SEO & Structured Data

**Files:**
- Modify: `src/layouts/Layout.astro`
- Modify: `astro.config.mjs` (sitemap already configured)

- [ ] **Step 1: Add JSON-LD structured data to `Layout.astro`**

```astro
<script type="application/ld+json" set:html={JSON.stringify({
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Shiatsu Zagreb",
  "description": t.meta.description,
  "url": Astro.url.origin,
  "telephone": "+385911234567",
  "email": "info@shiatsuzagreb.hr",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Ulica Miramarska 12",
    "addressLocality": "Zagreb",
    "postalCode": "10000",
    "addressCountry": "HR"
  },
  "priceRange": "€€",
  "image": Astro.url.origin + "/og-image.jpg",
})} />
```

- [ ] **Step 2: Add Open Graph meta tags to `Layout.astro`**

```html
<meta property="og:title" content={t.meta.title} />
<meta property="og:description" content={t.meta.description} />
<meta property="og:type" content="website" />
<meta property="og:locale" content={lang === 'hr' ? 'hr_HR' : 'en_US'} />
<meta property="og:locale:alternate" content={lang === 'hr' ? 'en_US' : 'hr_HR'} />
```

- [ ] **Step 3: Verify build produces correct meta tags**

Run: `pnpm run build && grep -c "og:title" dist/index.html`
Expected: Count of 1 or more.

- [ ] **Step 4: Commit**

```bash
git add -A && git commit -m "feat: SEO structured data and Open Graph tags"
```

---

### Task 17: Final Build & Verification

**Files:**
- None (verification only)

- [ ] **Step 1: Run production build**

```bash
pnpm run build
```

Expected: Build completes without errors.

- [ ] **Step 2: Preview production build**

```bash
pnpm run preview
```

Expected: Full site renders at localhost, all sections visible, navigation works, language toggle switches between HR and EN.

- [ ] **Step 3: Verify responsive behavior**

Check at 390px (mobile), 768px (tablet), 1280px (desktop). Verify:
- Mobile: hamburger menu, stacked layouts, bottom nav visible
- Desktop: horizontal nav, grid layouts, no bottom nav

- [ ] **Step 4: Final commit (if any fixes needed)**

```bash
git add -A && git commit -m "fix: responsive and build adjustments"
```
