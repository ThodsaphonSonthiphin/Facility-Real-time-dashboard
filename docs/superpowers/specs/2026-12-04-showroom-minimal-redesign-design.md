# Design Spec: Showroom Minimal Frontend Redesign

- **Date:** 2026-12-04
- **Status:** Draft — awaiting owner approval before handoff to `sp-writing-plans`
- **Decisions:** [facility-0242](../../adr/facility-0242-showroom-minimal-ink-and-signal-orange-palette.md), [facility-0243](../../adr/facility-0243-admin-sidebar-retained-in-showroom-minimal.md), [facility-0244](../../adr/facility-0244-self-hosted-tri-font-showroom-system.md), [facility-0245](../../adr/facility-0245-showroom-status-dots-urgent-solid-and-sharp-corners.md), [facility-0246](../../adr/facility-0246-showroom-page-level-redesign-scope.md)
- **Visual Reference:** Figma `03 - Showroom Minimal (Final)` (`wYcoUKyqsUdah0qzKhAy5X`, node `15:2`) and confirmed HTML mockup [mockup-option-4-showroom-minimal.html](../../design/mockup-option-4-showroom-minimal.html) (with Admin desktop navigation retaining the 240 px left sidebar per `facility-0243`)
- **Research Backing:** [award-uiux-and-typography-research.md](../../design/award-uiux-and-typography-research.md)

```mermaid
graph TD
    Docs["1. Update Standards & Docs<br/>MASTER.md, admin.md, phone.md,<br/>frontend-standards.md, ADR index"]
    Fonts["2. Self-Hosted Tri-Font Setup<br/>Anuphan + IBM Plex Looped + JetBrains Mono"]
    Tokens["3. Tailwind @theme Tokens<br/>frontend/src/index.css"]
    Shared["4. Shared UI Primitives<br/>styles.ts, Button, StatusChip, Table,<br/>AppLayout, AdminNav, KpiCard, Modal, BottomBar"]
    Pages["5. Four Targeted Page Upgrades<br/>Overview, /login/admin, Cleaner Mobile, Supervisor"]
    D5["Preserve D5 Print Signs<br/>A4/mm/QR unchanged (facility-0087)"]
    QA["6. Verification Gate<br/>lint, 797+ unit tests, build <=200kB JS,<br/>unslop-ui, axe-core a11y, visual QA & D5 print"]

    Docs --> Fonts --> Tokens --> Shared --> Pages --> QA
    Tokens --> D5 --> QA
```

แผนภาพด้านบนแสดงลำดับการปรับระบบออกแบบ Showroom Minimal ตั้งแต่เอกสารมาตรฐาน ฟอนต์และ Token กลาง ไปจนถึง Shared Components, หน้าหลัก 4 จุด และการตรวจสอบคุณภาพ โดยไม่กระทบ Backend API หรือเลย์เอาต์กระดาษของป้ายพิมพ์ D5

---

## 1. Goal & Non-Goals

### Goal
ยกระดับหน้าตาและความคมชัดเชิงปฏิบัติการของ Janitorial Management Dashboard ทั้ง 3 บทบาท (Admin, Supervisor, Cleaner) จาก **Professional Enterprise Light** เดิมไปสู่ **Showroom Minimal** (Swiss Hairline Architecture) โดยคงความสามารถในการเข้าถึง (WCAG AA), สรีรศาสตร์มือถือกลางแจ้ง, และสัญญาของ API/Test เดิมทั้งหมด

### Non-Goals (Explicit Boundaries)
- **ไม่แก้ Backend API, Database schema, SignalR events หรือ Business Logic** ใด ๆ
- **ไม่เปลี่ยนโครงสร้างทางกายภาพของป้ายพิมพ์ QR (D5):** คงขนาด A4 (`210mm x 297mm`), ขอบ `8mm`, ขนาด QR (`36mm`/`80mm`), และขนาดฟอนต์ `pt` เดิม 100% ตาม `facility-0087` ข้อ 8
- **ไม่เพิ่ม Dark Mode ทั้งแอป:** พื้นผิวใช้งานทั้งหมดยังคงเป็น Light Mode สว่าง (`#FAFAFA` / `#FFFFFF`) ยกเว้นแผง Editorial ด้านซ้ายของหน้า `/login/admin` บนจอเดสก์ท็อป (`>= 1024px`) เท่านั้น
- **ไม่ลบหรือเปลี่ยนข้อความภาษาไทยที่ใช้ใน Test / Glossary (`CONTEXT.md`)** และยังคงใช้ `lucide-react` เท่านั้น ไม่มีอีโมจิใน UI

---

## 2. Design Token Specification (`frontend/src/index.css`)

`frontend/src/index.css` ยังคงเป็นไฟล์ CSS เพียงไฟล์เดียวของฝั่ง frontend (`facility-0086`) โดยเปลี่ยนค่าใน `@theme` แทนที่ของเดิมทั้งหมด (no backward compatibility aliases per `AGENTS.md`)

### 2.1 Typography Tokens (`facility-0244`)

ติดตั้งแบบ Self-hosted ผ่าน `@fontsource` และ import เฉพาะน้ำหนักที่ใช้งานจริงใน `frontend/src/main.tsx` (ไม่เรียก Google Fonts CDN เพื่อรองรับเครือข่ายองค์กรและ PDPA):

| Package | Weights Imported | CSS Token (`@theme`) | Role |
| :--- | :--- | :--- | :--- |
| `@fontsource/anuphan` | `500`, `600` | `--font-display` (`font-display`) | หัวข้อหน้า/การ์ด (`h1–h4`), เมนูนำทาง, แท็บ, ปุ่มกด (`Button`), หัวตาราง (`th`) |
| `@fontsource/ibm-plex-sans-thai-looped` | `400`, `500`, `600` | `--font-sans` (`font-sans`, default body) | เนื้อหาภาษาไทยทั่วไป, เซลล์ตาราง, คำอธิบาย, หมายเหตุข้อบกพร่อง |
| `@fontsource/jetbrains-mono` | `400`, `500`, `700` | `--font-mono` (`font-mono`) | ตัวเลข KPI, รหัสพื้นที่ (`B-04`), เวลา (`07:02`), เปอร์เซ็นต์, Kicker (`01 / ...`) |

**กฎการผสมฟอนต์และขนาดขั้นต่ำ:**
- คงสเกลขนาดตัวอักษร 7 ระดับเดิม (`13px / 14px / 16px / 18px / 20px / 24px / 30px`) ไม่มีข้อความต่ำกว่า `13px` (`--text-xs`) ที่ใดในแอป (ยกเว้นป้ายพิมพ์ D5)
- คง `line-height: 1.5` สำหรับข้อความ 13–18 px (กันสระและวรรณยุกต์ไทยซ้อนชนกัน) และ `1.3` สำหรับหัวข้อ 20–30 px
- เพิ่มกฎ base ใน `index.css` สำหรับ mixed-script stability: ใช้ `font-size-adjust: from-font` บนองค์ประกอบที่ผสมฟอนต์หลักกับ `font-mono` พร้อม `@supports not (font-size-adjust: from-font)` fallback
- คง `tabular-nums` บนตัวเลขและเวลาทั้งหมด

### 2.2 Color Tokens & WCAG AA Contrast Guardrail (`facility-0242`)

```mermaid
flowchart TD
    Use{"การใช้งานสีส้ม Signal Orange"} -->|"องค์ประกอบที่ไม่ใช่ข้อความเล็ก<br/>(Signal Square, ขอบการ์ด 1.5px,<br/>แถบซ้าย Sidebar, แถบ Progress)"| Raw["ใช้ --color-signal (#EA580C)<br/>Contrast 3.57:1 >= 3:1 UI AA"]
    Use -->|"ข้อความส้มบนพื้นขาว/อ่อน<br/>หรือปุ่มส้มทึบตัวอักษรขาว (variant='signal')"| Safe["ใช้ --color-signal-text (#C2410C)<br/>Contrast 5.17:1 >= 4.5:1 Text AA<br/>Hover: --color-signal-hover (#9A3412, 7.4:1)"]
```

แผนภาพด้านบนอธิบายการแยกโทเคนสีส้มเป็น 2 โทนเพื่อคงเอกลักษณ์ `#EA580C` จาก Figma พร้อมผ่านการตรวจความต่างสีอัตโนมัติของ `@axe-core/playwright` (`accessibility.spec.ts`) ทุกขนาดตัวอักษร

| Role | Token (`@theme`) | Value | Contrast / Usage |
| :--- | :--- | :--- | :--- |
| Canvas background | `--color-bg` | `#fafafa` | พื้นหลังหน้าเว็บทั้งหมด |
| Surface | `--color-surface` | `#ffffff` | การ์ด, ตาราง, Sidebar, Modal, Drawer, BottomBar |
| Subtle surface | `--color-surface-2` | `#f4f4f5` | หัวตาราง, เมนู Sidebar ที่เลือกอยู่, แถวปิดใช้งาน |
| Table row hover | `--color-row-hover` | `#f8f8fa` | ไฮไลต์บางเมื่อเอาเมาส์ชี้แถวตาราง |
| Skeleton / meter track | `--color-skeleton` | `#e4e4e7` | กล่องโหลดและพื้นราง Progress bar |
| Primary ink text | `--color-text` | `#09090b` | ข้อความหลัก (19.8:1 บนขาว) |
| Secondary text | `--color-text-2` | `#52525b` | ข้อความรอง, หัวตาราง, คำอธิบาย (7.5:1 บนขาว) |
| Tertiary text | `--color-text-3` | `#3f3f46` | เมนูที่ไม่ได้เลือก, ป้ายกำกับรอง (10.4:1 บนขาว) |
| Hairline divider | `--color-border` | `#e4e4e7` | เส้นแบ่งและขอบการ์ด 1 px |
| Control border | `--color-border-control` | `#85858f` | ขอบปุ่ม, ช่องกรอก, toggle (>= 3.6:1 บนขาว) |
| Editorial dark surface | `--color-ink-surface` | `#09090b` | แผง Editorial ซ้ายของ `/login/admin` และหัวการ์ดเร่งด่วน `NextJob` |
| Editorial dark border | `--color-ink-border` | `#27272a` | เส้นคั่นภายในแผงสีหมึกดำ |
| Editorial dark muted | `--color-ink-muted` | `#a1a1aa` | ข้อความรองบนพื้น `#09090b` (7.9:1) |
| Backdrop | `--color-backdrop` | `rgb(9 9 11 / 0.45)` | พื้นหลัง Modal / Drawer / Sheet |
| Primary action (Ink) | `--color-accent` | `#09090b` | ปุ่มหลักทุกหน้า (`primary`), ลิงก์เน้น, focus ring (19.8:1) |
| Primary action hover | `--color-accent-hover` | `#27272a` | hover / active ของปุ่มหลัก (14.6:1) |
| Primary subtle | `--color-accent-subtle` | `#f4f4f5` | สถานะที่เลือกอยู่ของ toggle / segmented / choice tile |
| Text on filled action | `--color-on-accent` | `#ffffff` | ตัวอักษรขาวบนปุ่มดำ, ปุ่มส้ม, ปุ่มแดง, ป้ายสถานะทึบ |
| Signal Orange (UI) | `--color-signal` | `#ea580c` | Signal Square, ขอบการ์ดเร่งด่วน `1.5px`, เส้นซ้ายเมนู active, แถบสัดส่วน |
| Signal Orange (Text / CTA) | `--color-signal-text` | `#c2410c` | ข้อความ Kicker `01 / ...`, พื้นปุ่ม `variant="signal"` ตัวอักษรขาว (5.17:1) |
| Signal Orange hover | `--color-signal-hover` | `#9a3412` | hover ของปุ่ม `variant="signal"` (7.4:1) |
| Signal subtle | `--color-signal-bg` | `#fff7ed` | พื้นอ่อนแจ้งเตือน/ช่องกำลังดำเนินการ |
| Signal border | `--color-signal-border` | `#fed7aa` | ขอบอ่อนกล่องเน้น Signal |
| Status: Rework | `--color-rework` / `-bg` / `-border` / `-strong` | `#b91c1c` / `#fef2f2` / `#fecaca` / `#991b1b` | ต้องแก้ไข, ปุ่ม `danger` / `dangerSolid` (5.91:1 บน `#fef2f2`, 5.89:1 บน `#f4f4f5`) |
| Status: Overdue | `--color-overdue` / `-bg` / `-border` / `-strong` | `#c2410c` / `#fff7ed` / `#fed7aa` / `#9a3412` | เลยเวลา, ยังไม่มีคน (5.17:1) |
| Status: Pending | `--color-pending` / `-bg` / `-border` | `#0f766e` / `#f0fdfa` / `#99f6e4` | รอตรวจ, มีคนทำแทน (5.4:1) |
| Status: Passed | `--color-passed` / `-bg` / `-border` / `-strong` | `#047857` / `#ecfdf5` / `#a7f3d0` / `#065f46` | ตรวจผ่าน, ทำงานอยู่ (5.5:1) |
| Status: Idle | `--color-idle` / `-bg` / `-border` | `#52525b` / `#f4f4f5` / `#e4e4e7` | ยังไม่ทำ, ยังไม่ถึงรอบ, นอกเวลา |
| Status: Break | `--color-break` / `-bg` / `-border` | `#6941c6` / `#f4f1fb` / `#d9cff2` | พัก (คงค่าเดิมจาก `MASTER.md` และผ่าน `unslop-ui`) |

### 2.3 Radius & Elevation Tokens (`facility-0245`)

- **Radius:** ตั้ง `--radius-sm: 4px` (ใช้เฉพาะ nav pill ภายใน Topbar และปุ่มรองขนาดเล็กมาก), `--radius-md: 0px`, `--radius-lg: 0px` เพื่อให้การ์ด, ตาราง, ช่องกรอก, ปุ่มหลัก, Modal, Drawer, และ Sheet ทั้งหมดคมเป็น `0px` โดยอัตโนมัติ (ในระยะถัดไปสามารถลดความซ้ำซ้อนโดยใช้ `rounded-none` ตรง ๆ ในคอมโพเนนต์หลัก)
- **Shadows (จำกัดเฉพาะ 3 โทเคนที่มีหน้าที่ชัดเจน — การ์ดปกติไม่มีเงา):**
  - `--shadow-overlay: 0 12px 32px rgb(9 9 11 / 0.18)` — Modal, Drawer, Sheet, Toast
  - `--shadow-bottom-bar: 0 -2px 8px rgb(9 9 11 / 0.06)` — แยก `BottomBar` มือถือออกจากเนื้อหาที่เลื่อนผ่านด้านหลัง
  - `--shadow-print-preview: 0 4px 14px rgb(9 9 11 / 0.08)` — ขอบกระดาษ A4 พรีวิวบนหน้าจอใน `PrintSignsPage` (ปิดด้วย `print:shadow-none`)

---

## 3. Shared Component Architecture Changes

ทุกคอมโพเนนต์ใน `frontend/src/shared/components/` คง Props contract และ Accessible Role/Name เดิมไว้ทั้งหมด เพื่อไม่ให้ unit/E2E tests ที่อ้างอิง role/label/text พัง:

1. **`styles.ts` & `Button.tsx`:**
   - เพิ่ม `ButtonVariant` `'signal'` (`border-signal-text bg-signal-text text-on-accent not-disabled:hover:bg-signal-hover`) สำหรับปุ่มงานด่วน/สร้างรายการหลักในหน้าจัดการ (`facility-0242`)
   - ปรับ `buttonBase`, `inputBase`, `toggleClass`, `noteClass`, `boxClass` เป็นมุมคม (`rounded-none`) และใส่ `font-display` บนปุ่ม/toggle
   - `linkClass`: เปลี่ยนเป็น `text-text underline decoration-border-control underline-offset-4 hover:decoration-text` (หรือ `text-signal-text` สำหรับลิงก์เน้น) ที่มองเห็นชัดว่าเป็นลิงก์แม้ไม่มีสีน้ำเงิน
   - คงขนาดเป้าหมายกดเดิมทุกค่า (มือถือ `48px` / ปุ่มหลัก `56px` เต็มกว้าง / แอดมิน `36px` / `adaptive` `48px -> 36px`)
2. **`StatusChip.tsx` (`facility-0245`):**
   - เพิ่ม prop `appearance?: 'dot' | 'solid'` (default `'dot'`)
   - โหมด `'dot'` (ค่าเริ่มต้นสำหรับตารางและรายการทั่วไป): แสดงจุดสีขนาด `size-2 rounded-full` (`aria-hidden="true"`) คู่กับข้อความ `pointStatusLabel[status]` ด้วย `font-display font-medium text-text` (ไม่มีกรอบกล่องสีรอบตัวอักษร)
   - โหมด `'solid'` (สำหรับ `NextJob`, `ResultScreen`, และป้ายเร่งด่วนกลางแจ้ง): แสดงป้ายสี่เหลี่ยมสีทึบมุม `0px` (`bg-rework` / `bg-overdue` / `bg-passed` / `bg-pending` ตัวอักษรขาว `text-on-accent`) คู่ไอคอน `lucide-react` (`aria-hidden="true"`)
   - คงเงื่อนไขของ `Chips.test.tsx`: องค์ประกอบตกแต่งทุกชิ้นมี `aria-hidden="true"` และข้อความใน DOM คือคำสถานะล้วน
3. **`ProjectLogo.tsx`, `AppLayout.tsx` & `AdminNav.tsx` (`facility-0243`):**
   - `AppLayout.tsx`: คง Sidebar ด้านซ้าย `240px` (`w-sidebar`) บน `>= 1024px` และ sticky header + Drawer `< 1024px`; ปรับเส้นขอบเป็น `border-border` (`#E4E4E7`) บนพื้น `bg-surface`
   - `ProjectLogo.tsx`: เพิ่มโหมด Showroom Lockup (`Signal Square` 10–12px สี `bg-signal` + ชื่อระบบด้วย `font-display` และคง `alt`/`aria-label="Janitorial Management Dashboard"` หรือรักษาภาพโลโก้เดิมควบคู่ในเอกสาร) — ตรวจให้แน่ใจว่าไม่มีข้อความซ้ำใน accessibility tree
   - `AdminNav.tsx`: คง 3 กลุ่ม (`หน้างานวันนี้`, `ตารางและรายงาน`, `ตั้งค่าระบบ`) และช่องจองตัวนับ Alert `w-12` (`48px`); เมนูที่เลือกอยู่ (`isActive`) เปลี่ยนเป็น `bg-surface-2 font-display font-semibold text-text border-l-2 border-signal rounded-none` และป้ายตัวนับ Alert เป็นสี่เหลี่ยมมุมคม `0px` (`bg-rework font-mono`)
   - `SupervisorNav.tsx`: บน `>= 768px` ใช้แถบบน `bg-surface border-b border-border` พร้อม nav pill `rounded-sm` (`bg-surface-2 text-text font-semibold` เมื่อ active); บน `< 768px` คง 3-tab `SupervisorBottomNav` พร้อมเส้นบน `border-t-2 border-signal` บนแท็บที่เลือก
   - `CleanerBottomNav.tsx`: คง 3 แท็บ (`งานของฉัน`, `ตารางของฉัน`, `บัญชี`) โดยเปลี่ยนเส้นเน้นแท็บที่เลือกเป็น `border-t-2 border-signal text-text font-display font-semibold`
4. **`AdminPageHeader.tsx`:**
   - เพิ่ม optional prop `kicker?: string` แสดงด้านบนหัวข้อด้วย `font-mono text-xs font-medium uppercase tracking-wider text-signal-text` (เช่น `01 / OVERVIEW`, `02 / MY BUILDING`)
   - เพิ่มเส้นคั่นด้านล่างบาง (`border-b border-border pb-4`) และใช้ `font-display font-semibold` บน `<h1>`
5. **`Boxes.tsx` (`Table`, `Panel`, `Facts`) & `KpiCard.tsx`:**
   - `Table`: เพิ่ม `[:where(&_tbody_tr:hover)]:bg-row-hover`, หัวตาราง `font-display font-medium bg-bg text-text-2`, มุมกรอบ `rounded-none`, คง `HorizontalScrollArea` keyboard/ResizeObserver behavior เดิมครบ
   - `KpiCard`: ปรับเป็นมุมคม `rounded-none`, ตัวเลขหลักใช้ `font-mono text-2xl font-bold tabular-nums`, แถบ Progress เป็น `h-1.5 rounded-none`
6. **`BottomBar.tsx` & `Modal.tsx`:**
   - `BottomBar`: เพิ่ม `shadow-bottom-bar` เพื่อแยกปุ่ม 56 px ออกจากเนื้อหาที่เลื่อนด้านหลัง
   - `Modal`, `Drawer`, `Sheet`: ปรับเป็นมุมคม `rounded-none` พร้อม `shadow-overlay` และคง motion 150–200 ms (`facility-0229`) เดิม

---

## 4. Targeted Page-Level Redesigns (`facility-0246`)

```mermaid
graph LR
    subgraph Admin["Admin Desktop (12 Pages)"]
        OV["OverviewPage<br/>CoveragePanel -> Metric + 6px bar<br/>AreaResults -> font-mono code + dot status"]
        AL["AdminLoginPage (/login/admin)<br/>Split-Screen Editorial (>= 1024px)"]
        PS["PrintSignsPage (D5)<br/>A4/mm/QR unchanged + preview shadow"]
    end

    subgraph Sup["Supervisor Responsive"]
        MB["MyBuildingPage<br/>Unified FilterTiles + sharp cards"]
        SC["ScheduleContextBar<br/>1.5px Ink border contextual bar"]
    end

    subgraph Cln["Cleaner Mobile"]
        NJ["NextJob & MyWorkPage<br/>Dark header + solid chip + 1.5px signal border"]
        CI["CheckInPage & AttendanceTimeline<br/>Step progress strip + BottomBar shadow"]
    end
```

แผนภาพด้านบนสรุปหน้าที่มีการปรับโครงสร้างเฉพาะจุดเพิ่มเติมจากการเปลี่ยน Token และ Shared Components กลาง

### 4.1 Admin Overview (`CoveragePanel.tsx` & `AreaResults.tsx`)
- **`CoveragePanel.tsx`:**
  - ลบวงแหวน `conic-gradient` ขนาด `size-36` (144 px) ออกทั้งหมด (สอดคล้องกับ `pages/admin.md` บรรทัด 35)
  - เปลี่ยนเป็น Swiss Hairline Metric Cell ชิดซ้าย: หัวข้อ `font-display text-sm text-text-2`, ตัวเลขหลัก `font-mono text-3xl font-bold tabular-nums text-text` คู่ `denominatorText` (`text-sm text-text-2`), แถบความคืบหน้าแนวนอน `h-1.5 bg-skeleton` (เติมสีตาม tone ด้วยมุม `0px`), คำอธิบาย `explanation`, และคงปุ่ม drill-through `groups` (`aria-pressed`) ด้านล่างพร้อมตัวบ่งชี้จุดสี
  - ภายในการ์ดรวม 3 คอลัมน์ของ `OverviewPage.tsx` ใช้เส้นแบ่งแนวตั้งบาง (`md:divide-x md:divide-border`) แบบ Swiss Hairline KPI Strip แทนกรอบซ้อน
- **`AreaResults.tsx`:**
  - ใน `<th scope="row">`: แสดงรหัสพื้นที่ `row.code` ด้วย `font-mono text-xs font-bold text-text-2` แยกสายตาจากชื่อพื้นที่ `row.name` (`font-medium text-text`) โดยคงข้อความที่อ่านได้และ `aria-label` ของลิงก์เดิมทั้งหมด
  - ปรับ `entryBadge` และ `reasonBadges` เป็นสไตล์จุดสี + ข้อความ หรือป้ายมุมคมขนาดกะทัดรัดที่ลดความรกในตาราง

### 4.2 Admin Login (`/login/admin`, `AdminLoginPage.tsx`)
- **Desktop (`>= 1024px`, `lg:grid lg:grid-cols-2`):**
  - แผงซ้าย (`hidden lg:flex bg-ink-surface text-on-accent`): แสดง Signal Square + ชื่อระบบ `Janitorial Management Dashboard`, Kicker `00 / REAL-TIME FACILITY OPERATIONS` (`font-mono text-signal`), พาดหัวภาษาไทย (`font-display`), รายการจุดเด่น 3 ข้อคั่นด้วยเส้น `border-ink-border` (`01` ครอบคลุมพื้นที่และกะ, `02` สแกน QR หน้างานมือเดียว, `03` เชื่อมตารางงานและรายงาน), และแถบท้ายบอกช่วงกะ + `เวอร์ชัน {buildCommit}`
  - แผงขวา (`bg-bg`): คงฟอร์มเดิม (`ชื่อผู้ใช้`, `รหัสผ่าน` + ปุ่มแสดง/ซ่อน, ปุ่มหลักสีหมึกดำ `เข้าสู่ระบบ`, ลิงก์ `หน้าเข้าสู่ระบบของพนักงาน`) ด้วยมุม `0px` และเส้นบาง `1px`
- **Mobile/Tablet (`< 1024px`) และหน้าพนักงาน (`/login`, `LoginPage.tsx`):**
  - แสดงเฉพาะฟอร์มคอลัมน์เดียวบนพื้นสว่าง `#FAFAFA` เพื่อความเร็วและอ่านง่ายกลางแจ้ง ไม่เปลี่ยนฟิลด์หรือ sticky 56 px `BottomBar` ของ `/login`

### 4.3 Cleaner Mobile (`NextJob.tsx`, `MyWorkPage.tsx`, `AttendanceTimeline.tsx`, `CheckInPage.tsx`)
- **`NextJob.tsx`:**
  - งานเร่งด่วน (`Rework` / `Overdue`): ใช้กรอบ `border-2` (`border-rework` หรือ `border-signal`), แถบหัวการ์ดสีหมึกดำ `bg-ink-surface text-on-accent` คู่ `<StatusChip status={point.status} appearance="solid" />`, ชื่อจุดขยายเป็น `font-display text-xl font-semibold`, กล่องหมายเหตุข้อบกพร่องใช้พื้นอ่อน (`bg-signal-bg border border-signal-border` หรือ `bg-rework-bg border-rework-border`) อ่านชัดกลางแจ้ง
  - งานปกติ (`NotYetDone`): คงกรอบเส้นบาง `border-border` หัวพื้น `bg-surface-2` ไม่แย่งความเด่นจากงานเร่งด่วน
- **`MyWorkPage.tsx`:** เพิ่มความหนาแถบความคืบหน้าในสรุปกะจาก `h-1.5` เป็น `h-2` (`rounded-none`) และใช้ `font-mono` สำหรับตัวเลข `ส่งแล้ว X จาก Y จุด`
- **`AttendanceTimeline.tsx` & `CheckInPage.tsx`:**
  - เพิ่มแถบความคืบหน้าแบบขีดแนวนอน (1 ขีดต่อ 1 จังหวะใน `timelineRows`) ด้านบนของรายการลงเวลา (ขีดสีหมึกดำ = ลงแล้ว, ขีดสี Signal Orange = ขั้นถัดไป, ขีดสีเทา = รอดำเนินการ/ลา)
  - ปรับรายการ `<ol>` เป็นมุม `0px` เส้นคั่นบาง, ไฮไลต์ขั้นถัดไปด้วย `bg-signal-bg` + ตัวเลขลำดับ `font-mono`, และ `BottomBar` ใช้ปุ่มหลักสีหมึกดำ `56px` + เงา `shadow-bottom-bar`

### 4.4 Supervisor (`MyBuildingPage.tsx` & `ScheduleContextBar.tsx`)
- **`MyBuildingPage.tsx`:** ปรับ `FilterTile` ทั้ง 3 ใบ (`รอตรวจ`, `รอแม่บ้านแก้`, `ตรวจผ่าน`) ให้ใช้พื้น `bg-surface border-border` เหมือนกันทั้งหมดเมื่อ `pressed === false` (แยกสถานะด้วยสีไอคอนและตัวเลข `font-mono`), และเมื่อ `pressed === true` จึงขึ้นกรอบ `border-2 border-accent bg-surface-2` (`ring-0` ไม่กระโดด)
- **`ScheduleContextBar.tsx`:** เปลี่ยนกรอบจาก `border-border` เป็น `border-2 border-accent bg-surface rounded-none` เพื่อให้แถบจัดการวันที่เลือกแยกตัวชัดจากตารางรายชื่อทั้งบนมือถือและเดสก์ท็อป

### 4.5 Printed QR Signs (D5 — `PrintSignsPage.tsx`)
- คง `sheetClass` (`h-[297mm] w-[210mm] p-[8mm]`) และขนาดตัวอักษร `pt` / QR `36mm` / `80mm` เดิมทั้งหมด
- เพิ่มเฉพาะ `shadow-print-preview print:shadow-none` บนกรอบพรีวิวกระดาษ A4 บนหน้าจอ

---

## 5. Documentation & Governance Updates (Must Happen First)

ตามกฎใน `AGENTS.md` ("When intentionally changing the visual direction: Update `design-system/janitorial/MASTER.md` first"):
1. อัปเดต [design-system/janitorial/MASTER.md](../../../design-system/janitorial/MASTER.md) ให้เป็น Showroom Minimal Tokens, Tri-Font System, Context-Aware `StatusChip`, และ Sharp `0px` Geometry
2. อัปเดต [design-system/janitorial/pages/admin.md](../../../design-system/janitorial/pages/admin.md) และ [design-system/janitorial/pages/phone.md](../../../design-system/janitorial/pages/phone.md)
3. อัปเดต [docs/agents/frontend-standards.md](../../agents/frontend-standards.md) (ลบข้อห้าม web font เดิมของ `facility-0072` และปรับกฎสีจาก "น้ำเงินเท่านั้น" เป็น Ink + Signal Orange ตาม `facility-0242`)
4. อัปเดตดัชนี [docs/adr/README.md](../../adr/README.md) เพิ่ม `facility-0242` ถึง `facility-0246`

---

## 6. Verification & Acceptance Criteria

1. **Automated Code & Bundle Gates:**
   - `npm --prefix frontend run lint`: 0 errors
   - `NODE_ENV=test npm --prefix frontend test`: ทุกไฟล์และทุก test ผ่าน 100% (เพิ่ม test ครอบคลุม `StatusChip` `appearance="dot" | "solid"`, `Button variant="signal"`, `CoveragePanel` metric bar, `AdminLoginPage` split editorial, `AttendanceTimeline` step strip, และ `MyBuildingPage` `FilterTile` unselected state)
   - `npm --prefix frontend run build`: Main JS bundle คงอยู่ภายใต้ `<= 200 kB` gzip (`facility-0062`); บันทึกขนาด CSS gzip และขนาด WOFF2 asset ไว้ในรายงาน
2. **Design & Accessibility Gates:**
   - `python3 .agents/skills/unslop-ui/scripts/devibe_scan.py frontend/src`: **0 high findings**
   - Playwright `accessibility.spec.ts` (`@axe-core/playwright`): **0 critical/serious WCAG AA violations** (ยืนยัน contrast ของสีส้ม `#C2410C` และสีสถานะทุกตัว)
   - ตรวจหน้าจอจริงที่ความกว้าง **1280 px (Desktop)** และ **375 px (Mobile)** ครบทั้ง 3 บทบาท ไม่มี horizontal page scroll
3. **Visual Regression & Owner Sign-Off:**
   - รัน Playwright `visual-regression.spec.ts` และอัปเดตภาพ baseline snapshot ใหม่เฉพาะหลังจากเจ้าของโปรเจกต์ตรวจดูหน้าจริงบน Desktop, iPhone/Android (กลางแจ้ง), และทดสอบพิมพ์ป้าย D5 ขนาดเล็ก/A5 1 แผ่นแล้วผ่าน
