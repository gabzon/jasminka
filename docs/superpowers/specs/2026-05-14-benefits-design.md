# Benefits Section Redesign — Design Spec

**Date:** 2026-05-14
**Topic:** Extended treatment benefits for the Jasminka Shiatsu website
**Scope:** Redesign the `Benefits.astro` component to include the full list of conditions

---

## Context

The current `Benefits.astro` component displays only 3 featured benefit cards (Stress, Back Pain, Insomnia). The client wants to present the full list of conditions that Shiatsu can support — approximately 22 conditions — while maintaining the warm, calm, trustworthy visual identity of the site.

## Constraints

- No Facial Rejuvenation content in this update (deferred to a later phase)
- Follow existing Tailwind / custom CSS theming (`global.css`)
- Maintain bilingual support (`hr.ts`, `en.ts`)
- Avoid medical overclaiming — use "can provide support for" framing
- WCAG AA accessible, reduced-motion safe
- Calm, scannable, not overwhelming

---

## Design

### Section Name
`Benefits` (retained)

### Layout

Two visual tiers within a single section:

#### Tier 1 — Featured Benefits (top)
- 3 large cards in a row (grid: 1 col mobile → 3 col desktop)
- Retain the existing 3 cards exactly: Stress & Anxiety, Back Pain, Insomnia
- Visual style unchanged: rounded-2xl, colored containers, icon circles, hover shadow

#### Tier 2 — Category Cards (below)
- 5 category cards in a responsive grid (1 col mobile → 2 col tablet → 3 col desktop)
- Each card groups related conditions under a clear category heading
- Cards use subtle variations of existing theme container colors
- Category heading in `font-headline-md`
- Conditions listed as a compact bulleted list in `font-body-md` with `text-on-surface-variant`

### Category Breakdown

| Category (HR / EN) | Conditions |
|---|---|
| **Tijelo & bol / Body & Pain** | Boli u leđima · Ozljeda vratne kralježnice · Ukočenost vrata · Bolovi u zglobovima · Glavobolje i migrene / Back pain · Neck/spine injury · Stiff neck · Joint pain · Headaches & migraines |
| **San, energija & oporavak / Sleep, Energy & Recovery** | Nesanica · Kronični umor · Burnout · Nedostatak volje · Priprema za operaciju · Oporavak nakon operacije / Insomnia · Chronic fatigue · Burnout · Lack of willpower · Pre-surgery prep · Post-surgery recovery |
| **Probava & metabolizam / Digestion & Metabolism** | Probavni problemi · Nadutost · Konstipacija · Sindrom iritabilnog crijeva / Digestive issues · Bloating · Constipation · IBS |
| **Emocionalno & duhovno zdravlje / Emotional & Spiritual Health** | Depresija · Anksioznost · Napadaji panike · Emocionalni problemi · Duhovne brige / Depression · Anxiety · Panic attacks · Emotional issues · Spiritual concerns |
| **Žensko zdravlje & imunitet / Women's Health & Immunity** | Menstrualni problemi · Perimenopauza · Problemi s imunitetom · MS / Menstrual issues · Perimenopause · Immunity issues · MS |

### Visual Style

- Background: `bg-background`
- Section padding: `py-section-padding` (existing token)
- Max width: `max-w-[1200px]` centered
- Cards: rounded-2xl, 24px padding, border `border-stone-200/30`
- Icon containers: 64px circle with colored background (using existing `primary-fixed`, `secondary-fixed-dim`, `tertiary-fixed`, etc.)
- Icons: Material Symbols Outlined, 24–32px
- Hover: `hover:shadow-lg transition-all`

### Icons (Material Symbols)

| Category | Icon name |
|---|---|
| Body & Pain | `fitness_center` |
| Sleep, Energy & Recovery | `energy` |
| Digestion & Metabolism | `restaurant` |
| Emotional & Spiritual Health | `self_improvement` |
| Women's Health & Immunity | `female` |

### Responsive Behavior

- **Mobile (< 768px):** 1 column for both tiers
- **Tablet (768px–1024px):** 2 columns for category cards; featured remain full-width row
- **Desktop (> 1024px):** 3 columns for featured cards; 3 columns for category cards (first row 3, second row 2)

### Accessibility

- All content visible without interaction (no accordions, tabs, or hidden content)
- `prefers-reduced-motion: reduce` respected (no fade-in animations for users who opt out)
- Sufficient color contrast on all text
- Semantic section and heading structure

---

## Files to Modify

1. `src/components/Benefits.astro` — full component rewrite
2. `src/i18n/hr.ts` — expand `benefits` translation object:
   - Keep existing keys (`stress`, `pain`, `insomnia`) for the 3 featured cards
   - Add new `categories` array with objects: `{ title: string, icon: string, items: string[] }`
3. `src/i18n/en.ts` — same structure as above

---

## Content Tone Note

Per PROJECT.md and AGENTS.md:
- Use "Shiatsu može pružiti podršku kod..." / "Shiatsu can provide support for..."
- Avoid words like "liječi" / "heals" or definitive treatment claims
- Warm, personal, empathetic tone

---

## Open Questions / Deferred

- Facial Rejuvenation section: deferred to future phase
- Category card color assignments: to be chosen from existing theme tokens during implementation
