# Showroom Minimal Frontend Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use sp-subagent-driven-development (recommended) or sp-executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Migrate the Janitorial Management Dashboard frontend from Enterprise Light to the owner-approved **Showroom Minimal** design system (Swiss hairline 0 px geometry, Ink `#09090B` primary actions + Signal Orange `#EA580C`/`#C2410C` accents, self-hosted tri-font `Anuphan` + `IBM Plex Sans Thai Looped` + `JetBrains Mono`, retained 240 px 3-group Admin sidebar, context-aware `StatusChip`, and 4 targeted page-level upgrades) without changing any backend API, database schema, business logic, or D5 printed QR sign physical geometry.

**Architecture:** Follow `AGENTS.md` governance by updating living design documentation (`MASTER.md`, `pages/admin.md`, `pages/phone.md`, `frontend-standards.md`, `docs/adr/README.md`) first, then replacing `@theme` tokens in `frontend/src/index.css` and self-hosting `@fontsource` weights in `frontend/src/main.tsx`. Next, upgrade shared primitives (`styles.ts`, `StatusChip`, `Boxes`, `KpiCard`, `Modal`, `BottomBar`, `AdminNav`, `AdminPageHeader`, `SupervisorNav`, `CleanerBottomNav`) so all 12 Admin pages, Supervisor routes, and Cleaner routes inherit Showroom Minimal uniformly, followed by the 4 targeted page-level layout upgrades (`Overview`, `/login/admin`, Cleaner mobile, Supervisor) and full automated + accessibility + `unslop-ui` verification.

**Tech Stack:** React 19, TypeScript 6, Tailwind CSS 4 (`@tailwindcss/vite`), Vite 8, `lucide-react`, `@fontsource/anuphan`, `@fontsource/ibm-plex-sans-thai-looped`, `@fontsource/jetbrains-mono`, Vitest + Testing Library, Playwright + `@axe-core/playwright`.

**Spec:** `docs/superpowers/specs/2026-12-04-showroom-minimal-redesign-design.md` (with ADRs `facility-0242` through `facility-0246` and confirmed visual reference `docs/design/mockup-option-4-showroom-minimal.html`).

## Global Constraints

- Stage: development — change in place with no backward-compatibility aliases or dual themes (`AGENTS.md`).
- Single CSS file: `frontend/src/index.css` only; no per-page or per-component `.css` files (`facility-0086`).
- All colors, fonts, radii, and shadows must come from registered `@theme` tokens in `frontend/src/index.css`; never raw hex or stock Tailwind palette classes in `.tsx` files (`docs/agents/frontend-standards.md`).
- Zero emojis and zero decorative Unicode symbols in UI components, tests, or documentation; use `lucide-react` exclusively (`strokeWidth={2}`, `aria-hidden="true"`).
- WCAG AA contrast: `--color-signal` (`#ea580c`, 3.57:1) is restricted to non-text UI marks, borders, rails, and progress fills (>= 3:1); orange text and filled orange buttons MUST use `--color-signal-text` (`#c2410c`, 5.17:1) and hover `--color-signal-hover` (`#9a3412`, 7.4:1).
- Type floors: phone body >= `16 px` (`text-base`), Admin body >= `14 px` (`text-sm`), nothing below `13 px` (`text-xs`) anywhere except D5 printed signs (`facility-0087`).
- Tap targets: phone >= `48 px`, primary phone action `56 px` full width, Admin >= `36 px` (only exception: D4 window pill `×` at `24 px`).
- D5 printed QR sign layout (`210mm x 297mm`, `8mm` margin, `36mm`/`80mm` QR, `pt` sizes) remains unchanged (`facility-0087` rule 8).
- Main JS bundle must remain `<= 200 kB` gzip (`facility-0062`); WOFF2 fonts are emitted as hashed static assets, not inlined into JS.
- Tests query by role, label, and text — never by styling class names.
- Update `docs/handoff.md` when implementation finishes (owner's rule).

---

### Task 1: Update Design System Docs, Frontend Standards, and ADR Index

**Files:**
- Modify: `design-system/janitorial/MASTER.md:1-171`
- Modify: `design-system/janitorial/pages/admin.md:1-36`
- Modify: `design-system/janitorial/pages/phone.md:1-37`
- Modify: `docs/agents/frontend-standards.md:1-44`
- Modify: `docs/adr/README.md`

**Interfaces:**
- Consumes: Approved spec `docs/superpowers/specs/2026-12-04-showroom-minimal-redesign-design.md` and ADRs `facility-0242` through `facility-0246`.
- Produces: Updated authoritative documentation matching every token name and rule introduced in Tasks 2–6.

- [ ] **Step 1: Update `design-system/janitorial/MASTER.md`**

Replace the Enterprise Light color, typography, radius, shadow, and `StatusChip`/`Button`/`AdminNav` sections in `design-system/janitorial/MASTER.md` so they match the exact `@theme` table from Section 2 of the spec:
- Decisions line: add `facility-0242`–`facility-0246` (Showroom Minimal redesign).
- Style section: change from "Professional Enterprise Light" to "Showroom Minimal (Swiss Hairline Light, `facility-0242`–`facility-0246`)": `#FAFAFA` canvas, `#FFFFFF` surface, `1 px` `#E4E4E7` hairlines, Ink `#09090B` primary actions, Signal Orange `#EA580C` (non-text UI) / `#C2410C` (text & `signal` CTA).
- Colour table: update every token row to match Spec §2.2 (`--color-bg` `#FAFAFA`, `--color-surface` `#FFFFFF`, `--color-surface-2` `#F4F4F5`, `--color-row-hover` `#F8F8FA`, `--color-skeleton` `#E4E4E7`, `--color-text` `#09090B`, `--color-text-2` `#52525B`, `--color-text-3` `#3F3F46`, `--color-border` `#E4E4E7`, `--color-border-control` `#85858F`, `--color-ink-surface` `#09090B`, `--color-ink-border` `#27272A`, `--color-ink-muted` `#A1A1AA`, `--color-accent` `#09090B`, `--color-accent-hover` `#27272A`, `--color-accent-subtle` `#F4F4F5`, `--color-signal` `#EA580C`, `--color-signal-text` `#C2410C`, `--color-signal-hover` `#9A3412`, `--color-signal-bg` `#FFF7ED`, `--color-signal-border` `#FED7AA`, plus updated status tokens).
- Type section: document the self-hosted tri-font system (`--font-display` `Anuphan`, `--font-sans` `IBM Plex Sans Thai Looped`, `--font-mono` `JetBrains Mono`, `facility-0244`) and keep the 7-step `13–30 px` scale.
- Size and spacing: document `rounded-none` (`0 px`) default geometry, `rounded-sm` (`4 px`) for compact nav/header controls only, and the 3 shadows (`shadow-overlay`, `shadow-bottom-bar`, `shadow-print-preview`).
- Shared components table: document `Button variant="signal"`, `StatusChip appearance="dot" | "solid"`, `AdminPageHeader kicker`, and `AdminNav` orange active left rail.

- [ ] **Step 2: Update `design-system/janitorial/pages/admin.md`, `design-system/janitorial/pages/phone.md`, and `docs/agents/frontend-standards.md`**

Apply these targeted updates:
- `design-system/janitorial/pages/admin.md`: note `AdminLoginPage` desktop (`>= 1024 px`) split-screen editorial panel (`#09090B` left rail + light form right), `CoveragePanel` Swiss hairline Metric + `6 px` horizontal progress bar, `AreaResults` `font-mono` code separation, and retained 240 px 3-group sidebar with orange left rail (`facility-0243`, `facility-0246`).
- `design-system/janitorial/pages/phone.md`: note `NextJob` urgent dark header + solid `StatusChip` + `1.5 px` signal/rework border, `MyWorkPage` `h-2` progress bar, `AttendanceTimeline` horizontal step strip, `BottomBar` `shadow-bottom-bar`, and `MyBuildingPage` unified unselected `FilterTile` surfaces (`facility-0245`, `facility-0246`).
- `docs/agents/frontend-standards.md`: update Look & Accessibility bullets 5 and 9:
  - Replace "Blue means 'can be pressed'..." with "Ink (`--color-accent`, `#09090B`) is the primary action color; Signal Orange (`--color-signal` `#EA580C` for UI marks/borders/rails >= 3:1, `--color-signal-text` `#C2410C` for text and `variant="signal"` CTAs >= 4.5:1) marks brand, kickers, urgent focus, and priority CTAs (`facility-0242`)."
  - Replace "Device font only (facility-0072); never load a web font." with "Self-hosted tri-font system via `@fontsource` (`Anuphan`, `IBM Plex Sans Thai Looped`, `JetBrains Mono`, `facility-0244`); never load fonts from third-party CDNs."

- [ ] **Step 3: Update `docs/adr/README.md`**

Read the end of `docs/adr/README.md` and append links for `facility-0242` through `facility-0246` following the file's existing index format, updating the latest ADR number header to `facility-0246`.

- [ ] **Step 4: Verify no broken links or emojis in updated docs**

Run:
```bash
git diff --stat design-system/ docs/agents/frontend-standards.md docs/adr/README.md
```
Expected: 5 documentation files modified cleanly, zero emojis.

- [ ] **Step 5: Commit**

```bash
git add design-system/janitorial/MASTER.md design-system/janitorial/pages/admin.md design-system/janitorial/pages/phone.md docs/agents/frontend-standards.md docs/adr/README.md
git commit -m "docs: update design system standards and ADR index for Showroom Minimal"
```

---

### Task 2: Install Self-Hosted Tri-Font Packages and Migrate `frontend/src/index.css` `@theme` Tokens

**Files:**
- Modify: `frontend/package.json`
- Modify: `frontend/src/main.tsx:1-24`
- Modify: `frontend/src/index.css:1-145`

**Interfaces:**
- Consumes: `@fontsource/anuphan`, `@fontsource/ibm-plex-sans-thai-looped`, `@fontsource/jetbrains-mono` npm packages.
- Produces: Registered Tailwind 4 utility classes `font-display`, `font-sans`, `font-mono`, `bg-bg`, `bg-surface`, `bg-surface-2`, `bg-row-hover`, `bg-ink-surface`, `border-ink-border`, `text-ink-muted`, `bg-accent`, `bg-accent-hover`, `bg-accent-subtle`, `bg-signal`, `text-signal`, `bg-signal-text`, `bg-signal-hover`, `text-signal-text`, `bg-signal-bg`, `border-signal-border`, `shadow-overlay`, `shadow-bottom-bar`, `shadow-print-preview`, `rounded-sm` (`4px`), `rounded-none` (`0px`).

- [ ] **Step 1: Install the three `@fontsource` packages**

Run:
```bash
npm --prefix frontend install @fontsource/anuphan @fontsource/ibm-plex-sans-thai-looped @fontsource/jetbrains-mono
```
Expected: All three packages added to `frontend/package.json` `dependencies` with lockfile updated.

- [ ] **Step 2: Import only the required font weights in `frontend/src/main.tsx`**

Add these imports immediately before `import './index.css';` in `frontend/src/main.tsx`:
```ts
import '@fontsource/anuphan/500.css';
import '@fontsource/anuphan/600.css';
import '@fontsource/ibm-plex-sans-thai-looped/400.css';
import '@fontsource/ibm-plex-sans-thai-looped/500.css';
import '@fontsource/ibm-plex-sans-thai-looped/600.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import '@fontsource/jetbrains-mono/700.css';
import './index.css';
```

- [ ] **Step 3: Replace `@theme` and base typography rules in `frontend/src/index.css`**

Update lines 1–145 of `frontend/src/index.css` with the exact Showroom Minimal tokens (keeping `@page`, tap keyframes, and motion keyframes on lines 146–290 intact):
```css
/*
 * facility-0086: Tailwind 4 with its preflight. This is the only CSS file in the frontend: tokens, base rules, @page and
 * the tap/motion animations; every page styles itself with utilities.
 */
@import 'tailwindcss';

/*
 * Showroom Minimal (facility-0242..0246), documented in design-system/janitorial/MASTER.md: when the two disagree,
 * this block is right and MASTER.md is fixed in the same change. Tailwind's own colours, sizes, radii, shadows and
 * fonts are cleared, so only registered utilities exist.
 */
@theme {
  --color-*: initial;
  --text-*: initial;
  --radius-*: initial;
  --font-*: initial;
  --shadow-*: initial;

  /* Tri-font system (facility-0244): self-hosted via @fontsource */
  --font-display: 'Anuphan', system-ui, -apple-system, 'Segoe UI', 'Noto Sans Thai', sans-serif;
  --font-sans: 'IBM Plex Sans Thai Looped', system-ui, -apple-system, 'Segoe UI', 'Leelawadee UI', 'Noto Sans Thai', sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;

  /* Swiss Hairline Neutral Palette (facility-0242) */
  --color-bg: #fafafa;
  --color-surface: #ffffff;
  --color-surface-2: #f4f4f5;      /* table heads, selected sidebar nav, inactive rows */
  --color-row-hover: #f8f8fa;      /* subtle table row hover */
  --color-skeleton: #e4e4e7;       /* loading boxes, meter tracks */
  --color-text: #09090b;           /* 19.8:1 on surface */
  --color-text-2: #52525b;         /* 7.5:1 on surface */
  --color-text-3: #3f3f46;         /* 10.4:1 on surface: unselected menu items */
  --color-border: #e4e4e7;         /* 1px hairline dividers and frames */
  --color-border-control: #85858f; /* >= 3.6:1 control outlines */
  --color-ink-surface: #09090b;    /* Admin Login editorial rail & urgent NextJob banner */
  --color-ink-border: #27272a;     /* dividers inside dark ink surfaces */
  --color-ink-muted: #a1a1aa;      /* secondary copy on dark ink surfaces (7.9:1) */
  --color-backdrop: rgb(9 9 11 / 0.45);

  /* Primary Action (Ink) & Signal Orange Accent (facility-0242) */
  --color-accent: #09090b;         /* primary CTA, focus ring (19.8:1) */
  --color-accent-hover: #27272a;   /* 14.6:1 */
  --color-accent-subtle: #f4f4f5;  /* selected toggle/segmented/choice tile */
  --color-on-accent: #ffffff;      /* text on ink, signal-text, danger, or solid status fills */
  --color-signal: #ea580c;         /* UI-only non-text: Signal Square, 1.5px urgent borders, active rails, bars (3.57:1 >= 3:1) */
  --color-signal-text: #c2410c;    /* text & filled signal button background with white text (5.17:1 >= 4.5:1) */
  --color-signal-hover: #9a3412;   /* 7.4:1 */
  --color-signal-bg: #fff7ed;
  --color-signal-border: #fed7aa;

  /* Status tokens (facility-0047, always paired with Thai words) */
  --color-rework: #dc2626;
  --color-rework-bg: #fef2f2;
  --color-rework-border: #fecaca;
  --color-rework-strong: #b91c1c;
  --color-overdue: #c2410c;
  --color-overdue-bg: #fff7ed;
  --color-overdue-border: #fed7aa;
  --color-overdue-strong: #9a3412;
  --color-pending: #0f766e;
  --color-pending-bg: #f0fdfa;
  --color-pending-border: #99f6e4;
  --color-passed: #047857;
  --color-passed-bg: #ecfdf5;
  --color-passed-border: #a7f3d0;
  --color-passed-strong: #065f46;
  --color-idle: #52525b;
  --color-idle-bg: #f4f4f5;
  --color-idle-border: #e4e4e7;
  --color-break: #6941c6;
  --color-break-bg: #f4f1fb;
  --color-break-border: #d9cff2;

  /* Fixed 7-step scale: phone body 16px, Admin body 14px, floor 13px */
  --text-xs: 13px;
  --text-xs--line-height: 1.5;
  --text-sm: 14px;
  --text-sm--line-height: 1.5;
  --text-base: 16px;
  --text-base--line-height: 1.5;
  --text-lg: 18px;
  --text-lg--line-height: 1.5;
  --text-xl: 20px;
  --text-xl--line-height: 1.3;
  --text-2xl: 24px;
  --text-2xl--line-height: 1.3;
  --text-3xl: 30px;
  --text-3xl--line-height: 1.3;

  /* Printed QR sign (D5) unchanged per facility-0087 rule 8 */
  --color-sign-ink: #000000;
  --color-sign-soft: #333333;
  --color-sign-cut: #9aa3a4;
  --color-sign-paper: #ffffff;
  --text-sign-url: 6.5pt;
  --text-sign-url--line-height: 1.25;
  --text-sign-meta: 9pt;
  --text-sign-meta--line-height: 1.25;
  --text-sign-label: 11pt;
  --text-sign-label--line-height: 1.25;
  --text-sign-name: 16pt;
  --text-sign-name--line-height: 1.25;
  --text-sign-name-big: 24pt;
  --text-sign-name-big--line-height: 1.25;

  --spacing: 4px;

  /* Sharp Showroom geometry (facility-0245): 0px default, 4px only for compact nav pills/small controls */
  --radius-sm: 4px;
  --radius-md: 0px;
  --radius-lg: 0px;

  /* Functional shadows only (resting cards have no shadow) */
  --shadow-overlay: 0 12px 32px rgb(9 9 11 / 0.18);
  --shadow-bottom-bar: 0 -2px 8px rgb(9 9 11 / 0.06);
  --shadow-print-preview: 0 4px 14px rgb(9 9 11 / 0.08);

  --container-mobile: 480px;
  --container-content: 1216px;
  --container-sidebar: 240px;
}

@layer base {
  :focus-visible {
    outline: 3px solid var(--color-accent);
    outline-offset: 2px;
  }

  html {
    scroll-padding-top: 72px;
  }

  body {
    min-height: 100vh;
    background: var(--color-bg);
    color: var(--color-text);
    font-size-adjust: from-font;
  }

  @supports not (font-size-adjust: from-font) {
    body {
      line-height: 1.55;
    }
  }

  h1,
  h2,
  h3,
  h4 {
    font-family: var(--font-display);
  }

  #root {
    min-height: 100vh;
  }
}
```

- [ ] **Step 4: Build and test to verify font bundling and JS gzip budget**

Run:
```bash
npm --prefix frontend run build && NODE_ENV=test npm --prefix frontend test -- src/shared/components/Chips.test.tsx
```
Expected:
- Build succeeds with main JS bundle `<= 200 kB` gzip (`facility-0062`), WOFF2 assets emitted under `dist/assets/`.
- `Chips.test.tsx` passes.

- [ ] **Step 5: Commit**

```bash
git add frontend/package.json frontend/package-lock.json frontend/src/main.tsx frontend/src/index.css
git commit -m "feat(frontend): add self-hosted tri-font packages and Showroom Minimal CSS tokens"
```

---

### Task 3: Upgrade Shared UI Primitives (`styles.ts`, `StatusChip`, `Boxes`, `KpiCard`, `Modal`, `BottomBar`, `ResultScreen`)

**Files:**
- Modify: `frontend/src/shared/components/styles.ts:32-184`
- Modify: `frontend/src/shared/components/StatusChip.tsx:1-46`
- Modify: `frontend/src/shared/components/Boxes.tsx:55-80`
- Modify: `frontend/src/shared/components/KpiCard/KpiCard.tsx:48-85`
- Modify: `frontend/src/shared/components/Modal.tsx:95-145`
- Modify: `frontend/src/shared/components/BottomBar.tsx:9-21`
- Modify: `frontend/src/shared/components/ResultScreen.tsx:30-46`
- Test: `frontend/src/shared/components/Chips.test.tsx`
- Test: `frontend/src/shared/components/Boxes.test.tsx`

**Interfaces:**
- Consumes: Registered `@theme` tokens from Task 2 (`font-display`, `font-mono`, `bg-signal-text`, `bg-signal-hover`, `bg-row-hover`, `shadow-bottom-bar`).
- Produces:
  - `ButtonVariant`: `'primary' | 'signal' | 'secondary' | 'danger' | 'dangerSolid' | 'link' | 'add'` in `styles.ts`.
  - `StatusChip({ status, size = 'md', fixed = false, appearance = 'dot' })` in `StatusChip.tsx`.
  - `Table` with row hover (`[:where(&_tbody_tr:hover)]:bg-row-hover`) and `font-display` table header cells.
  - `BottomBar` with `shadow-bottom-bar`.

- [ ] **Step 1: Write failing tests in `frontend/src/shared/components/Chips.test.tsx`**

Append tests verifying `StatusChip` `appearance="dot"` (default) and `appearance="solid"`, plus `buttonClass('signal', 'desk')`:
```tsx
import { buttonClass } from './styles';

it('StatusChip defaults to dot appearance with hidden marker and supports solid urgent appearance', () => {
  const { container, rerender } = render(<StatusChip status="Overdue" />);
  expect(container.firstChild).toHaveTextContent('เลยเวลา');
  expect(container.querySelector('[aria-hidden="true"]')).toBeInTheDocument();

  rerender(<StatusChip status="Rework" appearance="solid" />);
  expect(container.firstChild).toHaveTextContent('ต้องแก้ไข');
  for (const icon of container.querySelectorAll('svg')) expect(icon).toHaveAttribute('aria-hidden', 'true');
});

it('buttonClass supports the signal variant for priority actions', () => {
  expect(buttonClass('signal', 'desk')).toContain('bg-signal-text');
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `NODE_ENV=test npm --prefix frontend test -- src/shared/components/Chips.test.tsx`
Expected: FAIL because `StatusChip` does not accept `appearance` and `ButtonVariant` does not include `'signal'`.

- [ ] **Step 3: Implement updates across the shared primitives**

1. **`frontend/src/shared/components/styles.ts`**:
   - Extend `ButtonVariant` to `'primary' | 'signal' | 'secondary' | 'danger' | 'dangerSolid' | 'link' | 'add'`.
   - Update `buttonBase` to use `font-display rounded-none` (removing `rounded-md`).
   - Add `signal` entry to `buttonVariants`:
     ```ts
     signal: `border-signal-text bg-signal-text text-on-accent no-underline not-disabled:hover:border-signal-hover not-disabled:hover:bg-signal-hover ${greyWhenDisabled}`,
     ```
   - Update `inputBase`, `toggleClass`, `noteClass`, `boxClass`, and `statusScreenClass.card` to `rounded-none` (`toggleClass` adds `font-display`).
   - Update `linkClass` to `text-text underline decoration-border-control underline-offset-4 hover:decoration-text ${focusRing}`.
2. **`frontend/src/shared/components/StatusChip.tsx`**:
   ```tsx
   import type { PointStatus } from '../api/types';
   import { pointStatusLabel } from '../utils/labels';
   import { statusIcon } from './styles';

   const dotColor: Record<PointStatus, string> = {
     Rework: 'bg-rework',
     Overdue: 'bg-signal',
     PendingInspection: 'bg-pending',
     Passed: 'bg-passed',
     NotYetDone: 'bg-idle',
     BeforeFirstRound: 'bg-idle',
     OffHours: 'bg-idle',
   };

   const dotTextTone: Record<PointStatus, string> = {
     Rework: 'text-rework-strong',
     Overdue: 'text-overdue',
     PendingInspection: 'text-text',
     Passed: 'text-text',
     NotYetDone: 'text-text-2',
     BeforeFirstRound: 'text-text-2',
     OffHours: 'text-text-2',
   };

   const solidTone: Record<PointStatus, string> = {
     Rework: 'border-rework bg-rework text-on-accent',
     Overdue: 'border-overdue bg-overdue text-on-accent',
     PendingInspection: 'border-pending bg-pending text-on-accent',
     Passed: 'border-passed bg-passed text-on-accent',
     NotYetDone: 'border-idle bg-idle text-on-accent',
     BeforeFirstRound: 'border-idle bg-idle text-on-accent',
     OffHours: 'border-idle bg-idle text-on-accent',
   };

   const dotSizes = {
     md: 'min-h-7 text-sm',
     lg: 'min-h-8 text-base',
   } as const;

   const solidSizes = {
     md: 'min-h-7 px-2.5 text-sm',
     lg: 'min-h-8 px-3 text-base',
   } as const;

   interface StatusChipProps {
     status: PointStatus;
     size?: 'md' | 'lg';
     fixed?: boolean;
     appearance?: 'dot' | 'solid';
   }

   export function StatusChip({ status, size = 'md', fixed = false, appearance = 'dot' }: StatusChipProps) {
     if (appearance === 'solid') {
       const Icon = statusIcon[status];
       const width = fixed ? 'w-31 justify-center' : '';
       return (
         <span
           className={`inline-flex items-center gap-1.5 rounded-none border font-display font-semibold whitespace-nowrap ${solidTone[status]} ${solidSizes[size]} ${width}`}
         >
           <Icon aria-hidden="true" className="size-4 shrink-0" />
           {pointStatusLabel[status]}
         </span>
       );
     }

     const width = fixed ? 'w-31' : '';
     return (
       <span
         className={`inline-flex items-center gap-2 font-display font-medium whitespace-nowrap ${dotTextTone[status]} ${dotSizes[size]} ${width}`}
       >
         <span aria-hidden="true" className={`size-2 shrink-0 rounded-full ${dotColor[status]}`} />
         {pointStatusLabel[status]}
       </span>
     );
   }
   ```
3. **`frontend/src/shared/components/Boxes.tsx`**:
   - On `Table`, update `<table>` classes to add `[:where(&_thead_th)]:bg-bg [:where(&_thead_th)]:font-display [:where(&_thead_th)]:font-medium [:where(&_tbody_tr:hover)]:bg-row-hover`, and outer wrapper from `rounded-lg` to `rounded-none`.
4. **`frontend/src/shared/components/KpiCard/KpiCard.tsx`**:
   - Change outer `rounded-lg` to `rounded-none`, numeric value wrapper to `font-mono text-2xl/tight font-bold text-text tabular-nums`, and progress bar track/fill from `h-2 rounded-sm` to `h-1.5 rounded-none`.
5. **`frontend/src/shared/components/Modal.tsx`**:
   - Change `Modal` `rounded-lg` to `rounded-none` and `Sheet` `rounded-t-lg` to `rounded-none` (handle bar `rounded-none`).
6. **`frontend/src/shared/components/BottomBar.tsx`**:
   - Add `shadow-bottom-bar` to the sticky variant (`'sticky bottom-0 ... border-t border-border bg-surface shadow-bottom-bar ...'`).
7. **`frontend/src/shared/components/ResultScreen.tsx`**:
   - Add `shadow-bottom-bar` to the sticky bottom bar container and `font-display` on `<h1>`.

- [ ] **Step 4: Run tests and lint**

Run:
```bash
NODE_ENV=test npm --prefix frontend test -- src/shared/components/Chips.test.tsx src/shared/components/Boxes.test.tsx && npm --prefix frontend run lint
```
Expected: All tests PASS, 0 lint errors.

- [ ] **Step 5: Commit**

```bash
git add frontend/src/shared/components/styles.ts frontend/src/shared/components/StatusChip.tsx frontend/src/shared/components/Boxes.tsx frontend/src/shared/components/KpiCard/KpiCard.tsx frontend/src/shared/components/Modal.tsx frontend/src/shared/components/BottomBar.tsx frontend/src/shared/components/ResultScreen.tsx frontend/src/shared/components/Chips.test.tsx
git commit -m "feat(frontend): migrate shared UI primitives to Showroom Minimal"
```

---

### Task 4: Upgrade Navigation Shells, Brand Lockup, and `AdminPageHeader`

**Files:**
- Modify: `frontend/src/shared/components/ProjectLogo.tsx:1-13`
- Modify: `frontend/src/shared/components/AdminNav.tsx:59-191`
- Modify: `frontend/src/shared/components/AdminPageHeader/type.ts:1-18`
- Modify: `frontend/src/shared/components/AdminPageHeader/AdminPageHeader.tsx:1-31`
- Modify: `frontend/src/shared/components/SupervisorNav/SupervisorNav.tsx:6-96`
- Modify: `frontend/src/shared/components/CleanerBottomNav/CleanerBottomNav.tsx:6-56`
- Modify: `frontend/src/shared/components/AppLayout.tsx:48-151`
- Test: `frontend/src/shared/components/AdminNav.test.tsx`
- Test: `frontend/src/shared/components/SupervisorNav/SupervisorNav.test.tsx`

**Interfaces:**
- Consumes: Tokens from Task 2 and `focusRing` from Task 3.
- Produces:
  - `ProjectLogo({ compact?: boolean; dark?: boolean })` rendering the Showroom Minimal `Signal Square` + typographic lockup with accessible label `Janitorial Management Dashboard`.
  - `AdminPageHeader({ kicker?, title, titleSize?, subtitle?, badge?, actions?, back?, className? })` with optional `font-mono text-signal-text` kicker and `border-b border-border pb-4`.

- [ ] **Step 1: Write failing tests for `AdminPageHeader` kicker and `AdminNav` Showroom styling**

Add a test in `frontend/src/shared/components/AdminNav.test.tsx` verifying the 3-group sidebar still exposes all 12 links and the reserved alert badge, plus a quick unit check in a new or existing header test verifying `AdminPageHeader` renders `kicker`:
```tsx
import { AdminPageHeader } from './AdminPageHeader/AdminPageHeader';

it('renders optional mono kicker above the page heading', () => {
  render(<AdminPageHeader kicker="01 / OVERVIEW" title="ภาพรวมหน้างาน" />);
  expect(screen.getByText('01 / OVERVIEW')).toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 1, name: 'ภาพรวมหน้างาน' })).toBeInTheDocument();
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `NODE_ENV=test npm --prefix frontend test -- src/shared/components/AdminNav.test.tsx`
Expected: FAIL because `AdminPageHeaderProps` does not yet accept `kicker`.

- [ ] **Step 3: Implement navigation and header updates**

1. **`frontend/src/shared/components/ProjectLogo.tsx`**:
   ```tsx
   export function ProjectLogo({ compact = false, dark = false }: { compact?: boolean; dark?: boolean }) {
     return (
       <div className="inline-flex min-w-0 items-center gap-2.5">
         <span aria-hidden="true" className={compact ? 'size-2.5 shrink-0 bg-signal' : 'size-3 shrink-0 bg-signal'} />
         <div className="flex min-w-0 flex-col">
           <span
             className={`truncate font-display font-semibold tracking-wide ${
               compact ? 'text-sm' : 'text-base'
             } ${dark ? 'text-on-accent' : 'text-text'}`}
           >
             FACILITY OPS
           </span>
           <span
             className={`truncate font-mono text-xs ${
               dark ? 'text-ink-muted' : 'text-text-2'
             }`}
           >
             Janitorial Management Dashboard
           </span>
         </div>
       </div>
     );
   }
   ```
2. **`frontend/src/shared/components/AdminNav.tsx`**:
   - Keep `adminGroups` (3 groups, 12 links) and reserved `w-12` alert slot unchanged (`facility-0243`).
   - Update link classes:
     ```ts
     const linkClass = `flex min-h-12 items-center gap-2.5 rounded-none border-l-2 border-transparent px-2.5 font-display text-sm no-underline transition-colors duration-150 lg:min-h-10 ${focusRing}`;
     const idleClass = 'font-medium text-text-3 hover:bg-bg hover:text-text';
     const activeClass = 'border-l-signal bg-surface-2 font-semibold text-text';
     ```
   - Update group headings to `px-2.5 pb-1 font-mono text-xs font-medium text-text-2`.
   - Update alert badge to `rounded-none bg-rework px-1.5 font-mono text-xs font-bold text-on-accent tabular-nums`.
   - Update mobile Drawer trigger button to `rounded-sm border border-border-control bg-surface px-3 font-display text-sm font-semibold text-text` and footer container to `rounded-none border border-border bg-bg px-3 py-2.5 text-sm`.
3. **`frontend/src/shared/components/AdminPageHeader/type.ts` & `AdminPageHeader.tsx`**:
   - Add `kicker?: string;` to `AdminPageHeaderProps`.
   - Render `{kicker && <p className="font-mono text-xs font-medium tracking-wider text-signal-text uppercase">{kicker}</p>}` above the `<h1>`.
   - Update `<header>` wrapper to include `border-b border-border pb-4` and `<h1>` to `font-display text-2xl font-semibold text-text`.
4. **`frontend/src/shared/components/SupervisorNav/SupervisorNav.tsx`**:
   - Top switcher (`>= 768 px`): `rounded-none border-0 bg-transparent p-0 gap-1` with items using `rounded-sm font-display` (`itemActive = 'bg-surface-2 text-text font-semibold'`, `itemIdle = 'font-medium text-text-2 hover:bg-bg hover:text-text'`).
   - Mobile `SupervisorBottomNav`: `rounded-none border-t-2 border-transparent` on tabs, active `border-t-signal bg-surface text-text font-semibold`.
5. **`frontend/src/shared/components/CleanerBottomNav/CleanerBottomNav.tsx`**:
   - Update `tabBase` to `rounded-none border-t-2 border-transparent font-display`, `tabActive = 'border-t-signal bg-surface text-text font-semibold'`, `tabIdle = 'font-medium text-text-2 hover:text-text'`.
6. **`frontend/src/shared/components/AppLayout.tsx`**:
   - Update `SkipToContent` focus box from `focus:rounded-md` to `focus:rounded-none`.

- [ ] **Step 4: Run tests and lint**

Run:
```bash
NODE_ENV=test npm --prefix frontend test -- src/shared/components/AdminNav.test.tsx src/shared/components/SupervisorNav/SupervisorNav.test.tsx && npm --prefix frontend run lint
```
Expected: PASS, 0 lint errors.

- [ ] **Step 5: Commit**

```bash
git add frontend/src/shared/components/ProjectLogo.tsx frontend/src/shared/components/AdminNav.tsx frontend/src/shared/components/AdminNav.test.tsx frontend/src/shared/components/AdminPageHeader/ frontend/src/shared/components/SupervisorNav/SupervisorNav.tsx frontend/src/shared/components/CleanerBottomNav/CleanerBottomNav.tsx frontend/src/shared/components/AppLayout.tsx
git commit -m "feat(frontend): style Admin sidebar, Supervisor/Cleaner navs, and AdminPageHeader for Showroom Minimal"
```

---

### Task 5: Redesign Admin Overview (`CoveragePanel`, `OverviewPage`, `AreaResults`) and Split-Screen Admin Login (`/login/admin`)

**Files:**
- Modify: `frontend/src/pages/overview/CoveragePanel/CoveragePanel.tsx:1-61`
- Modify: `frontend/src/pages/overview/OverviewPage/OverviewPage.tsx:35-163`
- Modify: `frontend/src/pages/overview/AreaResults/AreaResults.tsx:12-193`
- Modify: `frontend/src/pages/auth/AdminLoginPage.tsx:1-86`
- Test: `frontend/src/pages/overview/OverviewPage/OverviewPage.test.tsx` (or nearest existing overview test)
- Test: `frontend/src/pages/auth/AdminLoginPage.test.tsx` (create if absent; check existing auth tests first)

**Interfaces:**
- Consumes: `AdminPageHeader` `kicker` (Task 4), `Table` hover & sharp borders (Task 3), `ProjectLogo` `dark` prop (Task 4), `font-mono`, `bg-ink-surface`, `text-signal`.
- Produces:
  - `CoveragePanel` rendering Swiss Hairline Metric + `h-1.5` horizontal progress bar (`role="progressbar"` when `metric.percent !== null`) with all `groups` drill-through buttons preserved.
  - `AreaResults` rendering `row.code` in `font-mono` separately from `row.name` inside `<th scope="row">`.
  - `AdminLoginPage` rendering Split-Screen Editorial layout on `>= 1024 px` (`lg:grid-cols-2`) while preserving all existing form labels, validation, `aria-busy`, and links.

- [ ] **Step 1: Write failing tests for `CoveragePanel` progressbar and `AdminLoginPage` editorial panel**

In `frontend/src/pages/overview/CoveragePanel/CoveragePanel.test.tsx` (create alongside `CoveragePanel.tsx`):
```tsx
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { CoveragePanel } from './CoveragePanel';

describe('CoveragePanel (Showroom Minimal)', () => {
  it('renders an accessible horizontal progress bar instead of a conic donut ring', () => {
    render(
      <CoveragePanel
        title="เข้าพื้นที่ครบ"
        metric={{ text: '94%', percent: 94, denominatorText: '68 / 72 พื้นที่', tone: 'passed' }}
        groups={[{ key: 'missing', label: 'ยังไม่มีคน', text: '4', tone: 'overdue', selected: false }]}
        onGroup={vi.fn()}
      />,
    );

    expect(screen.getByRole('progressbar', { name: 'เข้าพื้นที่ครบ' })).toHaveAttribute('aria-valuenow', '94');
    expect(screen.getByRole('button', { name: 'ยังไม่มีคน 4 พื้นที่' })).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `NODE_ENV=test npm --prefix frontend test -- src/pages/overview/CoveragePanel/CoveragePanel.test.tsx`
Expected: FAIL because current `CoveragePanel` has no `role="progressbar"`.

- [ ] **Step 3: Implement `CoveragePanel.tsx`, `OverviewPage.tsx`, `AreaResults.tsx`, and `AdminLoginPage.tsx`**

1. **`frontend/src/pages/overview/CoveragePanel/CoveragePanel.tsx`**:
   ```tsx
   import { focusRing } from '../../../shared/components/styles';
   import type { CoveragePanelProps, SwatchTone } from './type';

   const swatchToneClass: Record<SwatchTone, string> = {
     passed: 'bg-passed',
     pending: 'bg-pending',
     overdue: 'bg-signal',
     rework: 'bg-rework',
     idle: 'bg-idle',
   };

   const barFillClass = {
     passed: 'bg-passed',
     pending: 'bg-accent',
   } as const;

   /** Swiss Hairline KPI cell with left-aligned mono metric, 6px horizontal meter, and drill-through group triggers. */
   export function CoveragePanel({ title, metric, groups, onGroup }: CoveragePanelProps) {
     const clampedPercent = metric.percent !== null ? Math.max(0, Math.min(100, Math.round(metric.percent))) : null;

     return (
       <section className="flex min-w-0 flex-col gap-3 p-5">
         <h3 className="font-display text-sm font-medium text-text-2">{title}</h3>
         <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
           <p className="font-mono text-3xl/tight font-bold text-text tabular-nums">{metric.text}</p>
           {metric.denominatorText && (
             <p className="font-mono text-xs font-medium text-text-2 tabular-nums">{metric.denominatorText}</p>
           )}
         </div>
         {clampedPercent !== null && (
           <div
             role="progressbar"
             aria-label={title}
             aria-valuemin={0}
             aria-valuemax={100}
             aria-valuenow={clampedPercent}
             className="h-1.5 w-full overflow-hidden rounded-none bg-skeleton"
           >
             <div className={`h-full ${barFillClass[metric.tone]}`} style={{ width: `${clampedPercent}%` }} />
           </div>
         )}
         {metric.explanation && <p className="text-xs text-text-2">{metric.explanation}</p>}
         <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
           {groups.map((group) => (
             <button
               key={group.key}
               type="button"
               data-tap=""
               aria-pressed={group.selected}
               onClick={() => onGroup(group.key)}
               className={`inline-flex min-h-11 max-w-full cursor-pointer items-center gap-1.5 rounded-none border border-border bg-surface px-2.5 text-left font-display text-xs font-medium text-text transition-colors hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-on-accent lg:min-h-9 ${focusRing}`}
             >
               {group.tone && (
                 <span
                   aria-hidden="true"
                   className={`size-2 shrink-0 rounded-full ${swatchToneClass[group.tone]}`}
                 />
               )}
               <span>
                 {group.label} {group.text} พื้นที่
               </span>
             </button>
           ))}
         </div>
       </section>
     );
   }
   ```
2. **`frontend/src/pages/overview/OverviewPage/OverviewPage.tsx`**:
   - Pass `kicker="01 / EXECUTIVE OVERVIEW"` to `AdminPageHeader`.
   - Change the shift summary wrapper from `rounded-lg` to `rounded-none` and header padding to `border-b border-border px-5 py-3 font-display text-sm font-semibold`.
3. **`frontend/src/pages/overview/AreaResults/AreaResults.tsx`**:
   - Change outer section `rounded-lg` to `rounded-none`.
   - Inside `<th scope="row">`, render:
     ```tsx
     <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
       <span className="font-mono text-xs font-bold text-text-2">{row.code}</span>
       <span className="font-medium text-text">{row.name}</span>
     </div>
     ```
   - Style `entryBadge` with Showroom dot + Thai label (`size-2 rounded-full` + `font-display text-xs font-medium text-text`) and `reasonBadges` with sharp `rounded-none` hairline badges.
4. **`frontend/src/pages/auth/AdminLoginPage.tsx`**:
   - Wrap the page in `<div className="min-h-svh bg-bg text-sm text-text lg:grid lg:grid-cols-2">`.
   - Left column (`<aside className="hidden flex-col justify-between bg-ink-surface px-12 py-12 text-on-accent lg:flex" aria-hidden="true">` — or semantic landmark without duplicate `<h1>` so the form column owns the single `<h1>` `แอดมินเข้าสู่ระบบ`):
     - `<ProjectLogo dark />`
     - Mono kicker `00 / REAL-TIME FACILITY OPERATIONS` (`text-signal`)
     - Display headline `มาตรฐานใหม่แห่งการบริหารงานความสะอาดอาคาร` + concise description (`text-ink-muted`)
     - 3 numbered hairline spec rows (`01`, `02`, `03` with `border-t border-ink-border`)
     - Footer `กะเช้า 07:00–19:00 · กะดึก 19:00–07:00` and `เวอร์ชัน {buildCommit}`
   - Right column (`<main className="flex min-h-svh items-center justify-center px-4 py-12">`): keeps the exact existing form (`<h1>แอดมินเข้าสู่ระบบ</h1>`, `ชื่อผู้ใช้`, `รหัสผ่าน` + show/hide toggle, `Button variant="primary"`, `หน้าเข้าสู่ระบบของพนักงาน`, `เวอร์ชัน {buildCommit}`) with `rounded-none border border-border bg-surface p-6`.

- [ ] **Step 4: Run tests and lint**

Run:
```bash
NODE_ENV=test npm --prefix frontend test -- src/pages/overview/ src/pages/auth/ && npm --prefix frontend run lint
```
Expected: All overview and auth tests PASS, 0 lint errors.

- [ ] **Step 5: Commit**

```bash
git add frontend/src/pages/overview/CoveragePanel/CoveragePanel.tsx frontend/src/pages/overview/CoveragePanel/CoveragePanel.test.tsx frontend/src/pages/overview/OverviewPage/OverviewPage.tsx frontend/src/pages/overview/AreaResults/AreaResults.tsx frontend/src/pages/auth/AdminLoginPage.tsx
git commit -m "feat(frontend): redesign Overview metrics, AreaResults, and Split-Screen AdminLoginPage"
```

---

### Task 6: Redesign Cleaner Mobile (`NextJob`, `MyWorkPage`, `AttendanceTimeline`), Supervisor (`MyBuildingPage`, `ScheduleContextBar`), and D5 Preview (`PrintSignsPage`)

**Files:**
- Modify: `frontend/src/pages/my-work/NextJob.tsx:1-53`
- Modify: `frontend/src/pages/my-work/MyWorkPage.tsx:175-216`
- Modify: `frontend/src/pages/check-in/AttendanceTimeline.tsx:42-106`
- Modify: `frontend/src/pages/my-building/MyBuildingPage.tsx:78-149`
- Modify: `frontend/src/pages/schedules/SchedulePage/ScheduleContextBar.tsx:46-84`
- Modify: `frontend/src/pages/print-signs/PrintSignsPage.tsx:118-125`
- Test: `frontend/src/pages/my-work/MyWorkPage.test.tsx` (or check exact test path)
- Test: `frontend/src/pages/my-building/MyBuildingPage.test.tsx`
- Test: `frontend/src/pages/check-in/CheckInPage/CheckInPage.test.tsx` (or nearest check-in test)

**Interfaces:**
- Consumes: `StatusChip` `appearance="solid"` (Task 3), `bg-ink-surface`, `border-signal`, `bg-signal-bg`, `border-signal-border`, `shadow-print-preview` (Task 2).
- Produces: Outdoor-legible `NextJob`, `h-2` `MyWorkPage` meter, horizontal step progress strip in `AttendanceTimeline`, unbiased `FilterTile` defaults in `MyBuildingPage`, `border-2 border-accent` `ScheduleContextBar`, and `shadow-print-preview print:shadow-none` on D5 `PrintSignsPage`.

- [ ] **Step 1: Write failing tests for `MyBuildingPage` unselected `FilterTile` and `AttendanceTimeline` step strip**

In `frontend/src/pages/my-building/MyBuildingPage.test.tsx`, add an assertion that none of the 3 filter tiles starts with `aria-pressed="true"` and all 3 share neutral unselected styling (`bg-surface`) until clicked.
In `frontend/src/pages/check-in/AttendanceTimeline.test.tsx` (create alongside `AttendanceTimeline.tsx`):
```tsx
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AttendanceTimeline } from './AttendanceTimeline';

describe('AttendanceTimeline (Showroom Minimal)', () => {
  it('renders a visual step progress bar alongside the ordered attendance list', () => {
    render(
      <AttendanceTimeline
        attendance={{
          shift: 'Day',
          events: [{ eventType: 'ShiftIn', occurredAt: '2026-12-04T07:02:00+07:00', withinRadius: true }],
          actions: [
            { eventType: 'ShiftIn', state: 'recorded', occurredAt: '2026-12-04T07:02:00+07:00' },
            { eventType: 'Break1Out', state: 'pending', expectedAt: '2026-12-04T11:00:00+07:00' },
            { eventType: 'Break1In', state: 'pending' },
            { eventType: 'ShiftOut', state: 'pending' },
          ],
        }}
        next="Break1Out"
      />,
    );

    expect(screen.getByRole('progressbar', { name: 'ความคืบหน้าการลงเวลา' })).toHaveAttribute('aria-valuenow', '1');
    expect(screen.getByRole('list', { name: 'วันนี้' })).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `NODE_ENV=test npm --prefix frontend test -- src/pages/check-in/AttendanceTimeline.test.tsx`
Expected: FAIL because `AttendanceTimeline` does not yet render `role="progressbar"`.

- [ ] **Step 3: Implement updates across the 6 page files**

1. **`frontend/src/pages/my-work/NextJob.tsx`**:
   - For `Rework` and `Overdue`, set `{ frame: 'border-2 border-rework', band: 'bg-ink-surface', heading: 'text-on-accent', solidChip: true }` (or `border-signal` for `Overdue`); for neutral (`NotYetDone`), `{ frame: 'border border-border', band: 'bg-surface-2', heading: 'text-text', solidChip: false }`.
   - Render `<StatusChip status={point.status} appearance={look.solidChip ? 'solid' : 'dot'} />`.
   - Upgrade point heading to `font-display text-xl font-semibold wrap-break-word`.
   - Wrap `{issue && ...}` in a sharp callout box: `border border-rework-border bg-rework-bg px-3 py-2 text-sm font-semibold text-rework-strong`.
   - Change outer `rounded-lg` and icon box `rounded-md` to `rounded-none`.
2. **`frontend/src/pages/my-work/MyWorkPage.tsx`**:
   - Change shift summary card `rounded-lg` to `rounded-none`, progress track/fill from `h-1.5 rounded-sm` to `h-2 rounded-none`, and wrap `ส่งแล้ว ${sent} จาก ${total} จุด` in `font-mono font-bold`.
3. **`frontend/src/pages/check-in/AttendanceTimeline.tsx`**:
   - Compute `const rows = timelineRows(attendance);` and `const recordedCount = rows.filter((r) => r.state === 'recorded').length;`.
   - Render a compact Showroom step strip above `<ol>`:
     ```tsx
     <div className="flex flex-col gap-3">
       <div
         role="progressbar"
         aria-label="ความคืบหน้าการลงเวลา"
         aria-valuemin={0}
         aria-valuemax={rows.length}
         aria-valuenow={recordedCount}
         className="grid gap-1"
         style={{ gridTemplateColumns: `repeat(${rows.length}, minmax(0, 1fr))` }}
       >
         {rows.map((row) => {
           const recorded = row.state === 'recorded';
           const isNext = !recorded && row.eventType === next && row.state !== 'not-applicable';
           const barClass = recorded ? 'bg-accent' : isNext ? 'bg-signal' : 'bg-skeleton';
           return <span key={row.eventType} aria-hidden="true" className={`h-1.5 ${barClass}`} />;
         })}
       </div>
       <ol className="m-0 flex list-none flex-col divide-y divide-border overflow-hidden rounded-none border border-border bg-surface p-0" aria-label="วันนี้">
         {/* rows with isNext highlighted in bg-signal-bg, mono step index, mono timestamps */}
       </ol>
     </div>
     ```
4. **`frontend/src/pages/my-building/MyBuildingPage.tsx`**:
   - Change all 3 `FilterTile` `look` props to use neutral `border-border bg-surface` (with status icon colors `text-pending`, `text-rework`, `text-passed`).
   - On `FilterTile` button: use `rounded-none`, `pressed ? 'border-2 border-accent bg-surface-2' : 'border border-border bg-surface hover:border-accent'`, and `font-mono text-2xl/tight font-bold text-text tabular-nums` on `{count}`.
   - Pass `kicker="02 / SUPERVISOR DESK"` to `AdminPageHeader`.
5. **`frontend/src/pages/schedules/SchedulePage/ScheduleContextBar.tsx`**:
   - Update outer `<section>` from `rounded-lg border border-border bg-surface` to `rounded-none border-2 border-accent bg-surface`.
   - Update selected indicator badge from `rounded-md` to `rounded-none` and mobile shift row group from `rounded-md` to `rounded-none`.
6. **`frontend/src/pages/print-signs/PrintSignsPage.tsx`**:
   - Line 120: add `shadow-print-preview print:shadow-none` to `sheetClass` without changing any `mm`, `grid`, or `pt` measurement.

- [ ] **Step 4: Run tests and lint**

Run:
```bash
NODE_ENV=test npm --prefix frontend test -- src/pages/my-work/ src/pages/check-in/ src/pages/my-building/ src/pages/schedules/ && npm --prefix frontend run lint
```
Expected: PASS, 0 lint errors.

- [ ] **Step 5: Commit**

```bash
git add frontend/src/pages/my-work/NextJob.tsx frontend/src/pages/my-work/MyWorkPage.tsx frontend/src/pages/check-in/AttendanceTimeline.tsx frontend/src/pages/check-in/AttendanceTimeline.test.tsx frontend/src/pages/my-building/MyBuildingPage.tsx frontend/src/pages/my-building/MyBuildingPage.test.tsx frontend/src/pages/schedules/SchedulePage/ScheduleContextBar.tsx frontend/src/pages/print-signs/PrintSignsPage.tsx
git commit -m "feat(frontend): redesign Cleaner mobile, Supervisor controls, and D5 preview for Showroom Minimal"
```

---

### Task 7: Full Verification Gate, `unslop-ui` Audit, Playwright Accessibility Check, and `docs/handoff.md` Update

**Files:**
- Modify: `docs/handoff.md` (prepend summary and exact observed test/build/audit numbers)

**Interfaces:**
- Consumes: All completed changes from Tasks 1–6.
- Produces: Verified build, 0 lint errors, 100% passing unit tests, 0 high `unslop-ui` findings, 0 axe-core WCAG AA violations, and updated `docs/handoff.md`.

- [ ] **Step 1: Run full frontend lint, unit test suite, and production build**

Run:
```bash
npm --prefix frontend run lint && NODE_ENV=test npm --prefix frontend test && npm --prefix frontend run build
```
Expected:
- Lint: 0 errors.
- Unit tests: all files and tests pass, 0 failed, 0 skipped.
- Build: succeeds, main JS bundle `<= 200 kB` gzip (`facility-0062`), note exact JS gzip, CSS gzip, and WOFF2 asset sizes.

- [ ] **Step 2: Run `unslop-ui` deterministic scanner**

Run:
```bash
python3 .agents/skills/unslop-ui/scripts/devibe_scan.py frontend/src
```
Expected: **0 high findings**; inspect any medium hits to confirm they are intentional geometry (`Spinner`, `StatusChip` dot, `AttendanceTimeline`, `ResultScreen`).

- [ ] **Step 3: Run Playwright accessibility & functional E2E check (if local backend/MySQL stack is available)**

Run:
```bash
E2E_HEADLESS=1 E2E_SLOW_MO=0 bash scripts/e2e.sh run --dataset large accessibility.spec.ts
```
Expected: `accessibility.spec.ts` passes with **0 critical/serious WCAG AA violations** (confirming Signal Orange `#C2410C` and all Showroom status tokens pass `@axe-core/playwright`). Do NOT overwrite `visual-regression.spec.ts` baseline snapshots until the owner visually approves rendered desktop (`1280 px`), mobile (`375 px`), real iPhone/Android outdoor checks, and a real A4 D5 test print.

- [ ] **Step 4: Update `docs/handoff.md` and commit**

Record the exact verified counts, bundle sizes, `devibe_scan.py` score, and pending owner real-device / D5 print sign-off checklist at the top of `docs/handoff.md`, then commit:
```bash
git add docs/handoff.md
git commit -m "docs: record Showroom Minimal frontend redesign verification in handoff"
```

---

## Self-Review Checklist (Completed by Plan Author)

1. **Spec coverage:** Every section of `docs/superpowers/specs/2026-12-04-showroom-minimal-redesign-design.md` maps directly to a task:
   - §5 Docs & ADR index first -> Task 1
   - §2.1 Tri-font self-hosted `@fontsource` + §2.2–2.3 `@theme` tokens -> Task 2
   - §3 Shared primitives (`styles.ts`, `Button`, `StatusChip`, `Boxes`, `KpiCard`, `Modal`, `BottomBar`, `ResultScreen`) -> Task 3
   - §3 Navigation shells (`ProjectLogo`, `AppLayout`, `AdminNav`, `AdminPageHeader`, `SupervisorNav`, `CleanerBottomNav`) -> Task 4
   - §4.1–4.2 Overview (`CoveragePanel`, `OverviewPage`, `AreaResults`) & Split-Screen `/login/admin` -> Task 5
   - §4.3–4.5 Cleaner mobile (`NextJob`, `MyWorkPage`, `AttendanceTimeline`), Supervisor (`MyBuildingPage`, `ScheduleContextBar`), D5 (`PrintSignsPage`) -> Task 6
   - §6 Verification, `unslop-ui`, axe-core a11y, bundle budget & `handoff.md` -> Task 7
2. **Placeholder scan:** Zero occurrences of TBD/TODO/implement-later; concrete code blocks, commands, and exact file paths provided in every task.
3. **Type consistency:** `ButtonVariant` `'signal'`, `StatusChip` `appearance?: 'dot' | 'solid'`, `AdminPageHeaderProps` `kicker?: string`, and `ProjectLogo` `dark?: boolean` match consistently across every producer and consumer task.
