# Benefits Section Extended — Implementation Plan

> **For agentic workers:** Use subagent-driven-development or executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Extend the Benefits section to display the full list of conditions Shiatsu can support, organized into 3 featured cards + 5 category cards.

**Architecture:** Retain the existing 3 featured benefit cards (Stress, Pain, Insomnia) at the top tier. Add a second tier of 5 grouped category cards below. All content driven by i18n translation objects. Component is a single Astro file with responsive Tailwind grid classes.

**Tech Stack:** Astro 6, Tailwind CSS v4, TypeScript, Material Symbols Outlined

---

## File Structure

| File | Action | Responsibility |
|---|---|---|
| `src/i18n/hr.ts` | Modify lines 33–51 | Expand `benefits` object: keep featured cards, add `categories[]` with Croatian content |
| `src/i18n/en.ts` | Modify lines 28–34 | Expand `benefits` object: keep featured cards, add `categories[]` with English content |
| `src/components/Benefits.astro` | Rewrite entire file | Two-tier layout: 3 featured cards + 5 category cards; responsive grid; Material Symbols icons |

---

### Task 1: Update Croatian i18n (`src/i18n/hr.ts`)

**Files:**
- Modify: `src/i18n/hr.ts:33-51`

- [ ] **Step 1: Replace the existing `benefits` block**

```typescript
  benefits: {
    headline: "Dobrobiti tretmana",
    subtitle: "Shiatsu može pružiti podršku kod...",
    stress: {
      title: "Stres i tjeskoba",
      description:
        "Otpuštanje nakupljene napetosti i smirenje živčanog sustava.",
    },
    pain: {
      title: "Bolovi u leđima",
      description:
        "Ublažavanje kroničnih bolova u vratu, ramenima i kralježnici.",
    },
    insomnia: {
      title: "Nesanica",
      description:
        "Poboljšanje kvalitete sna i duboka relaksacija cijelog tijela.",
    },
    categories: [
      {
        title: "Tijelo & bol",
        icon: "fitness_center",
        items: [
          "Boli u leđima",
          "Ozljeda vratne kralježnice i ukočenosti vrata",
          "Bolovi u zglobovima i smanjena pokretljivost",
          "Glavobolja i migrena",
        ],
      },
      {
        title: "San, energija & oporavak",
        icon: "energy",
        items: [
          "Nesanice",
          "Kronični umor",
          "Burnout",
          "Nedostatak volje",
          "Priprema za operaciju i oporavak nakon operacije",
        ],
      },
      {
        title: "Probava & metabolizam",
        icon: "restaurant",
        items: [
          "Probavni problemi",
          "Nadutost",
          "Konstipacija",
          "Sindrom iritabilnog crijeva",
        ],
      },
      {
        title: "Emocionalno & duhovno zdravlje",
        icon: "self_improvement",
        items: [
          "Depresija",
          "Anksioznost",
          "Napadaji panike",
          "Emocionalni problemi",
          "Duhovne brige",
        ],
      },
      {
        title: "Žensko zdravlje & imunitet",
        icon: "female",
        items: [
          "Menstrualni problemi",
          "Perimenopauza",
          "Problemi s imunitetom",
          "MS",
        ],
      },
    ],
  },
```

- [ ] **Step 2: Verify TypeScript compiles**

Run: `pnpm exec tsc --noEmit`
Expected: No errors from `src/i18n/hr.ts`

- [ ] **Step 3: Commit**

```bash
git add src/i18n/hr.ts
git commit -m "feat(i18n/hr): extend benefits with full condition categories"
```

---

### Task 2: Update English i18n (`src/i18n/en.ts`)

**Files:**
- Modify: `src/i18n/en.ts:28-34`

- [ ] **Step 1: Replace the existing `benefits` block**

```typescript
  benefits: {
    headline: 'Treatment Benefits',
    subtitle: 'Shiatsu can provide support for...',
    stress: { title: 'Stress & Anxiety', description: 'Releasing accumulated tension and calming the nervous system.' },
    pain: { title: 'Back Pain', description: 'Alleviating chronic pain in neck, shoulders and spine.' },
    insomnia: { title: 'Insomnia', description: 'Improving sleep quality and deep relaxation for the entire body.' },
    categories: [
      {
        title: 'Body & Pain',
        icon: 'fitness_center',
        items: [
          'Back pain',
          'Neck/spine injury and stiffness',
          'Joint pain and reduced mobility',
          'Headaches & migraines',
        ],
      },
      {
        title: 'Sleep, Energy & Recovery',
        icon: 'energy',
        items: [
          'Insomnia',
          'Chronic fatigue',
          'Burnout',
          'Lack of willpower',
          'Preparation for surgery & post-surgery recovery',
        ],
      },
      {
        title: 'Digestion & Metabolism',
        icon: 'restaurant',
        items: [
          'Digestive issues',
          'Bloating',
          'Constipation',
          'Irritable bowel syndrome',
        ],
      },
      {
        title: 'Emotional & Spiritual Health',
        icon: 'self_improvement',
        items: [
          'Depression',
          'Anxiety',
          'Panic attacks',
          'Emotional issues',
          'Spiritual concerns',
        ],
      },
      {
        title: "Women's Health & Immunity",
        icon: 'female',
        items: [
          'Menstrual issues',
          'Perimenopause',
          'Immunity issues',
          'MS',
        ],
      },
    ],
  },
```

- [ ] **Step 2: Verify TypeScript compiles**

Run: `pnpm exec tsc --noEmit`
Expected: No errors from `src/i18n/en.ts`

- [ ] **Step 3: Commit**

```bash
git add src/i18n/en.ts
git commit -m "feat(i18n/en): extend benefits with full condition categories"
```

---

### Task 3: Rewrite Benefits Component (`src/components/Benefits.astro`)

**Files:**
- Rewrite: `src/components/Benefits.astro`

- [ ] **Step 1: Write the full component**

```astro
---
import type { Lang } from '../i18n';
import { useTranslations } from '../i18n';

interface Props {
  lang: Lang;
}

const { lang } = Astro.props;
const t = useTranslations(lang);

const featured = [
  {
    key: 'stress' as const,
    icon: 'air',
    bg: 'bg-primary-fixed',
    iconColor: 'text-primary',
    cardBg: 'bg-surface-container',
  },
  {
    key: 'pain' as const,
    icon: 'healing',
    bg: 'bg-secondary-fixed-dim',
    iconColor: 'text-secondary',
    cardBg: 'bg-secondary-container',
  },
  {
    key: 'insomnia' as const,
    icon: 'bedtime',
    bg: 'bg-outline-variant',
    iconColor: 'text-on-surface-variant',
    cardBg: 'bg-surface-container-high',
  },
];
---

<section class="py-section-padding bg-background fade-in">
  <div class="max-w-[1200px] mx-auto px-8">
    <div class="text-center mb-16">
      <h2 class="font-headline-lg text-headline-lg mb-4">{t.benefits.headline}</h2>
      <p class="text-on-surface-variant">{t.benefits.subtitle}</p>
    </div>

    {/* Tier 1: Featured Cards */}
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
      {featured.map((card) => (
        <div class={`${card.cardBg} rounded-[2rem] p-8 flex flex-col items-center text-center hover:shadow-lg transition-all border border-stone-200/30`}>
          <div class={`w-16 h-16 ${card.bg} rounded-full flex items-center justify-center mb-6 ${card.iconColor}`}>
            <span class="material-symbols-outlined text-3xl">{card.icon}</span>
          </div>
          <h3 class="font-headline-md text-headline-md mb-4">{t.benefits[card.key].title}</h3>
          <p class="font-body-md text-on-surface-variant">{t.benefits[card.key].description}</p>
        </div>
      ))}
    </div>

    {/* Tier 2: Category Cards */}
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {t.benefits.categories.map((cat, index) => {
        const palettes = [
          { bg: 'bg-surface-container', iconBg: 'bg-primary-fixed', iconColor: 'text-primary' },
          { bg: 'bg-secondary-container', iconBg: 'bg-secondary-fixed-dim', iconColor: 'text-secondary' },
          { bg: 'bg-surface-container-high', iconBg: 'bg-tertiary-fixed', iconColor: 'text-tertiary' },
          { bg: 'bg-tertiary-container/20', iconBg: 'bg-tertiary-fixed-dim', iconColor: 'text-tertiary-container' },
          { bg: 'bg-primary-container/20', iconBg: 'bg-primary-fixed-dim', iconColor: 'text-primary' },
        ];
        const p = palettes[index % palettes.length];
        return (
          <div class={`${p.bg} rounded-[2rem] p-8 hover:shadow-lg transition-all border border-stone-200/30`}>
            <div class="flex items-center gap-4 mb-6">
              <div class={`w-12 h-12 ${p.iconBg} rounded-full flex items-center justify-center ${p.iconColor}`}>
                <span class="material-symbols-outlined text-2xl">{cat.icon}</span>
              </div>
              <h3 class="font-headline-md text-headline-md">{cat.title}</h3>
            </div>
            <ul class="space-y-2">
              {cat.items.map((item) => (
                <li class="font-body-md text-on-surface-variant flex items-start gap-2">
                  <span class="text-primary mt-1.5 text-xs shrink-0">&#8226;</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  </div>
</section>
```

- [ ] **Step 2: Verify TypeScript compiles**

Run: `pnpm exec tsc --noEmit`
Expected: No errors from `src/components/Benefits.astro`

- [ ] **Step 3: Build the project**

Run: `pnpm run build`
Expected: Build succeeds, no errors

- [ ] **Step 4: Commit**

```bash
git add src/components/Benefits.astro
git commit -m "feat(components): redesign Benefits with full condition categories"
```

---

## Self-Review

**1. Spec coverage:**
- ✅ 3 featured cards retained → Task 3
- ✅ 5 category cards added → Task 3
- ✅ Category breakdown matches spec exactly → Tasks 1 & 2
- ✅ Icons match spec → Tasks 1 & 2
- ✅ Responsive grid (1/2/3 columns) → Task 3
- ✅ No Facial Rejuvenation → confirmed omitted
- ✅ "can provide support for" framing → Tasks 1 & 2
- ✅ Bilingual support → Tasks 1 & 2

**2. Placeholder scan:**
- ✅ No TBD, TODO, or vague steps
- ✅ All code shown in full
- ✅ Exact commands provided

**3. Type consistency:**
- ✅ `t.benefits.categories` used in Task 3 matches structure defined in Tasks 1 & 2
- ✅ `t.benefits[card.key]` dynamic access matches existing translation keys

---

## Verification (No Tests Configured)

Since the project has no test runner configured (per `AGENTS.md`), verify by:
1. `pnpm exec tsc --noEmit` — TypeScript type-checking
2. `pnpm run build` — Production build must succeed
3. `pnpm run dev` — Visual check at `localhost:4321`, scroll to Benefits section, confirm:
   - 3 featured cards visible at top
   - 5 category cards visible below
   - Cards are responsive (test browser width changes)
   - No console errors
