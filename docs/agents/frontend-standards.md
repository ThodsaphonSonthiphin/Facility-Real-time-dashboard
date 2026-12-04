# Frontend Standards

The rules `code-review` checks on any frontend change (its Standards axis). The look itself is described in `design-system/janitorial/MASTER.md`; the decisions behind both are facility-0086, 0087, 0088, and 0242–0246.

## Styling (Tailwind 4, facility-0086)

- Style with Tailwind utility classes. `frontend/src/index.css` is the only CSS file: no per-page or per-component `.css` file.
- Colours, sizes and radii come from the `@theme` tokens in `frontend/src/index.css`: write `bg-accent`, `text-text-2`, `rounded-none` and so on.
  - Never `bg-[var(--color-…)]` for a registered token.
  - Never a raw Tailwind palette class (`bg-blue-600`) or a raw hex in a component.
  - Arbitrary values (`w-[37px]`) only with a comment saying why no token fits.
- Class names are complete strings in the source. Never build one (`` `bg-${x}` ``); map a variant to a full class (`{ warn: 'bg-overdue-bg', … }`).
- Shared pieces (button, field, note, chip, table, bar) are React components in `frontend/src/shared/components` (listed in MASTER.md). No `@apply`. No UI library.
- A page sets its body text size once on its root: `text-base` on a phone page, `text-sm` on an Admin page. Components inherit it; the shell sets none.
- Two classes on one element must never set the same property (`underline` and `no-underline`, `px-0` and `px-4`): which one wins depends on Tailwind's output order.
- No `clsx` or `tailwind-merge` until a real class clash needs one.
- Print rules use the `print:` variant; only `@page` stays as plain CSS in `index.css`.
- Tailwind's preflight is on (#82): headings, lists, links, buttons and form controls start unstyled, so a heading is the size of the text around it unless it says otherwise (`text-lg font-semibold`), a list that shows bullets or numbers says so (`list-disc`, `list-decimal`) and a link uses `linkClass`.

## Look and accessibility (facility-0087)

- Text contrast at least 4.5:1; icons and control borders at least 3:1.
- Font sizes: phone body at least 16 px, Admin body at least 14 px, nothing below 13 px.
- Targets: phone at least 48 px high, primary phone actions 56 px and full width; Admin at least 36 px.
- A status is always shown with its words (`StatusChip`), never by colour alone.
- Ink (`--color-accent`, `#09090B`) is the primary action color; Signal Orange (`--color-signal` `#EA580C` is non-text on light surfaces `#FFFFFF`/`#FAFAFA` >= 3:1 for UI marks/borders/rails and passes WCAG AA 5.59:1 for text on `--color-ink-surface` `#09090B`; `--color-signal-text` `#C2410C` for text on light surfaces and `variant="signal"` CTAs >= 4.5:1) marks brand, kickers, urgent focus, and priority CTAs (`facility-0242`).
- Every control has a visible focus style and an accessible name; labels are visible, not placeholder-only.
- Loading, error, empty and disabled states are shown (see MASTER.md).
- Self-hosted tri-font system via `@fontsource` (`Anuphan`, `IBM Plex Sans Thai Looped`, `JetBrains Mono`, `facility-0244`); never load fonts from third-party CDNs.

## Icons (facility-0088)

- Use `lucide-react` exclusively, one named import per icon. Do not introduce additional icon libraries.
- NEVER use emojis, Unicode pictograms, or decorative symbols as substitutes for SVG icons in application UI (including components, pages, dialogs, navigation elements, and HTML/CSS mockups).
- Maintain consistent icon sizes, alignment, and stroke width (`2`), following existing conventions (`size-4` / 16 px beside Admin text, `size-5` / 20 px beside phone text, `size-7` / 28 px in `ChoiceTile`).
- Use semantic color tokens from `frontend/src/index.css` `@theme` tokens (never raw hex or Tailwind palette classes).
- Use icons only when they improve usability and recognition; do not introduce unnecessary decorative icons.
- An icon always sits beside a clear, meaningful Thai text label and has `aria-hidden="true"`. No icon-only buttons (exceptions: the owner-approved `Toast` close button with `aria-label`, and the D4 window pill close control).
- Preserve legitimate user-generated content that may contain emojis.

## Tests and size

- Tests find elements by role, label and text, never by class or test id for styling.
- After adding a dependency, check `vite build`: main JS stays within 200 kB gzip (facility-0062). Note the CSS gzip size in the PR.
