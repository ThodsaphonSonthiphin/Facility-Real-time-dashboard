# คง Sidebar ซ้าย 3 กลุ่มของ Admin ในสไตล์ Showroom Minimal

- Status: accepted (2026-12-04)
- Relates to: `facility-0230` (3-group Admin navigation + mobile slide-over Drawer), `facility-0242` (Showroom Minimal palette)

```mermaid
flowchart TD
    Q{"โครงสร้างเมนูหน้า Admin (12 หน้า)<br/>ในสไตล์ Showroom Minimal"} -->|chosen| A["Option A: คง Sidebar ซ้าย 240px 3 กลุ่มเดิม<br/>ปรับหน้าตาเป็น Showroom Minimal (เส้นบาง, active rail สีส้ม)<br/>สลับข้าม 12 หน้าได้ใน 1 คลิก และเห็น Alert slot 48px ตลอดเวลา"]
    Q -->|rejected| B["Option B: Top Bar + Sub-bar แนวนอน 2 ชั้นแบบ Figma<br/>ได้พื้นที่แนวนอนเพิ่มแต่สลับข้ามกลุ่มต้องกด 2 คลิก<br/>และเห็นรายการหน้าย่อยได้ทีละกลุ่มเดียว"]
```

## Context & Decision

ในไฟล์ Figma ต้นแบบ (`Showroom Minimal`) มีเพียง 3 บทบาทหลักจึงใช้ Top Bar แนวนอนได้สะดวก แต่หน้า Admin ของ Janitorial Management Dashboard มีถึง 12 หน้า (แบ่งเป็น 3 กลุ่ม: หน้างานวันนี้, ตารางและรายงาน, ตั้งค่าระบบ) และต้องแสดงตัวนับ `รายการที่ขึ้นเตือน` แบบจองช่อง 48px ตลอดเวลาโดยไม่ให้เลย์เอาต์กระตุก

ตัดสินเลือก **Option A**: คงโครงสร้าง Sidebar ด้านซ้ายกว้าง `240px` สำหรับหน้าจอ `>= 1024px` (และ Drawer สไลด์ข้าง 3 กลุ่มสำหรับ `< 1024px` ตาม `facility-0230`) โดยปรับหน้าตาทั้งหมดเข้าสู่ Showroom Minimal:
- พื้น Sidebar สีขาว `#FFFFFF` เส้นขอบขวาบาง `1px` (`#E4E4E7`)
- หัว Sidebar แสดงสี่เหลี่ยม Signal Square (`#EA580C`) คู่ชื่อระบบและบทบาท `แอดมิน`
- เมนูที่เลือกอยู่ (`aria-current="page"`) ใช้พื้น `#F4F4F5` ตัวอักษร `#09090B` พร้อมเส้นเน้นด้านซ้ายสี Signal Orange (`#EA580C`) มุมคม 0px
- คงช่องจองตัวนับแจ้งเตือน `48px` (`w-12`) ไว้ตามเดิม และคง `LogoutConfirmDialog` ที่ส่วนท้าย Sidebar

## Consequences

- Admin ยังคงสลับข้ามทั้ง 12 หน้าได้ใน 1 คลิก และไม่กระทบโครงสร้าง `AdminNav.tsx` / `AppLayout.tsx` หรือ selector ของ E2E test เดิม
- `SupervisorNav` บนหน้าจอ `>= 768px` (มีเพียง 3 เมนู: ตึกของฉัน, จัดตารางงาน, บัญชี) ยังคงใช้ Top Bar แนวนอนซึ่งเข้ากับแถบบนของ Showroom Minimal อยู่แล้ว
