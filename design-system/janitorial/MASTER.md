# Janitorial Management Dashboard Design System: Master

Read this before building or moving any page. A page file in `pages/` (`phone.md`, `admin.md`) overrides it where they differ.

- Decisions: facility-0086 (Tailwind), facility-0087 (Enterprise Light amendment), facility-0088 (icons), facility-0072 (superseded by facility-0244), facility-0100–0101 (approved Admin routes/forms/confirmations), facility-0223–0230 (UX/UI overhaul, 3-group Admin nav, 3-tab mobile nav, CSS motion), facility-0238–0241 (Supervisor both-shift scheduling), facility-0242–0246 (Showroom Minimal redesign: Ink + Signal Orange palette, retained 3-group Admin sidebar, self-hosted tri-font system, context-aware StatusChip + sharp 0 px corners, and page-level layout upgrades). Documentation synced 2026-12-04. See `docs/handoff.md` for remaining device/deployment checks.
- **The `@theme` block of `frontend/src/index.css` is the source of the token values.** The values below are the Showroom Minimal values approved on 2026-12-04, shown so the rules can be read. If `index.css` and this file disagree, `index.css` is right: fix this file in the same change.
- Code rules (Tailwind usage, class names, tests) are in `docs/agents/frontend-standards.md`.
- `index.css` is the only CSS file, and Tailwind's preflight is on (#82): the browser's own heading sizes, list bullets, link colours and button faces are gone, so every element's look comes from its utilities.

The goal of the look: **easy to read and easy to tap at the sign.** A Cleaner stands alone at a QR sign, one hand on the phone, sometimes outdoors. Every choice below serves that before it serves looks.

## Style

Showroom Minimal (Swiss Hairline Light, `facility-0242`–`facility-0246`, from `docs/superpowers/specs/2026-12-04-showroom-minimal-redesign-design.md`): a `#FAFAFA` canvas, `#FFFFFF` surfaces, `1 px` `#E4E4E7` hairlines, sharp `0 px` geometry, Ink `#09090B` primary actions, and Signal Orange `#EA580C` (non-text UI) / `#C2410C` (text and `signal` CTA). No decorative gradients, card shadows, or clutter. Light background across all operational pages (with an editorial `#09090B` left panel only on desktop `/login/admin` `>= 1024 px`).

## Colour

Each colour has one meaning: **Ink (`--color-accent`, `#09090B`) for primary actions**, **Signal Orange (`--color-signal` `#EA580C` for non-text UI marks/borders/rails on light surfaces `#FFFFFF`/`#FAFAFA` >= 3:1 and AA text 5.59:1 on `--color-ink-surface` `#09090B`; `--color-signal-text` `#C2410C` for text on light surfaces and `variant="signal"` CTAs >= 4.5:1)** for brand, kickers, urgent focus, and priority CTAs; red, orange, teal, green, grey and purple for status (and `danger`/`dangerSolid` destructive confirmations).

| Role | Token (`@theme`) | Value | Meaning / use |
|---|---|---|---|
| Canvas background | `--color-bg` | `#FAFAFA` | Page background |
| Surface | `--color-surface` | `#FFFFFF` | Cards, panels, tables, Sidebar, Modal, Drawer, BottomBar |
| Surface 2 | `--color-surface-2` | `#F4F4F5` | Table heads, active Sidebar item, disabled rows |
| Table row hover | `--color-row-hover` | `#F8F8FA` | Subtle highlight on table row hover |
| Skeleton / meter track | `--color-skeleton` | `#E4E4E7` | Loading boxes and progress bar track |
| Primary ink text | `--color-text` | `#09090B` | Body text (19.8:1 on surface) |
| Text 2 | `--color-text-2` | `#52525B` | Secondary text, table headers, descriptions (7.5:1 on surface) |
| Text 3 | `--color-text-3` | `#3F3F46` | Menu items not chosen, secondary labels (10.4:1 on surface) |
| Border | `--color-border` | `#E4E4E7` | Hairline dividers and 1 px card borders |
| Control border | `--color-border-control` | `#85858F` | Field, button and toggle outlines (>= 3.6:1 on surface) |
| Editorial dark surface | `--color-ink-surface` | `#09090B` | Desktop `/login/admin` editorial left panel and urgent `NextJob` header |
| Editorial dark border | `--color-ink-border` | `#27272A` | Dividers inside ink-dark editorial surfaces |
| Editorial dark muted | `--color-ink-muted` | `#A1A1AA` | Secondary text on `#09090B` surface (7.9:1) |
| Backdrop | `--color-backdrop` | `rgb(9 9 11 / 0.45)` | Modal / Drawer / Sheet backdrop |
| Primary action (Ink) | `--color-accent` | `#09090B` | Primary buttons, emphasis links, focus ring (19.8:1) |
| Primary action hover | `--color-accent-hover` | `#27272A` | Hover and pressed state of primary Ink actions (14.6:1) |
| Primary subtle | `--color-accent-subtle` | `#F4F4F5` | Selected state of toggle / segmented / choice tile |
| On accent | `--color-on-accent` | `#FFFFFF` | Text on filled Ink, Signal, danger, or solid status colours |
| Signal Orange (UI) | `--color-signal` | `#EA580C` | Non-text on light surfaces (`#FFFFFF`/`#FAFAFA`, 3.57:1): Signal Square, urgent `1.5 px` / `border-2` card border, active left rail, progress accent; passes WCAG AA (5.59:1) for text on `--color-ink-surface` (`#09090B`) |
| Signal Orange (Text / CTA) | `--color-signal-text` | `#C2410C` | Kicker text (`01 / ...`), `Button variant="signal"` fill with white text (5.17:1) |
| Signal Orange hover | `--color-signal-hover` | `#9A3412` | Hover state of `Button variant="signal"` (7.4:1) |
| Signal subtle | `--color-signal-bg` | `#FFF7ED` | Subtle highlight for active step / alert box |
| Signal border | `--color-signal-border` | `#FED7AA` | Border for signal highlight boxes |

### Status colours (facility-0047, facility-0245)

A status is **always shown with its words** (never colour alone). `StatusChip` uses two context-aware appearances (`appearance="dot" | "solid"`): tables and general lists default to `'dot'` (an `8 px` / `size-2` colour dot with `aria-hidden="true"` beside Thai status text, no surrounding box); urgent outdoor phone surfaces (`NextJob`, `ResultScreen`) use `'solid'` (sharp `0 px` solid fill with white text and icon).

| Point Status | Words | Tokens | Text / background / border (/ strong) |
|---|---|---|---|
| Rework | ต้องแก้ไข | `--color-rework`, `-bg`, `-border`, `-strong` | `#B91C1C` / `#FEF2F2` / `#FECACA` / `#991B1B` |
| Overdue | เลยเวลา | `--color-overdue`, `-bg`, `-border`, `-strong` | `#C2410C` / `#FFF7ED` / `#FED7AA` / `#9A3412` |
| PendingInspection | รอตรวจ | `--color-pending`, `-bg`, `-border` | `#0F766E` / `#F0FDFA` / `#99F6E4` |
| Passed | ตรวจผ่าน | `--color-passed`, `-bg`, `-border`, `-strong` | `#047857` / `#ECFDF5` / `#A7F3D0` / `#065F46` |
| NotYetDone, BeforeFirstRound, OffHours | ยังไม่ทำ, ยังไม่ถึงรอบ, นอกเวลา | `--color-idle`, `-bg`, `-border` | `#52525B` / `#F4F4F5` / `#E4E4E7` |
| Break (attendance, D2) | พัก | `--color-break`, `-bg`, `-border` | `#6941C6` / `#F4F1FB` / `#D9CFF2` |

D2's Area states reuse these chips, with their words: ยังไม่มีคน overdue orange, ทำงานอยู่ passed green, พักเบรก break, เลิกงานแล้ว idle grey, มีคนทำแทน pending teal. D3's alert kinds are not states, so their chips take a note's colours: refused at a sign error, far from a sign warn, a missing time plain (#78).

The three idle statuses share one grey on purpose: nothing needs doing.

### Notes (messages in a box)

A note takes the status colours (the design file's DesignSystem page): `Note` tone `error` = rework, `warn` = overdue, `info` = pending, and `success` = passed. Utilities such as `bg-rework-bg`, `border-overdue-border`, `text-pending`.

### The printed sign (D5)

The QR sign keeps the layout it had before the move, so signs already on the walls and new ones match (facility-0087 rule 8). Its tokens are for the sign and its sheet only (the sheet also shows on screen before printing), never for another page; its sizes are in points and go below the 13 px floor on purpose. Its measures (A4 sheet, 8 mm margin, 36 mm or 80 mm QR) are millimetre arbitrary values with a comment, and `@page` sits in `index.css`.

| Token (`@theme`) | Value | Use |
|---|---|---|
| `--color-sign-ink` | `#000000` | The sign's words and the QR |
| `--color-sign-soft` | `#333333` | The URL line |
| `--color-sign-cut` | `#9AA3A4` | The dashed cut line |
| `--color-sign-paper` | `#FFFFFF` | The sheet and the QR's light modules |
| `--text-sign-url` | 6.5 pt | The URL line |
| `--text-sign-meta` | 9 pt | Place, hint, sign code |
| `--text-sign-label` | 11 pt | The sign's type, "สแกนด้วยกล้องมือถือ" |
| `--text-sign-name` | 16 pt | The name on a small sign |
| `--text-sign-name-big` | 24 pt | The name on an A5 sign |

All with line height 1.25.

## Type

- Self-hosted tri-font system via `@fontsource` (`facility-0244`, imported in `frontend/src/main.tsx`, never loaded from third-party CDNs):
  - `--font-display` (`font-display`): `Anuphan` (weights `500`, `600`) for page/card headings (`h1–h4`), navigation items, tabs, buttons (`Button`), and table headers (`th`).
  - `--font-sans` (`font-sans`, default body): `IBM Plex Sans Thai Looped` (weights `400`, `500`, `600`) for Thai body copy, table cells, descriptions, and defect notes.
  - `--font-mono` (`font-mono`): `JetBrains Mono` (weights `400`, `500`, `700`) for KPI figures, area codes (`B-04`), times (`07:02`), percentages, and kickers (`01 / ...`).
- Use `font-size-adjust: from-font` (with `@supports not (font-size-adjust: from-font)` fallback) for mixed-script stability when combining `font-sans` / `font-display` with `font-mono`.
- A fixed scale of seven sizes; no size outside it. Tailwind's own sizes are cleared, so only these exist:

  | Token | Utility | Size | Line height | Use |
  |---|---|---|---|---|
  | `--text-xs` | `text-xs` | 13 px | 1.5 | Secondary data, the floor everywhere |
  | `--text-sm` | `text-sm` | 14 px | 1.5 | Admin body, phone secondary lines (were 15 px `text-md`, gone in #121) |
  | `--text-base` | `text-base` | 16 px | 1.5 | Phone body |
  | `--text-lg` | `text-lg` | 18 px | 1.5 | Area group heads, phone main buttons |
  | `--text-xl` | `text-xl` | 20 px | 1.3 | Section headings |
  | `--text-2xl` | `text-2xl` | 24 px | 1.3 | Page headings, a point's name on the phone |
  | `--text-3xl` | `text-3xl` | 30 px | 1.3 | Summary numbers, the phone's result heading |

- Phone body text at least **16 px** (owner, 2026-10-29, was 17 px); Admin body text at least **14 px**; nothing anywhere below **13 px** (chips included).
- Line height 1.5 for body text (Thai marks above and below need the room), 1.3 for headings. Numbers and times `tabular-nums`.

## Size and spacing

- Spacing on the 4 px scale (`--spacing: 4px`).
- Corners: sharp `0 px` (`rounded-none`, `--radius-md: 0px`, `--radius-lg: 0px`) is the uniform geometry across cards, tables, inputs, selects, buttons, badges/tags (`ActiveTag`, `Badge`, `EditedMark`), nav controls, skeletons, modals, drawers, and sheets; `rounded-full` is only for circular indicators (`8 px` / `size-2` status dots, `Spinner`, and phone `ResultScreen`/`MyWorkPage` icon circles).
- Shadows (only 3 purpose-built tokens; standard cards have no shadow):
  - `shadow-overlay` (`0 12px 32px rgb(9 9 11 / 0.18)`) — Modal, Drawer, Sheet, Toast
  - `shadow-bottom-bar` (`0 -2px 8px rgb(9 9 11 / 0.06)`) — mobile `BottomBar` separation from scrolled content
  - `shadow-print-preview` (`0 4px 14px rgb(9 9 11 / 0.08)`) — screen A4 preview edge in `PrintSignsPage` (disabled via `print:shadow-none`)
- Widths: phone column `--container-mobile` 480 px (`max-w-mobile`), Admin page `--container-content` 1216 px (`max-w-content`), Admin sidebar `--container-sidebar` 240 px (`w-sidebar`).
- Phone targets at least **48 px** high; primary actions (ส่งงาน, ลงเวลา) **56 px**, full width.
- Admin targets at least **36 px** high. The one exception is the window pill's ✕ in D4 (24 px, owner 2026-10-23): a 36 px target grew past the pill's own words and a click beside the time deleted the window, so that ✕ is exactly the size it looks. Nothing else may be smaller.

## Layout (#121, facility-0230, PR #163)

- **Admin, from 1024 px (`facility-0243`):** a white 240 px sidebar with a 1 px right border (`border-border`): `ProjectLogo` (Signal Square `#EA580C` + system name) and "แอดมิน" on top, the menu in **3 mental-model groups (12 pages)**:
  - **หน้างานวันนี้:** ภาพรวม (`/admin/overview`, Admin home), สถานะจุด (`/dashboard`), การเข้างาน (`/admin/attendance`), รายการที่ขึ้นเตือน (`/admin/alerts`, with sharp 0 px `bg-rework font-mono` count badge)
  - **ตารางและรายงาน:** ตารางงาน (`/admin/schedules`), สรุปการตรวจ (`/admin/inspection-summary`), ส่งออก Excel (`/admin/export`)
  - **ตั้งค่าระบบ:** พื้นที่และป้าย (`/admin/areas`), ตึก (`/admin/buildings`), พิมพ์ป้าย (`/admin/print`), บัญชีผู้ใช้ (`/admin/accounts`), ประวัติการแก้ไข (`/admin/history`)
  - Items are 40 px high on desktop (`lg:min-h-10`) and 48 px in the mobile Drawer (`min-h-12`), the active one in `bg-surface-2` with `font-display font-semibold text-text` and a `2 px` Signal Orange left rail (`border-l-2 border-signal rounded-none`, `aria-current="page"`), and at the bottom who is logged in and ออกจากระบบ (confirmed via `LogoutConfirmDialog`). The page beside it: at most 1216 px, centred, 24 px around it.
- **Admin, narrower (< 1024 px):** sticky `z-30` top header bar (above table sticky `z-20` headers, with `env(safe-area-inset-top)` clearance and `html { scroll-padding-top: 72px }` for WCAG 2.2 Focus Not Obscured) with the system logo and `เมนูแอดมิน` trigger opening the full-height slide-over Drawer. A wide table scrolls in its own box, never the page; two-column master-detail / summary layouts (`AreasPage`, `ExportPage`) begin at `xl` (1280 px) so tablet viewports keep full content width.
- **Supervisor (all non-scan routes):** unified wide responsive shell (`AppLayout wide` on `/my-building` & `/schedule-management`, `wideForSupervisor` on `/my-account`): `< 768 px` renders the 3-tab bottom navigation (`ตึกของฉัน`, `จัดตารางงาน`, `บัญชี`) with `border-t-2 border-signal` on the active tab; `>= 768 px` (tablet/iPad & desktop) renders the sticky `z-30` top header bar with `SupervisorNav` (`rounded-none` sharp nav tabs, `bg-surface-2 text-text font-semibold` when active) and account/sign-out controls. `MyBuildingPage` expands its point cards to 2 columns at `md` and 3 columns at `xl`. `ScheduleContextBar` uses Option A (pinned top-right `ปิด`, grouped full-width mobile actions, horizontal split toolbar on tablet/desktop) with `border-2 border-accent` framing.
- **Alert count geometry (owner approved 2026-11-01):** the alert menu link always reserves a 48 px count slot, including loading/zero. Positive counts retain the sharp 0 px red badge; values above 999 display `999+` within the slot, with the exact total in the link's accessible name and the badge's hover title. Loading or polling must not rewrap the menu.
- **Cleaner phone:** one column, at most 480 px, 16 px sides: a white bar clear of the notch (`env(safe-area-inset-top)`), then the page, which scrolls with the window and fills the rest of the screen (`min-h-svh`, not `dvh`: owner, 2026-10-27), and the 3-tab `CleanerBottomNav` (`งานของฉัน`, `ตารางของฉัน`, `บัญชี`, active tab marked with `border-t-2 border-signal text-text font-display font-semibold`) on main tabs. `BottomBar` is the white bar for the page's one main action with `shadow-bottom-bar`, held at the bottom and clear of the home bar (`env(safe-area-inset-bottom)`); `/check-in/:token` keeps only the primary next action in `BottomBar` and opens remaining actions via `"ลงเวลาขั้นตอนอื่น (N)"` in a bottom-anchored `Sheet`.

## Icons (facility-0088)

`lucide-react`, imported one at a time, one stroke width (2), sized with the spacing scale: `size-5` (20 px) beside phone text, `size-4` (16 px) beside Admin text, `size-7` (28 px) inside a `ChoiceTile`, as in the mockup. An icon always sits beside its words and gets `aria-hidden`. No icon-only buttons, except the Toast's ✕ (owner, #78) and the window pill's ✕ (owner, #79). No emoji as icons.

## Shared components (#71)

Build pages from these (in `frontend/src/shared/components`) instead of repeating class strings:

| Component | For |
|---|---|
| `Button` (`variant` primary / secondary / signal / danger / dangerSolid / link / add, `size` phone / main / desk / adaptive) | Every button (`rounded-none`, `font-display`). `primary` uses Ink `#09090B`; `signal` uses `border-signal-text bg-signal-text text-on-accent` (hover `bg-signal-hover`) for urgent/priority management CTAs (`facility-0242`); `link` has no side padding so its words line up with the text above it (owner, #78); `main` is the phone page's one 56 px full-width action; `adaptive` is 48 px on mobile and 36 px from `sm` (640 px); `danger` is red text and border on white; `dangerSolid` is solid red for destructive confirmation modals (`ConfirmationDialog`, `LogoutConfirmDialog`, 0101); `add` is dashed border for adding a round |
| `buttonClass(variant, size)` + `data-tap` | A react-router `Link` that looks like a button (`linkClass` uses `text-text underline decoration-border-control underline-offset-4 hover:decoration-text`) |
| `Note` (`tone` info / success / warn / error, `title`, `icon`, `alert`, `status`) | A message in a box, in the status colours (see Notes); an error is `role="alert"` unless `alert={false}` (a red box that is part of the page from the start, such as the Supervisor's defect); `status` makes it `role="status"`, for the answer to a press (the recorded time on the check-in page). `noteClass(tone)` for a box that must be a `<section>` with its own heading |
| `StatusChip` (`appearance` dot / solid, `size` md / lg, `fixed`) | A Point Status, always with its words. Default `appearance="dot"` renders a `size-2 rounded-full` (`aria-hidden="true"`) dot + `font-display font-medium text-text` label; `appearance="solid"` renders a sharp `0 px` solid badge (`text-on-accent`) + icon for urgent `NextJob` and `ResultScreen` (`facility-0245`) |
| `Toast` (`notice`, `onClose`; with its `Notice` type) | The answer to an Admin's action (D2, D3), floating at the top centre with `shadow-overlay` so nothing under it moves (owner, #78). `ok` (done): info (pending) colours, a check icon, `role="status"`, gone by itself after 5 s (held while the pointer or keyboard is on it). `warn` (something the Admin did not ask for, such as their form closing): warn colours, `role="status"`. `error`: error colours, `role="alert"`. warn and error stay until ✕ (named ปิดข้อความ), which closes any of them at once |
| `toggleClass` (`styles.ts`) + `data-tap` | An on/off button with `aria-pressed` (`min-h-11 sm:min-h-9` adaptive height, `rounded-none`, Ink frame `border-accent bg-accent-subtle` when on) |
| `Tabs` (`tabClass` + `tabListClass` in `styles.ts`) | A single-row horizontally scrollable tablist (`role="tab"`, `aria-selected`, arrows and Home/End, inset `focus-visible:-outline-offset-3` so rings never clip inside `overflow-x-auto`): a 2 px line under the words, never a box |
| `Segmented` (`size` desk / phone / adaptive) | Segmented control (`min-h-9` desk, `min-h-12` phone, `adaptive` 48 px mobile / 36 px from `sm`, `rounded-none`) |
| `Field` (`label`, `help`), `FieldGroup` (`legend`), `TextInput`, `Select`, `TextArea`, `SearchBox`, `BuildingSelect`, `RangeFields` (`size` phone / desk / adaptive) | Labelled controls (`rounded-none`); `adaptive` is 48 px / 16 px on mobile and 36 px / 14 px from `sm` (640 px); the help line sits outside the label and is linked with `aria-describedby`; `inputClass(size)` for a bare input and `selectClass(size)` (`.showroom-select`) for `<Select>`. `Select` uses CSS customizable select (`appearance: base-select` + `::picker(select)` top-layer menu with sharp `0 px` frame, `shadow-overlay`, rotating chevron `::picker-icon`, Signal Orange `2 px` inset rail + bold text + right-aligned `::checkmark` on `:checked`, and styled-trigger fallback via `@supports not (appearance: base-select)`). `FieldGroup` is the bordered `fieldset` whose legend names a group of answers |
| `ChoiceTile` (radio), `ToggleChip` (checkbox) | Large answers and issue tags on the phone (`rounded-none`, `border-accent bg-accent-subtle` when selected) |
| `KpiCard`, `AvatarBadge` | Summary metric cards (`rounded-none p-4`, `size-4` status icon, `font-mono text-2xl font-bold tabular-nums` value, `h-1.5 rounded-none` bar) and role/user badges using semantic tones (`teal` / `neutral` / `passed` / `overdue` / `rework` / `break`; `AvatarBadge` omitted from dense data tables) |
| `Table` | A sharp `0 px` (`rounded-none`) table in its own scroll box (`leadingOverlayWidth` supported for pinned leading columns, `bg-bg font-display font-medium text-text-2` headers, `[:where(&_tbody_tr:hover)]:bg-row-hover`); style-free `<th>` / `<td>` inside |
| `Modal`, `Drawer`, `Sheet` (`labelledBy`, `onClose`) | Native modal `<dialog>` overlays with sharp `0 px` (`rounded-none`), `shadow-overlay` and CSS motion (`motion-modal`, `motion-drawer`, `motion-sheet`, `motion-backdrop`, facility-0229). `Modal` for short forms & `role="alertdialog"` confirmations; `Drawer` for right-edge full-height editors; `Sheet` for bottom-anchored mobile action pickers such as `/check-in` `OtherActionsSheet`. Escape closes and restores focus to the opener |
| `MoreInfo` (`summary`, `size` desk / phone) | Notes on how a page counts or keeps things, shut until asked (owner, 2026-10-26; every page, phone ones too, 2026-10-27). A warning about what the user is about to do and a field's help stay in the page. `phone`: 48 px summary, `size-5` icon, `text-sm` |
| `Panel`, `Facts`, `Splash` | A sharp `0 px` boxed group, label–value pairs, the waiting line |
| `AdminPageHeader` (`kicker`, `title`, `actions`) | Standard Admin page header with optional `kicker` (`font-mono text-xs font-medium uppercase tracking-wider text-signal-text`), `h1` (`font-display font-semibold`), and `border-b border-border pb-4` |
| `AppLayout`, `AdminNav`, `CleanerBottomNav`, `SupervisorNav`, `SupervisorBottomNav`, `BottomBar`, `ProjectLogo`, `LiveBadge`, `ConnectionBanner`, `StatusScreen`, `CrashScreen` | Shells, navigation (`AdminNav` uses an orange active left rail `border-l-2 border-signal bg-surface-2` and sharp `0 px` alert badge; `ProjectLogo` displays the `Signal Square` lockup), `BottomBar` with `shadow-bottom-bar`, offline-only connection indicators (`LiveBadge` and `ConnectionBanner` read `useOnlineStatus` and display `"ขาดการเชื่อมต่อ"` only while `!isOnline`), and full-page messages |

Every button-styled element gets the press feedback of `tapFeedback` (owner, 2026-10-21) through `data-tap`. Components set no body text size: each page sets `text-base` (phone) or `text-sm` (Admin) on its root, and the components inherit it.

Where an action sits follows **what it acts on**, not its verb (owner, 2026-10-24). `+ เพิ่มพื้นที่` acts on the list, so it stays at the list's top and opens a full page — creating has six fields and a warning that the code cannot be changed later. `แก้ไขพื้นที่` acts on the open Area, so it sits in that Area's header and opens in the Drawer. The two are never grouped in one row.

## States every page shows

- Loading: the words "กำลังโหลด..." (or a skeleton where the layout is known), never a frozen screen.
- Error: what went wrong and what to do, near the thing that failed; field errors under the field, linked with `aria-describedby`.
- Empty: say there is nothing, and why if known.
- Disabled: real `disabled`, visibly weaker, no action.

## Not used (rejected in the grill)

Third-party CDN web fonts or handwritten/decorative fonts (Kalam, Patrick Hand, Fira), landing-page layouts (Hero + CTA), GSAP or scroll animation, app-wide dark mode, pill-shaped primary buttons, hover-only affordances on the phone.

## Pre-delivery check (each page, before calling it done)

- [ ] Text contrast at least 4.5:1; icons and control borders at least 3:1
- [ ] Type sizes meet the minimums above; nothing below 13 px
- [ ] Targets meet the minimums above, with at least 8 px between them
- [ ] Every status shows its words, not only a colour
- [ ] Visible focus ring on every control (keyboard)
- [ ] Loading, error, empty and disabled states as above
- [ ] Icons beside words, `aria-hidden`, no emoji
- [ ] No horizontal scroll at 375 px; Admin pages checked at 1280 px
- [ ] `prefers-reduced-motion` respected if anything moves
- [ ] Checked by eye on a real iPhone and a real Android phone (device fonts differ), and on a computer; for D5, a real print

### Admin forms visual feedback (2026-10-31)

Point round rows use inline numeric HH:mm fields, a link Delete action and `Button variant="add"` (dashed border, accent text) for Add round. Account scrolling bodies put the horizontal gutter inside the scroll container so the 5 px focus outline is visible. Account Edit contains profile and phone/password forms with independent saves; credentials are no longer separate table actions.
