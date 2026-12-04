# ขอบเขตการยกระดับ Layout ระดับหน้าใน Showroom Minimal (4 จุดหลัก + คงป้ายพิมพ์ D5)

- Status: accepted (2026-12-04)
- Relates to: `facility-0087` ข้อ 8 (คงเลย์เอาต์ป้ายพิมพ์ D5), `facility-0230` (โครงสร้างหน้าและเมนูเดิม), `facility-0242`, `facility-0243`, `facility-0244`, `facility-0245`

```mermaid
flowchart TD
    Q{"ขอบเขตการปรับโครงสร้างหน้าหลัก<br/>นอกเหนือจาก Token และ Shared Components"} -->|chosen| A["Option A: ปรับครบทั้ง 4 จุดหลัก<br/>1) Overview CoveragePanel + AreaResults<br/>2) Admin Login Split-Screen (/login/admin)<br/>3) Cleaner NextJob + CheckIn step tracker<br/>4) Supervisor FilterTile + ScheduleContextBar"]
    Q -->|rejected| B["Option B: ปรับ 3 จุดหน้างาน คง Admin Login เดิม<br/>ขาดจุดสร้างความประทับใจแรกของ Showroom Minimal"]
    Q -->|rejected| C["Option C: ปรับเฉพาะ Token + Shared Components<br/>ยังคงวงแหวน Donut 144px และ FilterTile ที่หลอกตาไว้"]
```

## Context & Decision

การเปลี่ยนเฉพาะสีและฟอนต์ใน `index.css` จะยังไม่แก้ปัญหาโครงสร้างเฉพาะหน้า (เช่น วงแหวน `conic-gradient` ขนาด 144 px ใน `CoveragePanel` ที่ดันข้อมูลสำคัญลงล่าง, `FilterTile` หน้า Supervisor ที่ดูเหมือนเลือกค้างไว้, หรือการ์ด `NextJob` บนมือถือที่ขาดความต่างสีกลางแจ้ง)

ตัดสินเลือก **Option A**: ดำเนินการปรับโครงสร้างหน้าหลัก 4 จุดควบคู่กับการปรับ Token และ Shared Components ทั่วทั้งแอป:
1. **Admin Overview (`CoveragePanel.tsx` & `AreaResults.tsx`):** เปลี่ยนวงแหวน 144 px เป็นตัวเลข Metric (`JetBrains Mono`) + แถบความคืบหน้าแนวนอน `6 px` (`h-1.5`) พร้อมคงปุ่ม Drill-through ทุกกลุ่มไว้ครบ และแยกรหัสพื้นที่ (`font-mono`) ออกจากชื่อพื้นที่ในตาราง `AreaResults`
2. **Admin Login (`/login/admin`, `AdminLoginPage.tsx`):** บนหน้าจอ `>= 1024 px` (`lg`) แสดงแบบ **Split-Screen Editorial** (แผงซ้ายสีหมึกดำ `#09090B` + `Signal Square` + 3 จุดเด่นระบบ, แผงขวาฟอร์มเข้าสู่ระบบ); หน้าจอแคบกว่า `1024 px` และหน้า `/login` ของพนักงานยังคงเป็นคอลัมน์เดี่ยวสำหรับมือถือ
3. **Cleaner Mobile (`NextJob.tsx`, `MyWorkPage.tsx`, `AttendanceTimeline.tsx`, `CheckInPage.tsx`):** ปรับการ์ด "ทำอันนี้ก่อน" สำหรับงานเร่งด่วน (`Rework`/`Overdue`) เป็นหัวแถบสีหมึกดำ + ป้ายสี่เหลี่ยมสีทึบ + กรอบเน้น `1.5 px` สีส้ม/แดง และเพิ่มแถบความคืบหน้าแบบขีดแนวนอนเหนือไทม์ไลน์ลงเวลา 6 ขั้น พร้อมเงาขอบบนบาง (`shadow-bottom-bar`) แยก `BottomBar`
4. **Supervisor (`MyBuildingPage.tsx` & `ScheduleContextBar.tsx`):** ปรับ `FilterTile` ทั้ง 3 ใบให้ใช้พื้นขาวเหมือนกันเมื่อยังไม่เลือก (แสดงขอบสีหมึกดำ `1.5 px` และพื้นอ่อนเฉพาะตัวที่ `aria-pressed="true"`) และเน้นกรอบ `ScheduleContextBar` ด้วยขอบสีหมึกดำ `1.5 px`
5. **ป้ายพิมพ์ QR (D5 — `PrintSignsPage.tsx`):** คงโครงสร้าง A4, ขอบ `8 mm`, ขนาด QR (`36 mm`/`80 mm`), และขนาดตัวอักษร `pt` เดิม 100% ตาม `facility-0087` ข้อ 8 เพิ่มเฉพาะเงาพรีวิวบนหน้าจอ (`print:shadow-none`)

## Consequences

- ไม่มีผลต่อ Backend API, Database schema, SignalR contracts, หรือ Business logic ของหน้าใด ๆ
- Unit/Component tests ที่หาด้วย role/label/text ยังคงผ่านทั้งหมด ส่วน Playwright `visual-regression.spec.ts` ต้องอัปเดตภาพ baseline ใหม่หลังจากเจ้าของโปรเจกต์ตรวจหน้าจอจริง (desktop `1280px`, mobile `375px`, และพิมพ์ป้าย D5 จริง)
- ต้องอัปเดตเอกสารมาตรฐาน (`design-system/janitorial/MASTER.md`, `pages/admin.md`, `pages/phone.md`, `docs/agents/frontend-standards.md`) ก่อนแก้ไขโค้ดจริง
