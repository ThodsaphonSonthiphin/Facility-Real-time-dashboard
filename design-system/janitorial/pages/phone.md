# Phone Pages: Overrides

Applies to Cleaner routes (`/my-work`, `/my-schedule`, `/my-account`, `/check-in/:token`, `/scan/:token`), login (`/login`), and Supervisor scan/inspection (`/scan/:token`). Supervisor non-scan routes (`/my-building`, `/schedule-management`, `/my-account`) use the unified wide responsive shell (`AppLayout wide` / `wideForSupervisor`: 3-tab mobile bottom nav below `768 px`, sticky `SupervisorNav` top bar and multi-column layouts from `768 px` upward; see `../MASTER.md` Layout). Rules here override `../MASTER.md`; everything else follows it.

## Context

One hand, standing at a QR sign, often in a hurry, sometimes outdoors in sun. Mobile data, not always Wi-Fi (facility-0055). Mid-range Android phones as well as iPhones.

## Layout

- One column, content width up to `--container-mobile` (480 px, `max-w-mobile`), 16 px side gutter.
- The primary action sits at the bottom of the content, full width, 56 px high, in thumb reach.
- A height in the page's flow is measured in `svh` (the screen with the browser's toolbars shown), never `dvh`. A phone hides its toolbar as the page scrolls, `dvh` grows with it, and anything placed by that height slides along with the scroll (the check-in page, owner, 2026-10-27). A fixed layer that covers the screen, such as the Drawer, may use `dvh`.
- At most one primary (Ink `#09090B`) button per screen; other actions are secondary (outlined) or links.
- Respect the safe areas at top and bottom (`env(safe-area-inset-*)`), so nothing sits under the notch or the home bar. `BottomBar` adds `shadow-bottom-bar` to separate the primary action from scrolled content behind it (`facility-0246`).

## Type and density

- Body 16 px minimum (owner, 2026-10-29); headings clearly larger; standard density (16–64 px spacing).
- Short lines; break long Thai sentences rather than shrinking them.

## Interaction

- No hover-dependent behaviour. Pressed feedback within about 100 ms (colour or opacity, no layout shift).
- The scan and check-in results must be readable at arm's length: status chip and heading large.

## Layouts chosen from the mockups (owner, 2026-10-22)

Mockups: branch `prototype/tailwind-look`, `docs/design/tailwind-look-prototype.html`.

- **My Work: variant B.** Start with a flat shift and progress summary (`h-2` sharp progress bar and `font-mono` submitted counts). Give the most urgent point one large "ทำอันนี้ก่อน" card (`NextJob`) with its status, round, instructions, and QR reminder; urgent `Rework` / `Overdue` cards use a `#09090B` dark header (`bg-ink-surface text-on-accent`), `StatusChip` `appearance="solid"`, and a `1.5 px` signal/rework border (`facility-0245`, `facility-0246`). Use flat rows with dividers for ต้องทำต่อ / ส่งแล้ว / ยังไม่ต้องทำ. Each row keeps the name, Area, round and status (`appearance="dot"`).
- **Scan page: variant A.** One form: two large choice tiles (เรียบร้อย / พบปัญหา, at least 96 px high), issue tags as 48 px toggle chips, the note field, then ส่งงาน 56 px full width.
- **My Work B, decided at the spec (owner, 2026-10-22):** the large card shows the most urgent point whose status is ต้องแก้ไข, เลยเวลา or ยังไม่ทำ, with words that fit the status (ต้องแก้ไข: "แก้แล้วสแกน QR ที่จุดนี้เพื่อส่งงานใหม่"; เลยเวลา and ยังไม่ทำ: "สแกน QR ที่จุดนี้เพื่อส่งงาน"). When none is left there is no large card; an info note says "ส่งครบทุกจุดที่ต้องทำตอนนี้แล้ว". The last group is named **ยังไม่ต้องทำ** and holds both ยังไม่ถึงรอบ and นอกเวลา (the mockup's "ยังไม่ถึงรอบ" was wrong for นอกเวลา).
- **My Work B, decided while building #73 (owner, 2026-10-22):** a ต้องแก้ไข row in ต้องทำต่อ also shows its defect ("หัวหน้าให้แก้ 09:40: “…”"), so a second sent-back point is not hidden until it reaches the large card. The `h-2` progress bar (`rounded-none`) shows the share of points sent, including ตรวจผ่าน and รอตรวจ.
- **Check-in page (`CheckInPage` & `AttendanceTimeline`, updated for Showroom Minimal):** `AttendanceTimeline` renders a horizontal step progress strip above the `<ol>` timeline (1 segment per step: Ink = recorded, Signal Orange = next step, grey = pending/leave). `BottomBar` shows only the primary next action (`choices[0]`, 56 px full width, Ink `#09090B`, with `shadow-bottom-bar`), while all remaining actions (`choices.slice(1)`) collapse behind a secondary `"ลงเวลาขั้นตอนอื่น (N)"` trigger opening a bottom-anchored `Sheet` (`OtherActionsSheet`, `motion-sheet`, with warning-toned `เลิกงาน` using `variant="danger"`). Break labels are shift-aware: Day shift uses `พักเที่ยง` / `กลับจากพักเที่ยง` / `พักบ่าย` / `กลับจากพักบ่าย`, while Night shift uses `พักรอบ 1` / `กลับจากพักรอบ 1` / `พักรอบ 2` / `กลับจากพักรอบ 2`.
- **Cleaner navigation (facility-0230, facility-0243):** Main Cleaner screens use the 3-tab `CleanerBottomNav` (`งานของฉัน`, `ตารางของฉัน`, `บัญชี`, active tab marked with `border-t-2 border-signal`) anchored with `env(safe-area-inset-bottom)`.
- **Supervisor (`MyBuildingPage` & `ScheduleContextBar`, `facility-0245`, `facility-0246`):** All 3 `FilterTile` cards (`รอตรวจ`, `รอแม่บ้านแก้`, `ตรวจผ่าน`) share a unified white unselected surface (`bg-surface border-border`, differentiated by icon tone and `font-mono` count) and switch to `border-2 border-accent bg-surface-2` only when `aria-pressed="true"`; `ScheduleContextBar` uses a sharp Ink border (`border-2 border-accent bg-surface rounded-none`) so the active date toolbar stands out cleanly from the roster table.
- **Inspection page, decided while building #76 (owner, 2026-10-22):** สะอาด / ไม่สะอาด are two `ChoiceTile`s, and either turns Ink (`border-accent bg-accent-subtle`) when chosen, like the scan page's เรียบร้อย / พบปัญหา: Ink means "the answer you picked", not good or bad. (The old look turned ไม่สะอาด red.)
