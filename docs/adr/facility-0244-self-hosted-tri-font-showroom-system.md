# ใช้ระบบฟอนต์ 3 ตระกูลแบบ Self-hosted (Anuphan + IBM Plex Sans Thai Looped + JetBrains Mono)

- Status: accepted (2026-12-04)
- Supersedes: `facility-0072` (system-ui เท่านั้น)
- Relates to: `facility-0055` (แม่บ้านใช้เน็ตมือถือส่วนตัว), `facility-0087` ข้อ 8 (ป้ายพิมพ์ D5), `facility-0242` (Showroom Minimal)

```mermaid
flowchart TD
    Q{"กลยุทธ์การโหลดฟอนต์ 3 ตระกูล<br/>ของ Showroom Minimal"} -->|chosen| A["Option A: Self-hosted ครบ 3 ตระกูลทุกหน้า (@fontsource)<br/>Anuphan + IBM Plex Sans Thai Looped + JetBrains Mono<br/>โหลดครั้งเดียว ~100-145 kB แล้วแคชถาวร 0 kB"]
    Q -->|rejected| B["Option B: 2 ตระกูลไทย + ui-monospace ของเครื่อง<br/>ประหยัด ~35-45 kB แต่ตัวเลข KPI และรหัสพื้นที่<br/>เปลี่ยนหน้าตาตาม OS และเสียเอกลักษณ์ Showroom"]
    Q -->|rejected| C["Option C: แยกโหลดเฉพาะ Admin + พิมพ์ป้าย D5<br/>มือถือแม่บ้าน 0 kB แต่หน้าตาไม่สม่ำเสมอข้ามเครื่อง<br/>และเพิ่มความซับซ้อนในการดูแล CSS 2 ชุด"]
```

## Context & Decision

ใน `facility-0072` เดิมเลือกใช้ฟอนต์ของเครื่อง (`system-ui`) เพื่อหลีกเลี่ยงการโหลดไฟล์ฟอนต์บนมือถือแม่บ้าน แต่ทำให้การแสดงผลภาษาไทยและตัวเลขต่างกันระหว่าง iOS, Android, Windows และทำให้ป้าย QR ที่พิมพ์ (D5) เปลี่ยนฟอนต์ตามเครื่องที่ Admin ใช้พิมพ์

เพื่อรองรับระบบออกแบบ **Showroom Minimal** (`facility-0242`) ที่อาศัยความคมชัดของระบบฟอนต์ 3 ตระกูล ตัดสินเลือก **Option A**: ติดตั้งฟอนต์แบบ Self-hosted ผ่านแพ็กเกจ `@fontsource` (ไม่พึ่ง CDN ภายนอก เพื่อความปลอดภัย, PDPA และการทำงานในเครือข่ายองค์กร) โหลดเฉพาะน้ำหนักที่ใช้งานจริงพร้อม `unicode-range` subsetting และ `font-display: swap`:
1. **`--font-display` (`Anuphan` น้ำหนัก 500, 600):** ใช้กับหัวข้อหน้า, หัวข้อการ์ด, เมนูนำทาง, แท็บ, และป้ายปุ่มกด
2. **`--font-sans` (`IBM Plex Sans Thai Looped` น้ำหนัก 400, 500, 600):** ใช้กับเนื้อหาภาษาไทยทั่วไป, เซลล์ตาราง, คำอธิบาย, และหมายเหตุข้อบกพร่อง เพื่อแยกพยัญชนะคล้ายกัน (`ข/ช`, `ผ/ฝ`, `ด/ค/ต`) ได้แม่นยำในขนาด 13–16 px
3. **`--font-mono` (`JetBrains Mono` น้ำหนัก 400, 500, 700):** ใช้กับตัวเลข KPI, รหัสพื้นที่ (`B-04`), เวลา (`07:02`), เปอร์เซ็นต์, และหัวข้อลำดับ (`01 / ...`)

## Consequences

- เพิ่มแพ็กเกจ `@fontsource/anuphan`, `@fontsource/ibm-plex-sans-thai-looped`, `@fontsource/jetbrains-mono` ใน `frontend/package.json` และ import เฉพาะน้ำหนักที่ระบุใน `frontend/src/main.tsx` (ไม่กระทบงบ main JS <= 200 kB gzip เพราะไฟล์ WOFF2 แยกเป็น static assets ที่ Vite แฮชชื่อไฟล์เพื่อ immutable cache)
- โหลดครั้งแรก ~100–145 kB (เฉพาะ subset ที่เบราว์เซอร์ต้องใช้จริง) และใช้ **0 kB** จากเบราว์เซอร์แคชในกะทำงานถัดไป
- ป้ายพิมพ์ D5 จากทุกเครื่องคอมพิวเตอร์จะแสดงตัวอักษรเหมือนกัน 100% (ต้องทดสอบพิมพ์จริง 1 แผ่น A4 ทั้งขนาดเล็กและ A5 เพื่อตรวจว่าข้อความยาวไม่ล้นกรอบ)
- ต้องกำหนด `font-size-adjust: from-font` พร้อม `@supports` fallback สำหรับข้อความที่ผสมหลายฟอนต์เพื่อไม่ให้ขนาดสายตากระโดด
