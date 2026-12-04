# งานวิจัยแนวทางการออกแบบ UI/UX ระดับรางวัล และการเลือกฟอนต์สำหรับ Janitorial Management Dashboard

เอกสารฉบับนี้สรุปผลการศึกษาแนวทางการออกแบบของผลิตภัณฑ์และเว็บไซต์ที่ได้รับรางวัลระดับสากล (Apple Design Awards, UX Design Awards, iF Design Award, Red Dot Award, Webby Awards, Awwwards) ร่วมกับระบบออกแบบของซอฟต์แวร์ปฏิบัติการชั้นนำ (Linear, Stripe, Shopify Polaris, GOV.UK Design System, Vercel Geist, Atlassian Design System) และเจาะลึกเรื่อง **Typography ภาษาไทยสำหรับงานปฏิบัติการ (Operational UI)** เพื่อนำไปปรับปรุงและยกระดับ (Redesign) ระบบ Janitorial Management Dashboard บนฐานของระบบออกแบบ Enterprise Light ที่มีอยู่เดิม

> **สถานะเอกสาร:** ข้อเสนอเชิงวิจัยและการออกแบบ (Research & Redesign Proposal) ยังไม่ได้แก้ไขโค้ดแอปพลิเคชัน, `frontend/src/index.css`, หรือ `design-system/janitorial/MASTER.md` หากเจ้าของโปรเจกต์อนุมัติแนวทางใด จะต้องอัปเดต ADR ที่เกี่ยวข้อง (`facility-0072`, `facility-0087`) และ `MASTER.md` ก่อนเริ่มแก้ไขโค้ดจริง

---

## 1. บทสรุปผู้บริหารและบริบทของโปรเจกต์ (Executive Summary & Project Context)

### 1.1 บริบทผู้ใช้จริง 3 พื้นผิวหลัก + สื่อสิ่งพิมพ์
Janitorial Management Dashboard ไม่ใช่เว็บการตลาดหรือเว็บพอร์ตโฟลิโอ แต่เป็น **ระบบปฏิบัติการหน้างานแบบเรียลไทม์ (Real-time Operational Software)** ที่รองรับผู้ใช้งาน 3 กลุ่มหลักและสื่อสิ่งพิมพ์ 1 รูปแบบ ตามที่ระบุใน [MASTER.md](../../design-system/janitorial/MASTER.md), [pages/admin.md](../../design-system/janitorial/pages/admin.md) และ [pages/phone.md](../../design-system/janitorial/pages/phone.md):

1. **Cleaner (มือถือ — ใช้งานหน้างาน):** แม่บ้านยืนหน้าป้าย QR ถือมือถือมือเดียว มักเร่งรีบและบางครั้งอยู่กลางแจ้งที่มีแสงแดดจ้า ใช้อุปกรณ์ตั้งแต่ Android ระดับกลางไปจนถึง iPhone และใช้ **อินเทอร์เน็ตมือถือส่วนตัวของพนักงานเอง** ([facility-0055](../adr/facility-0055-data-retention-and-pdpa-before-production.md)) เส้นทางหลักได้แก่ `/my-work`, `/my-schedule`, `/my-account`, `/check-in/:token`, `/scan/:token`
2. **Supervisor (Responsive มือถือ / แท็บเล็ต / เดสก์ท็อป):** หัวหน้างานตรวจพื้นที่และจัดตารางกะ ใช้งานทั้งบนมือถือขณะเดินตรวจตึกและบนแท็บเล็ต/คอมพิวเตอร์สำหรับจัดตารางงาน (`/my-building`, `/schedule-management`, `/scan/:token`)
3. **Admin (เดสก์ท็อป 12 หน้า + รองรับจอแคบ):** ผู้ดูแลระบบประจำโต๊ะทำงานด้วยเมาส์และคีย์บอร์ด คอยติดตามพื้นที่พร้อมกัน 70–72 พื้นที่ และพนักงานราว 170 คน ครอบคลุม 3 กลุ่มงาน (หน้างานวันนี้, ตารางและรายงาน, ตั้งค่าระบบ)
4. **ป้าย QR สำหรับพิมพ์ (D5):** แผ่นกระดาษ A4 (ขนาดเล็ก 6 ป้ายต่อแผ่น และขนาด A5 2 ป้ายต่อแผ่น) ที่ต้องคงโครงสร้างทางกายภาพเดิมเพื่อให้ตรงกับป้ายที่ติดผนังไปแล้ว ([facility-0087](../adr/facility-0087-new-look-readable-at-the-sign.md))

### 1.2 สถานะปัจจุบันของระบบออกแบบ
โปรเจกต์ใช้ระบบออกแบบ **Professional Enterprise Light** ([MASTER.md](../../design-system/janitorial/MASTER.md), [index.css](../../frontend/src/index.css), [DESIGN_SPEC.md](enterprise-light/DESIGN_SPEC.md)) ซึ่งมีรากฐานด้านการใช้งานและการเข้าถึง (Accessibility) ที่แข็งแรงมากอยู่แล้ว ได้แก่ การกำหนดให้สีน้ำเงิน (`#2457C5`) หมายถึงสิ่งที่กดได้เท่านั้น สีสถานะ 6 โทนพร้อมคำและไอคอน `lucide-react` เสมอ, ขนาดปุ่มมือถือ 48–56 px, ขนาดตัวอักษรขั้นต่ำ 13 px (14 px สำหรับ Admin, 16 px สำหรับมือถือ), และการใช้ฟอนต์ของเครื่อง (`system-ui`) ตาม [facility-0072](../adr/facility-0072-system-font-instead-of-ibm-plex.md) เพื่อไม่ให้เสียปริมาณข้อมูลมือถือ

### 1.3 สรุปข้อค้นพบหลักใน 3 ประโยค
1. **สิ่งที่ทำให้ซอฟต์แวร์ปฏิบัติการชนะรางวัลระดับโลกไม่ใช่ความหวือหวา** แต่คือ **ความสงบของพื้นผิว (Visual Restraint), ลำดับความสำคัญที่ชัดเจนในเสี้ยววินาที, ตารางและตัวเลขที่สแกนง่าย, และความเร็วในการตอบสนองที่สม่ำเสมอ** (ตามแนวทาง Linear, Stripe, Shopify Polaris, GOV.UK และเกณฑ์ UX Design Awards / iF / Red Dot)
2. **ด้านฟอนต์ภาษาไทย:** หากเจ้าของโปรเจกต์ยินดีปรับ [facility-0072](../adr/facility-0072-system-font-instead-of-ibm-plex.md) เพื่อแลกกับความสม่ำเสมอข้ามเครื่อง (iOS/Android/Windows/Mac + ป้ายพิมพ์ D5) และความแม่นยำในการอ่านข้อความขนาด 13–16 px **แนะนำ `IBM Plex Sans Thai Looped` (มีหัว, self-hosted 3 น้ำหนัก 400/600/700 ผ่าน `@fontsource`)** เป็นตัวเลือกหลัก เพราะลดความสับสนของพยัญชนะไทยที่คล้ายกันในตารางหนาแน่นและหน้าจอกลางแจ้ง มีขนาดไฟล์ WOFF2 เบาและแคชถาวรในเครื่องได้หลังโหลดครั้งแรก ส่วนตัวเลือกรองแบบไม่มีหัวที่ทันสมัยและเหมาะกับ UI ที่สุดคือ **`Anuphan` (Variable Font โดย Cadson Demak)**
3. **ด้านการ Redesign:** ไม่ควรรื้อ Enterprise Light ทิ้ง แต่ควรยกระดับจุดที่มีผลต่อความเร็วในการตัดสินใจสูงสุด 5 จุด ได้แก่ การปรับความต่างระดับของ Sidebar กับพื้นที่ทำงาน, การแทนที่วงแหวน Donut ขนาดใหญ่ใน `CoveragePanel` ด้วยแถบความคืบหน้าและตัวเลข Metric ที่สแกนได้ทันที, การยกระดับความอ่านง่ายของตาราง Admin, การเพิ่มความเด่นชัดกลางแจ้งให้การ์ด "ทำอันนี้ก่อน" (`NextJob`), และการยึดแถบจัดการบริบท (`ScheduleContextBar` และ `BottomBar`) ด้วยระดับพื้นผิว (Elevation) ที่ชัดเจน

---

## 2. แนวทางการออกแบบ UI/UX ระดับรางวัลจากแหล่งข้อมูลปฐมภูมิ (Award-Winning Patterns)

### 2.1 เกณฑ์และบทเรียนจากเวทีรางวัล UI/UX ระดับโลก
จากการตรวจสอบเกณฑ์การตัดสินและผู้ชนะล่าสุด (2024–2025) จากเว็บไซต์ทางการของแต่ละเวที พบว่าเวทีที่เน้น **ผลิตภัณฑ์และซอฟต์แวร์ใช้งานจริง** ให้คะแนนสูงสุดกับความชัดเจนและความสามารถในการช่วยผู้ใช้ทำงานให้สำเร็จ ไม่ใช่ความสวยงามเชิงโฆษณา:

| เวทีรางวัล | แหล่งข้อมูลทางการ | เกณฑ์ตัดสินหลักและผู้ชนะที่สะท้อนบทเรียนสำคัญ | นัยสำคัญต่อระบบของเรา |
| :--- | :--- | :--- | :--- |
| **Apple Design Awards** | [developer.apple.com/design/awards](https://developer.apple.com/design/awards/) | แบ่งหมวดชัด เช่น **Interaction** (เช่น *Crouton* ปี 2024 ที่ออกแบบให้ใช้งานแบบไม่ต้องใช้มือขณะทำอาหาร) และ **Inclusivity** (เช่น *oko* ปี 2024 ช่วยคนสายตาเลือนรางข้ามถนนด้วยสัญญาณสัมผัสและเสียง, *Speechify* และ *Art of Fauna* ปี 2025 ที่เน้นการเข้าถึงสำหรับผู้ใช้หลากหลายกลุ่ม) | ยืนยันว่าการออกแบบตามสภาพแวดล้อมจริงของผู้ใช้ (มือเดียว, กลางแจ้ง, สายตาต่างวัย) คือมาตรฐานระดับรางวัลสูงสุด |
| **UX Design Awards** | [ux-design-awards.com](https://ux-design-awards.com/) | จัดโดย IDZ Berlin ตัดสินด้วยคณะกรรมการ UX นานาชาติผ่าน 6 เกณฑ์หลัก: **Relevance, Empowerment, Innovation, Outcome & Business Value, Holistic Thinking, และ Design & Experience Quality** เน้นความเชื่อมโยงตลอด User Journey ทั้งฮาร์ดแวร์ ซอฟต์แวร์ และหน้างานจริง | ตรงกับระบบของเราที่เชื่อม **ป้าย QR บนผนัง (Physical)** เข้ากับ **มือถือแม่บ้าน** และ **Dashboard ของ Admin** ต้องมองเป็นประสบการณ์เดียวกันทั้งระบบ |
| **iF Design Award** | [ifdesign.com](https://ifdesign.com/) | ตัดสินด้วย 5 เกณฑ์น้ำหนักเท่ากันอย่างละ 20%: **Idea, Form, Function, Differentiation, และ Sustainability** (รวมถึงการเข้าถึงและความรับผิดชอบด้านทรัพยากรดิจิทัล) ในกลุ่มซอฟต์แวร์องค์กรเน้นการทำให้ข้อมูลซับซ้อนหลายบทบาทอ่านสะอาดและลดภาระงาน | ตอกย้ำว่าหน้า Admin ที่ดูแล 70+ พื้นที่และ 170+ คน ต้องชนะด้วยโครงสร้างข้อมูล (Function + Form) และความประหยัดทรัพยากร (Sustainability / Data efficiency) |
| **Red Dot Award (Interface & UX)** | [red-dot.org](https://www.red-dot.org/) | ตัดสินใน 3 แกน: **Idea & Originality, Form & Design Quality, และ Impact & Usability** ผู้ชนะในหมวดซอฟต์แวร์ปฏิบัติการ เช่น *Nature Navigator* (2024), *Neat Pulse* (2024/2025 ระบบบริหารจัดการอุปกรณ์องค์กร), และ *TBMX WebTrader / ProTrader* (2025 แพลตฟอร์มการเงินความหนาแน่นสูง) ล้วนชนะเพราะเปลี่ยนงานหลังบ้านที่ซับซ้อนให้สแกนง่ายและลด Cognitive Load | ซอฟต์แวร์ B2B / Operations ชนะรางวัลได้ด้วยความนิ่ง สม่ำเสมอ และโครงสร้าง Component ที่เป็นระบบ ไม่ใช่กราฟิกตกแต่ง |
| **Webby Awards** | [webbyawards.com](https://www.webbyawards.com/) | หมวด **Best UX** และ **Best UI** (เช่น *Google Fonts Redesign* 2024 ที่จัดโครงสร้างการค้นหาและเปรียบเทียบฟอนต์ให้ใช้งานง่าย, *Spotify Web Player* 2024 ที่จัดการคลังข้อมูลขนาดใหญ่ได้อย่างสะอาด, *Rijksmuseum Collection Online* 2025 และ *Sam's Club Exit Experience* 2025 ที่ลดแรงเสียดทานหน้างานจริง) | แสดงให้เห็นว่า UI ที่ดีที่สุดคือ UI ที่ทำให้ข้อมูลจำนวนมากค้นหา กรอง และตัดสินใจต่อได้โดยไม่สะดุด |
| **Awwwards** | [awwwards.com](https://www.awwwards.com/) | ให้น้ำหนัก **Design 40%, Usability 30%, Creativity 20%, Content 10%** ส่วนใหญ่ผู้ชนะ SOTD/SOTY เป็นเว็บเอเจนซี แบรนด์แคมเปญ และ Storytelling ที่เน้น WebGL และแอนิเมชันสร้างความประทับใจแรก | **ต้องระวังในการนำมาปรับใช้:** เกณฑ์ของ Awwwards เอียงไปทางความหวือหวาเชิงแบรนด์มากกว่าการใช้งานซ้ำวันละหลายชั่วโมง จึงควรคัดเฉพาะเรื่องจังหวะพื้นที่ว่าง (Whitespace) และงานตัวอักษร แต่ปฏิเสธลูกเล่นที่ทำให้หน้างานช้า |

### 2.2 บทเรียนจาก Design Systems ของซอฟต์แวร์ปฏิบัติการชั้นนำ
นอกเหนือจากเวทีรางวัล ซอฟต์แวร์ที่วงการ UI/UX ยกย่องให้เป็นมาตรฐานอ้างอิง (Gold Standard) สำหรับเครื่องมือทำงานจริงได้เผยแพร่หลักคิดไว้อย่างชัดเจนในเอกสารทางการ:

1. **Linear (2024 Design Reset และ 2026 Calmer Interface Refresh):**
   - จากบทความทางการ [A design reset (part I)](https://linear.app/blog/a-design-reset-part-i), [How we redesigned the Linear UI (part II)](https://linear.app/blog/how-we-redesigned-the-linear-ui-part-ii), [Welcome to the new Linear](https://linear.app/changelog/2024/03/27/welcome-to-the-new-linear) และ [A calmer interface for a product in motion](https://linear.app/blog/a-calmer-interface-for-a-product-in-motion):
   - **ลด Visual Noise และแยกชั้นของ Sidebar:** Linear ปรับสีพื้นของ Sidebar ให้หม่นและเป็นกลางกว่าพื้นที่เนื้อหาหลัก (Dimmer neutral sidebar) เพื่อให้สายตาโฟกัสที่ข้อมูลหลักโดยไม่ต้องตีเส้นขอบหนาหรือใส่เงาหนัก
   - **ใช้โมเดลสีแบบ Perceptually Uniform (LCH):** แทน HSL เดิม เพื่อให้สีที่มีค่าความสว่างเท่ากันมองเห็นความสว่างเท่ากันจริงในสายตามนุษย์ และสร้างโทนพื้นผิว/โหมด High Contrast ได้สม่ำเสมอ
   - **แยกบทบาทฟอนต์หัวข้อกับเนื้อหา:** ใช้ *Inter* สำหรับ UI text และ *Inter Display* สำหรับหัวข้อขนาดใหญ่เพื่อสร้างความคมชัดของลำดับชั้นโดยไม่เสียความอ่านง่าย
2. **Stripe (Accessible Color Systems):**
   - จาก [Designing accessible color systems](https://stripe.com/blog/accessible-color-systems): Stripe สร้างชุดสี Dashboard บนโมเดลสีเชิงการรับรู้เพื่อให้สีสถานะทุกตัวผ่านเกณฑ์ Contrast โดยไม่ซีดหม่นหรือแย่งความสนใจจากตัวเลขสำคัญ
3. **Shopify Polaris (Pro-Tool Aesthetic & Surface Depth):**
   - จาก [polaris.shopify.com](https://polaris.shopify.com/): Polaris นิยามหน้า Admin ว่าเป็น **เครื่องมือมืออาชีพ (Pro-Tool)** ที่ผู้ใช้เปิดทำงานทั้งวัน ไม่ใช่หน้าเว็บแบนราบที่ขาดมิติ Polaris ใช้ **Depth/Elevation อย่างมีเหตุผล** เพื่อแยกแถบคำสั่งลอย (Sticky Save Bar / Contextual Toolbar) ออกจากข้อมูลพื้นหลัง และออกแบบ `IndexTable` สำหรับงานกรอง ค้นหา และจัดการรายการจำนวนมากโดยเฉพาะ
4. **GOV.UK Design System (Field & Universal Legibility):**
   - จาก [design-system.service.gov.uk/styles/typography](https://design-system.service.gov.uk/styles/typography/): ใช้ฟอนต์ *GDS Transport* ซึ่งพัฒนามาจากป้ายทางหลวงอังกฤษที่ผ่านการทดสอบการอ่านในสภาพแสงน้อยและขณะเคลื่อนที่จริง ยึดหลัก **ไม่ใช้ตัวอักษรขนาดเล็กเกินไป**, รักษาจังหวะความสูงบรรทัด (Vertical Rhythm) ที่คาดเดาได้, จำกัดความยาวบรรทัด, และหลีกเลี่ยงการใช้ตัวหนาพร่ำเพรื่อเพื่อให้ผู้ใช้ทุกวัยและผู้มีปัญหาสายตาอ่านได้แม่นยำ
5. **Vercel Geist (Data Alignment & Tabular Precision):**
   - จาก [vercel.com/font](https://vercel.com/font): บังคับใช้ `font-variant-numeric: tabular-nums` หรือฟอนต์ Monospace (`Geist Mono`) กับคอลัมน์ตัวเลข เวลา เปอร์เซ็นต์ และตัวนับที่อัปเดตแบบเรียลไทม์ เพื่อป้องกันตัวเลขกระตุก (Layout jitter) และให้เปรียบเทียบแนวตั้งได้ทันที
6. **Atlassian Design System (Structured Spacing, Metrics & Elevation):**
   - จาก [atlassian.design/foundations/typography](https://atlassian.design/foundations/typography): แยก Token ตัวอักษรสำหรับ **Metrics (`font.metric.large/medium/small`)** ออกจาก Heading ปกติอย่างชัดเจน ใช้ฐานระยะห่าง 8 px (มีข้อย่อย 4 px) และแบ่งระดับพื้นผิวเป็น 3 ชั้นชัดคือ **Flat (พื้น/คอนเทนเนอร์), Raised (การ์ด/แถบที่ยกตัว), และ Overlay (Modal/Drawer/Popover)**

### 2.3 เจ็ดหลักการร่วมของ Operational Web App ที่ชนะรางวัล
เมื่อสังเคราะห์จากทั้ง 6 เวทีรางวัลและ 6 Design Systems ข้างต้น สิ่งที่ทำให้เว็บแอปปฏิบัติการดู "ระดับรางวัล" อย่างแท้จริงคือ:

1. **ความสงบของพื้นผิว (Visual Restraint):** ตัดเส้นขอบซ้อนทับที่ไม่จำเป็น ลดการตกแต่ง ให้สีเน้น (Accent) และสีสถานะทำงานเฉพาะจุดที่ต้องตัดสินใจ
2. **ลำดับชั้นสายตาภายใน 3 วินาที (Instant Visual Hierarchy):** แยกชั้นระหว่าง พื้นหลัง -> พื้นที่นำทาง (Sidebar) -> พื้นที่ข้อมูล (Surface) -> การ์ด/แถบกระทำหลัก (Raised/Primary Action) อย่างชัดเจน
3. **ความหนาแน่นของข้อมูลที่สแกนได้ (Scannable Data Density):** ข้อมูลสำคัญอยู่เหนือรอยพับ (Above the fold) ตัวเลขชิดขวาและเป็น Tabular, รหัสอ้างอิงแยกน้ำหนักสายตาออกจากชื่อหลัก, ตารางมีหัวตารางตรึงและแถวที่สแกนง่าย
4. **การเปิดเผยข้อมูลแบบค่อยเป็นค่อยไป (Progressive Disclosure):** แสดงเฉพาะคำสั่งหลักที่ใช้ 80% ของเวลา และซ่อนตัวเลือกข้อยกเว้นไว้ใน Sheet/Drawer/MoreInfo
5. **การตอบสนองที่สัมผัสได้และนิ่ง (Tactile & Calm Feedback):** แอนิเมชันสั้น (150–200 ms) สื่อสารเฉพาะการเปลี่ยนสถานะ ไม่มี Layout Shift และเคารพ `prefers-reduced-motion`
6. **สรีรศาสตร์ตามบริบทจริง (Field Ergonomics & Inclusivity):** พื้นที่กดใหญ่พอสำหรับมือเดียวกลางแจ้ง Contrast สูง ไม่พึ่งพาสีเพียงอย่างเดียวในการบอกความหมาย
7. **ความประณีตของงานตัวอักษร (Typographic Craft):** เลือกฟอนต์อย่างมีเหตุผลตามบริบทภาษา สระ/วรรณยุกต์ไม่ชนกัน และตัวอักษร/ตัวเลขที่คล้ายกันแยกออกชัดเจน

### 2.4 แยกให้ชัด: รูปแบบที่ควรนำมาใช้ vs รูปแบบจากเว็บรางวัลที่ต้องปฏิเสธ
สอดคล้องกับ [unslop-ui/SKILL.md](../../.agents/skills/unslop-ui/SKILL.md), [unslop-ui/references/tells.md](../../.agents/skills/unslop-ui/references/tells.md) และ [MASTER.md](../../design-system/janitorial/MASTER.md):

| ควรนำมาปรับใช้ (Patterns to Adopt) | ต้องปฏิเสธสำหรับระบบนี้ (Anti-Patterns to Reject) | เหตุผลเชิงปฏิบัติการ |
| :--- | :--- | :--- |
| พื้นหลัง Sidebar โทนกลางอ่อนกว่า Content เล็กน้อย (Linear) | ธีมมืด + แสงเรืองนีออน (Dark mode + neon glow) | แม่บ้านใช้มือถือกลางแจ้งแสงแดดจัด ธีมมืดอ่านยากและผิดกฎ [facility-0087](../adr/facility-0087-new-look-readable-at-the-sign.md) |
| แถบ Meter / Progress Bar แนวนอนคู่ตัวเลข Metric ชัดเจน (Atlassian / Stripe) | กราฟ 3D, WebGL, หรือวงแหวนกราฟิกใหญ่ที่กินพื้นที่แนวตั้งโดยไม่เพิ่มข้อมูล | หน้า Overview ต้องเห็นกลุ่มงานที่ต้องติดตามและเปรียบเทียบตึกได้ทันทีโดยไม่ต้องเลื่อนไกล |
| ระดับชั้นพื้นผิว 3 ระดับ (Flat / Subtle Raised / Overlay) (Polaris / Atlassian) | Glassmorphism (`backdrop-blur`), การ์ดซ้อนเงาหนา, หรือ Bento Grid ตกแต่ง | เบลอพื้นหลังลด Contrast กลางแจ้งและเปลือง GPU บนมือถือ Android ระดับกลาง |
| โทนสีกลางที่ตั้งใจเลือก + สีน้ำเงินเฉพาะสิ่งที่กดได้ | สีม่วง-น้ำเงินไล่เฉด (AI purple gradient) หรือธีมครีม-เซริฟ-เขียวเสจแบบ AI default | สร้างความสับสนกับสีสถานะ `Break` (ม่วง) และถูกจัดเป็น AI slop tell ใน `unslop-ui` |
| แอนิเมชันสั้น 150–200 ms เฉพาะ Overlay และ Tap Feedback | Scroll-jacking, Parallax, Fade-in ทุก Section, หรือ `hover:scale-105` ทุกการ์ด | ทำให้ Admin ที่ทำงานซ้ำทั้งวันเวียนหัว และหน่วงการทำงานของแม่บ้าน |
| ตัวอักษรภาษาไทยที่เลือกอย่างมีเจตนาและตรวจสอบคู่ตัวอักษรคล้ายกัน | ฟอนต์ Display/ลายมือ หรือฟอนต์แนวพาดหัวที่กว้างเกินไปในตาราง | ลดความผิดพลาดในการอ่านชื่อจุด รหัสพื้นที่ และหมายเหตุการแก้ไข |

---

## 3. งานวิจัย Typography และฟอนต์ (Global Award Winners + Thai Operational Readability)

### 3.1 เหตุผลเชิงเทคนิคที่เว็บแอปและ Design Systems ระดับโลกเลือกฟอนต์
จากการตรวจสอบสเปกทางการของฟอนต์ UI ชั้นนำ ได้แก่ **Inter** ([rsms.me/inter](https://rsms.me/inter/), [github.com/rsms/inter](https://github.com/rsms/inter)), **Geist** ([vercel.com/font](https://vercel.com/font)), **SF Pro** ([Apple HIG Typography](https://developer.apple.com/design/human-interface-guidelines/typography)), **IBM Plex** ([github.com/IBM/plex](https://github.com/IBM/plex)), **GDS Transport** ([GOV.UK Typography](https://design-system.service.gov.uk/styles/typography/)) และ **Plus Jakarta Sans** ([fonts.google.com](https://fonts.google.com/specimen/Plus+Jakarta+Sans)) พบคุณสมบัติทางวิศวกรรมตัวอักษร 5 ประการที่ซอฟต์แวร์ระดับรางวัลให้ความสำคัญเหมือนกัน:

1. **x-height สูงและช่องเปิดกว้าง (Tall x-height & Open Apertures):** ทำให้ตัวอักษรขนาด 13–14 px บนตาราง Admin และป้ายกำกับอ่านแยกตัวได้ง่ายกว่าฟอนต์เรขาคณิตที่มีช่องปิดแคบ (เช่น *Inter* ออกแบบ x-height สูงเฉพาะสำหรับขนาดข้อความหน้าจอ)
2. **Tabular Numerals (`font-variant-numeric: tabular-nums` / OpenType `tnum`):** บังคับให้ตัวเลข `0–9` กว้างเท่ากันทุกตัว ทำให้เวลา (`08:30`, `14:00`), จำนวนจุด (`12/15`), และเปอร์เซ็นต์ในตารางตรงคอลัมน์และไม่ขยับซ้ายขวาเมื่อข้อมูลอัปเดตผ่าน SignalR
3. **การแยกตัวอักษรที่หน้าตาคล้ายกัน (Character Disambiguation):** เช่น `0` กับ `O`, `1` กับ `l` กับ `I` (Inter มีชุด OpenType `ss02` และ `cv05` เพื่อใส่หางให้ตัว `l` โดยเฉพาะ) ซึ่งเป็นสิ่งสำคัญมากเมื่อหน้า Admin แสดงรหัสพื้นที่และรหัสพนักงาน (เช่น `A-01`, `B-10`, `I01`)
4. **Optical Sizing และ Dynamic Tracking:** ตาม [Apple HIG Typography](https://developer.apple.com/design/human-interface-guidelines/typography) หัวข้อขนาดใหญ่ (>= 20 px) ควรใช้ระยะห่างตัวอักษร (Tracking) แน่นขึ้นเล็กน้อยเพื่อความเป็นก้อนสายตา ส่วนข้อความขนาดเล็ก (<= 14 px) ต้องเว้นช่องไฟปกติหรือโปร่งเล็กน้อยเพื่อให้แต่ละตัวไม่ติดกัน
5. **ลำดับน้ำหนักที่ละเอียดพอ (Weight Granularity):** Operational UI ต้องมีอย่างน้อย 3 น้ำหนักที่ใช้งานจริงคือ **Regular (400)** สำหรับเนื้อหา, **Medium/SemiBold (500–600)** สำหรับป้ายกำกับ ปุ่ม และหัวตาราง, และ **Bold (700)** สำหรับหัวข้อและตัวเลข KPI หากฟอนต์ข้ามจาก 400 ไป 700 โดยไม่มี 500/600 จะทำให้การแยกชั้นข้อมูลในตารางหยาบเกินไป

### 3.2 เจาะลึก Typography ภาษาไทยสำหรับงานปฏิบัติการ (Thai Operational UI)

#### ก. ฟอนต์ "มีหัว (Looped)" vs "ไม่มีหัว (Loopless)" ในบริบทหน้างานจริง
จากเอกสารองค์ความรู้ของ Google Fonts ([fonts.google.com/knowledge](https://fonts.google.com/knowledge)), โครงการ Noto ([github.com/notofonts/thai](https://github.com/notofonts/thai)), IBM Plex ([github.com/IBM/plex](https://github.com/IBM/plex)) และงานของโรงพิมพ์ตัวอักษรไทย Cadson Demak ([github.com/cadsondemak/Anuphan](https://github.com/cadsondemak/Anuphan)):

- **ความเสี่ยงเรื่องตัวอักษรคล้ายกัน (Glyph Confusion) ในฟอนต์ไม่มีหัว:** ในขนาดเล็ก 13–14 px (ตาราง Admin) หรือเมื่ออ่านอย่างรวดเร็วกลางแสงแดด (มือถือแม่บ้าน) ฟอนต์ไม่มีหัวทำให้พยัญชนะบางคู่มีโครงสร้างใกล้เคียงกันมาก เช่น **`ข / ช`**, **`ผ / ฝ`**, **`พ / ฟ`**, **`ด / ค / ต`**, และเมื่อซ้อนกับสระและวรรณยุกต์ เช่น **`ข้ / ช้`** หรือ **`คิ / ดิ`** ความผิดพลาดในการกวาดสายตาจะสูงขึ้น โดยเฉพาะกับผู้ใช้งานที่ไม่ใช่กลุ่มเทคโนโลยีหรือผู้ใช้ช่วงวัยทำงาน 40–60 ปีที่คุ้นเคยกับโครงสร้างอักษรไทยแบบมีหัว
- **จุดแข็งของฟอนต์มีหัวที่ออกแบบมาเพื่อหน้าจอยุคใหม่ (Modern Screen-Hinted Looped):** ฟอนต์มีหัวยุคเก่าอย่าง Angsana หรือ Sarabun เดิมถูกออกแบบเพื่อสิ่งพิมพ์จึงดูแน่นและไม่เข้ากับ UI สมัยใหม่ แต่ฟอนต์มีหัวยุคใหม่ที่ออกแบบเพื่อหน้าจอดิจิทัลโดยเฉพาะอย่าง **`IBM Plex Sans Thai Looped`** และ **`Noto Sans Thai Looped`** รักษาหัววงกลมเป็นจุดยึดสายตา (Visual Anchor) ไว้ในขณะที่คุมความหนาเส้นให้สม่ำเสมอ (Unmodulated/Neo-grotesque) และเปิดช่องภายในตัวอักษรให้โปร่ง ทำให้ได้ทั้ง **ความแม่นยำในการอ่านระดับสูง** และ **ความสะอาดทันสมัยแบบซอฟต์แวร์องค์กร**
- **จุดแข็งของฟอนต์ไม่มีหัวยุคใหม่ที่ปรับสัดส่วนเพื่อ UI:** **`Anuphan`** (ออกแบบโดย Mint Tantisuwanna แห่ง Cadson Demak ให้เข้ากับสัดส่วนของ IBM Plex Sans) และ **`IBM Plex Sans Thai`** ช่วยให้หน้าจอมีจังหวะเรขาคณิตสะอาดตา เป็นที่นิยมในแอปผู้บริโภคและแดชบอร์ดสมัยใหม่ แต่ต้องทดสอบคู่ตัวอักษร `ข/ช`, `ด/ค/ต` ที่ขนาด 13–14 px บนจอความละเอียดมาตรฐาน (1x/Full HD ที่ Admin ใช้จริง ไม่ใช่เฉพาะจอ Retina)

#### ข. ระยะห่างแนวตั้งสำหรับสระและวรรณยุกต์ไทย (Multi-tier Diacritics)
อักษรไทยเป็นระบบเขียนแบบ Abugida ที่ซ้อนระดับได้ถึง 4 ชั้นแนวตั้ง (สระล่าง + พยัญชนะฐาน + สระบน + วรรณยุกต์ เช่น คำว่า `พื้นที่`, `ที่นั่ง`, `แก้ไข`, `ผู้ดูแล`)
- ระบบปัจจุบันใน [index.css](../../frontend/src/index.css) กำหนด `line-height: 1.5` สำหรับขนาด 13–18 px และ `1.3` สำหรับหัวข้อ 20–30 px ซึ่งเป็นค่าที่ถูกต้องแล้วตามหลักการเว้นพื้นที่สระ/วรรณยุกต์
- สิ่งที่ต้องระวังเมื่อเปลี่ยนฟอนต์คือ **Vertical Metrics (Ascent / Descent / Line Gap)** ของแต่ละฟอนต์ไม่เท่ากัน หากเลือกฟอนต์ที่ออกแบบเฉพาะสิ่งพิมพ์ (เช่น *Sarabun* ที่ตัวอักษรจริงเล็กกว่าค่า px ที่ตั้งไว้เมื่อเทียบกับ Latin) จะทำให้ข้อความ 14 px ดูเล็กลงทันทีและปุ่มที่มีไอคอน `lucide-react` 16 px ดูเบี้ยวจากแนวกึ่งกลาง (Vertical Misalignment) ในทางกลับกัน **IBM Plex Sans Thai / Looped** และ **Anuphan** ถูกปรับแกนความสูงให้สมดุลกับอักษร Latin และไอคอน UI

#### ค. การแสดงผลผสม ไทย + อังกฤษ + ตัวเลข (Mixed Script & Tabular Numerals)
หน้าจอของเราเต็มไปด้วยข้อความผสม เช่น `A-01 · ห้องน้ำชาย ชั้น 2`, `เข้างาน 07:58`, `ส่งแล้ว 14/18 จุด`, `±12 ม.`, `999+`
- ปัญหาใหญ่ของการใช้ `system-ui` ([facility-0072](../adr/facility-0072-system-font-instead-of-ibm-plex.md)) คือ **ระบบปฏิบัติการแต่ละเจ้าจับคู่ฟอนต์ไทยกับฟอนต์ละตินคนละตระกูลและคนละแบบ (มีหัว/ไม่มีหัวปนกัน)**:
  - **Windows:** ใช้ `Segoe UI` (Latin) คู่กับ **`Leelawadee UI`** (ไทย **มีหัว**)
  - **macOS / iOS:** ใช้ `SF Pro` (Latin) คู่กับ **`Thonburi`** (ไทย **มีหัว**) หรือ **`Sukhumvit Set`** (ไทย **ไม่มีหัว**, ออกแบบโดย Cadson Demak) ขึ้นกับบริบทและการ fallback ของเบราว์เซอร์
  - **Android:** ใช้ `Roboto` (Latin) คู่กับ **`Noto Sans Thai`** (ไทย **ไม่มีหัว**)
- ผลกระทบที่เกิดขึ้นจริงกับโปรเจกต์เรา (และถูกบันทึกไว้แล้วใน Consequences ของ [facility-0072](../adr/facility-0072-system-font-instead-of-ibm-plex.md)):
  1. ความกว้างบรรทัดและการตัดคำบน iPhone, Android และ Windows ไม่ตรงกัน ต้องตรวจหน้าจอบนอุปกรณ์จริงหลายเครื่องทุกรอบ
  2. **ป้าย QR ที่พิมพ์ (D5)** จะเปลี่ยนหน้าตาตัวอักษรไปตามเครื่องที่ Admin ใช้สั่งพิมพ์ (พิมพ์จาก Windows ได้ Leelawadee UI มีหัว แต่พิมพ์จาก Mac ได้ Thonburi/Sukhumvit Set) ทั้งที่ [facility-0087](../adr/facility-0087-new-look-readable-at-the-sign.md) ข้อ 8 ต้องการให้ป้ายบนผนังมีหน้าตาเหมือนกัน

#### ง. งบประมาณข้อมูลมือถือและกลไกการโหลดฟอนต์ (`facility-0055` & `facility-0072`)
เหตุผลหลักที่ [facility-0072](../adr/facility-0072-system-font-instead-of-ibm-plex.md) เลิกใช้ `@fontsource/ibm-plex-sans-thai` คือเพื่อลดการดาวน์โหลดไฟล์ฟอนต์บนอินเทอร์เน็ตมือถือของแม่บ้าน ([facility-0055](../adr/facility-0055-data-retention-and-pdpa-before-production.md)) อย่างไรก็ตาม จากข้อมูลจริงด้านไฟล์เว็บฟอนต์ยุคปัจจุบัน ([fontsource.org](https://fontsource.org/)):

- **ขนาดไฟล์จริงแบบ WOFF2 + `unicode-range` subsetting:**
  - `@fontsource/ibm-plex-sans-thai-looped` หรือ `@fontsource/ibm-plex-sans-thai` (Static 3 น้ำหนัก: 400, 600, 700): ไฟล์ WOFF2 เฉพาะชุดอักษรไทยอยู่ที่ราว **12–15 kB ต่อน้ำหนัก** (ตามที่เคยวัดไว้จริงในโปรเจกต์นี้ใน [facility-0072](../adr/facility-0072-system-font-instead-of-ibm-plex.md)) และชุด Latin พื้นฐานอีกราว **15–20 kB ต่อน้ำหนัก** รวม 3 น้ำหนักราว **75–105 kB** ครั้งเดียว (หรือราว **36–45 kB** หากนับเฉพาะบล็อกภาษาไทยเมื่อใช้ชุดอักษรละตินน้อย)
  - `@fontsource-variable/anuphan` (Variable Font แกน `wght`): ไฟล์ต้นฉบับ TTF ~210–214 kB แต่เมื่อบีบอัดเป็น WOFF2 และแยก `unicode-range` ผ่าน Fontsource ขนาดชุดย่อยอยู่ที่ราว **20–50 kB ต่อ subset** (ได้ทุกน้ำหนัก 100–700 ในไฟล์เดียว)
  - `@fontsource-variable/noto-sans-thai` / `noto-sans-thai-looped` (Variable Font แกน `wdth,wght`): ชุดย่อย WOFF2 อยู่ที่ราว **30–70 kB**
- **พฤติกรรมการแคช (Caching Reality):** หากโฮสต์ไฟล์ฟอนต์เองในโปรเจกต์ (Self-hosted ผ่าน Vite asset hashing) พร้อม Header `Cache-Control: public, max-age=31536000, immutable` แม่บ้านจะดาวน์โหลดไฟล์ฟอนต์ **เพียงครั้งเดียวเมื่อเปิดเว็บครั้งแรก** (~50–90 kB ซึ่งเล็กกว่ารูปถ่ายในแชต LINE 1 รูปถึง 10 เท่า) และในการสแกน QR ทุกวันตลอดทั้งเดือนจะใช้ **0 kB** จากเบราว์เซอร์แคช พร้อมใช้ `font-display: swap` เพื่อไม่บล็อกการแสดงผลครั้งแรก (First Contentful Paint)

### 3.3 ตารางเปรียบเทียบฟอนต์สำหรับ Janitorial Management Dashboard

| ฟอนต์ | รูปแบบไทย | ความอ่านง่าย Admin (13–14px) | ความชัดกลางแจ้งมือถือ (16px+) | ความเคลียร์วรรณยุกต์/สระ | รองรับน้ำหนัก & Tabular (`tnum`) | ความสม่ำเสมอข้าม OS & ป้ายพิมพ์ D5 | ขนาดโหลดครั้งแรก (WOFF2 subset) | สัญญาอนุญาต |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **IBM Plex Sans Thai Looped** | มีหัว (Screen Looped) | สูงมาก (แยก ข/ช, ด/ค/ต ชัด) | สูงมาก | ดีมาก (สัดส่วนเท่า IBM Plex) | 7 น้ำหนัก (100–700), รองรับ `tnum` | 100% ทุกเครื่องและป้ายพิมพ์ | ~15–30 kB ต่อน้ำหนัก (3 น้ำหนัก ~50–90 kB) | SIL OFL 1.1 |
| **Noto Sans Thai Looped** | มีหัว (Traditional Looped) | สูงมาก | สูงมาก | ดีมาก (CTL shaping มาตรฐาน) | Variable (100–900 + width), รองรับ `tnum` | 100% ทุกเครื่องและป้ายพิมพ์ | ~30–70 kB (Variable subset) | SIL OFL 1.1 |
| **Anuphan** (Cadson Demak) | ไม่มีหัว (Modern UI) | สูง (ต้องตรวจ 13px จอ 1x) | สูง | ดีมาก (ปรับจูนให้เข้ากับ IBM Plex) | Variable (100–700), รองรับ `tnum` | 100% ทุกเครื่องและป้ายพิมพ์ | ~20–50 kB (Variable subset) | SIL OFL 1.1 |
| **IBM Plex Sans Thai** | ไม่มีหัว (Neo-grotesque) | สูง | สูง | ดีมาก | 7 น้ำหนัก (100–700), รองรับ `tnum` | 100% ทุกเครื่องและป้ายพิมพ์ | ~12–30 kB ต่อน้ำหนัก (3 น้ำหนัก ~45–85 kB) | SIL OFL 1.1 |
| **LINE Seed Sans TH** | ไม่มีหัว (Geometric) | ปานกลาง-สูง | สูง | ดี | **มีเพียง 5 น้ำหนัก (250/400/700/800/900) ไม่มี 500/600**, `tnum` จำกัด | 100% | ~25–40 kB ต่อน้ำหนัก (static) | SIL OFL 1.1 (แนะนำให้เครดิต) |
| **Noto Sans Thai** | ไม่มีหัว (Neutral) | ปานกลาง-สูง | สูง | ดีมาก | Variable (100–900 + width), รองรับ `tnum` | 100% | ~30–70 kB (Variable subset) | SIL OFL 1.1 |
| **Sarabun** | มีหัว (Semi-serif เอกสาร) | ปานกลาง (x-height เล็กกว่า UI ทั่วไป) | ปานกลาง | ดี | 8 น้ำหนัก, ไม่เหมาะกับ UI แน่น | 100% | ~15–25 kB ต่อน้ำหนัก | SIL OFL 1.1 |
| **Prompt / Kanit** | ไม่มีหัว (Geometric / Display) | ต่ำ-ปานกลาง (ตัวกว้าง เปลืองคอลัมน์ตาราง) | สูงในหัวข้อ | ปานกลาง | 9 น้ำหนัก, กว้างเกินไปสำหรับตาราง 12 หน้า | 100% | ~15–30 kB ต่อน้ำหนัก | SIL OFL 1.1 |
| **System Font ปัจจุบัน (`facility-0072`)** | ปนกัน (Win/Mac มีหัว, Android/iOS บางจุดไม่มีหัว) | ปานกลาง-สูง (ขึ้นกับ OS) | ปานกลาง-สูง (ขึ้นกับเครื่อง) | ดีตาม OS | ขึ้นกับ OS (`tabular-nums` ต่างกันในบางเครื่อง) | ไม่สม่ำเสมอ (ป้าย D5 ต่างตามเครื่องพิมพ์) | **0 kB** | Built-in OS |

### 3.4 ข้อสรุปและคำแนะนำด้าน Typography (Typography Recommendation)

#### คำแนะนำหลัก (Primary Recommendation — แนะนำให้เสนอเจ้าของโปรเจกต์แก้ไข `facility-0072`):
ใช้ **`IBM Plex Sans Thai Looped`** แบบ Self-hosted ผ่าน `@fontsource/ibm-plex-sans-thai-looped` โดยโหลดเฉพาะ **3 น้ำหนักที่ระบบใช้จริง: `400` (Regular), `600` (SemiBold), และ `700` (Bold)** คู่กับฟอนต์ Monospace (`ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`) สำหรับรหัสเฉพาะทาง

**เหตุผลรองรับเชิงวิศวกรรมและการออกแบบ:**
1. **ชนะเรื่องความแม่นยำในการอ่านทั้ง 2 ขั้ว:** ตาราง Admin ที่ขนาด 13–14 px มีชื่อพื้นที่ รหัส และหมายเหตุปัญหาหนาแน่น ขณะที่มือถือแม่บ้านต้องอ่านเร็วกลางแจ้ง โครงสร้าง "มีหัวแบบหน้าจอดิจิทัล" ของ `IBM Plex Sans Thai Looped` ป้องกันการอ่านผิดระหว่าง `ข/ช`, `ผ/ฝ`, `ด/ค/ต` ได้ดีที่สุดโดยไม่ดูล้าสมัยเหมือนฟอนต์ราชการ
2. **สมดุล ไทย-อังกฤษ-ตัวเลข ในระดับออกแบบเดียวกับ IBM Carbon:** ออกแบบให้เข้าคู่กับ Latin ของ IBM Plex Sans โดยตรง ทำให้เวลา (`08:30`), รหัสพื้นที่ (`A-01`), และเปอร์เซ็นต์เรียงตัวสวยงามด้วย `tabular-nums`
3. **แก้ปัญหาป้าย QR (D5) และความเพี้ยนข้ามเครื่องได้ถาวร:** ป้ายที่พิมพ์จากคอมพิวเตอร์ Windows หรือ Mac จะได้ตัวอักษรเหมือนกัน 100% และลดภาระการไล่แก้บรรทัดตัดคำเพี้ยนระหว่าง iPhone กับ Android
4. **ไม่ขัดต่อจิตวิญญาณของ `facility-0055` เรื่องเน็ตมือถือ:** ด้วยขนาด WOFF2 subset 3 น้ำหนัก (~50–90 kB รวมครั้งเดียว) และ Immutable Cache ค่าใช้จ่ายเน็ตของแม่บ้านเกิดขึ้นครั้งเดียวตอนเปิดใช้งานครั้งแรก และเป็น **0 kB** ในทุกกะถัดไป
5. **ผ่านเกณฑ์ `unslop-ui` อย่างสง่างาม:** เป็นการเลือกฟอนต์ที่มีเหตุผลเฉพาะบริบทภาษาไทยและงานปฏิบัติการ ไม่ใช่การปล่อยฟอนต์ Default แบบ Inter/Geist/system-ui โดยไม่ได้ออกแบบ

#### ทางเลือกสำรอง (Alternatives):
- **ทางเลือกที่ 1 (หากเจ้าของโปรเจกต์ต้องการบุคลิก "ไม่มีหัว" ที่ทันสมัยและเบาเป็นไฟล์เดียว):** เลือก **`Anuphan`** (`@fontsource-variable/anuphan`, Cadson Demak, SIL OFL) เพราะเป็น Variable Font น้ำหนักครบ 100–700, สัดส่วนเข้ากับ IBM Plex Latin, ไม่กว้างเกินไปเหมือน `Prompt`/`Kanit`, และมีน้ำหนัก 500/600 ครบต่างจาก `LINE Seed Sans TH` (ที่ขาดน้ำหนัก 500 และ 600 ซึ่งเป็นน้ำหนักหัวใจของปุ่ม ป้ายสถานะ และหัวตารางใน Enterprise Light)
- **ทางเลือกที่ 2 (หากเจ้าของโปรเจกต์ยืนยันคงกฎ 0 kB ของ `facility-0072` อย่างเคร่งครัดสำหรับมือถือแม่บ้าน):**
  - คง `system-ui` บนเส้นทางมือถือ Cleaner เพื่อรักษา 0 kB แต่ปรับลำดับ Fallback ใน `index.css` ให้ชัดเจนขึ้นเป็น: `system-ui, -apple-system, 'Segoe UI', 'Leelawadee UI', 'Sukhumvit Set', 'Noto Sans Thai', Roboto, sans-serif` พร้อมเพิ่ม `font-synthesis-weight: none;` (หรือทดสอบน้ำหนัก 600 บนแต่ละ OS) และปรับ Heading Tracking
  - หรือใช้แนวทาง **โหลด `IBM Plex Sans Thai Looped` เฉพาะ Admin Shell และหน้าพิมพ์ป้าย D5 (Desktop / Wi-Fi ออฟฟิศ)** เพื่อให้ตาราง 12 หน้าและป้ายพิมพ์ D5 คมชัดสม่ำเสมอ 100% โดยไม่เพิ่มปริมาณข้อมูลให้มือถือแม่บ้านแม้แต่ไบต์เดียว (เป็นทางสายกลางที่สอดคล้องกับทั้ง `facility-0055` และ `facility-0087`)

---

## 4. ข้อเสนอการ Redesign ที่ลงมือทำได้จริงสำหรับ Janitorial Management Dashboard

### 4.1 สิ่งที่ระบบ Enterprise Light ปัจจุบัน "ทำได้ดีมากอยู่แล้ว" (ต้องรักษาไว้ห้ามทำลาย)
จากการตรวจสอบโค้ดจริงใน [index.css](../../frontend/src/index.css), [AppLayout.tsx](../../frontend/src/shared/components/AppLayout.tsx), [AdminNav.tsx](../../frontend/src/shared/components/AdminNav.tsx), [Boxes.tsx](../../frontend/src/shared/components/Boxes.tsx), [StatusChip.tsx](../../frontend/src/shared/components/StatusChip.tsx), [KpiCard.tsx](../../frontend/src/shared/components/KpiCard/KpiCard.tsx), [CheckInPage.tsx](../../frontend/src/pages/check-in/CheckInPage/CheckInPage.tsx) และ [MyWorkPage.tsx](../../frontend/src/pages/my-work/MyWorkPage.tsx) พบจุดแข็งระดับมาตรฐานสากลที่ต้องปกป้อง:

1. **วินัยสีเชิงความหมาย (Semantic Color Discipline):** สีน้ำเงิน (`#2457C5`, Contrast 6.5:1) ใช้เฉพาะสิ่งที่กดได้ และสีสถานะ 6 โทนมีคำ + ไอคอนเสมอ ตรงตามหลัก Stripe และ GOV.UK
2. **สรีรศาสตร์มือถือหน้างาน (Field-Tested Phone Ergonomics):** ใช้ `min-h-svh` แทน `dvh`, เคารพ `env(safe-area-inset-*)`, ปุ่มหลักสูง 56 px (`size="main"`), มี `tapFeedback` ภายใน 100 ms และยุบคำสั่งรองในหน้า Check-in ไปไว้ใน `OtherActionsSheet` (Progressive Disclosure ที่ยอดเยี่ยม)
3. **โครงสร้าง Navigation ของ Admin ที่นิ่ง (Zero Layout Jitter):** แบ่งเมนู 12 หน้าเป็น 3 กลุ่มตาม Mental Model และจองช่องกว้าง 48 px (`w-12`) สำหรับตัวนับ Alert ไว้ตลอดเวลาไม่ให้เมนูขยับตอน Polling
4. **ความสามารถในการเข้าถึงของตาราง (`HorizontalScrollArea`):** รองรับ `ResizeObserver`, คีย์บอร์ด `ArrowLeft/ArrowRight/Home/End`, และการเลื่อนไม่ให้คอลัมน์ตรึงซ้ายบังช่องที่โฟกัส (`leadingOverlayWidth`)
5. **Motion และ Iconography ที่สะอาด:** ใช้ Pure CSS GPU-composited motion 150–200 ms พร้อม `prefers-reduced-motion` ([facility-0229](../adr/facility-0229-subtle-snappy-motion-system.md) อ้างอิงใน [index.css](../../frontend/src/index.css)) และใช้ `lucide-react` เท่านั้น ไม่มีอีโมจิและไม่มี AI slop tell

### 4.2 ข้อเสนอ Redesign เชิงปฏิบัติ แยกตาม 3 พื้นผิวและป้ายพิมพ์ D5 (เรียงตามผลกระทบสูงสุด)

#### พื้นผิวที่ 1: Admin Desktop (12 หน้า — Overview, Dashboard, Attendance, Alerts, Schedules, Tables)

1. **แทนที่วงแหวน `conic-gradient` ขนาด 144 px ใน `CoveragePanel.tsx` ด้วย Metric + Linear Progress Bar (Impact: สูงมาก)**
   - **ปัญหาที่พบในโค้ดจริง:** ใน [CoveragePanel.tsx](../../frontend/src/pages/overview/CoveragePanel/CoveragePanel.tsx) บรรทัด 20–33 แสดงวงแหวน `conic-gradient` ขนาดใหญ่ (`size-36` = 144x144 px) ทั้ง 3 คอลัมน์ ส่งผลให้ส่วน "สรุปผลของกะ" กินความสูงหน้าจอมากและดัน `FollowUpGroups` กับ `BuildingComparison` ลงไปด้านล่าง ทั้งที่ [pages/admin.md](../../design-system/janitorial/pages/admin.md) บรรทัด 35 ระบุแนวทางเดิมไว้อยู่แล้วว่า *"Show the ratio as text with a thin progress bar when the base is known and greater than zero"*
   - **แนวทาง Redesign (อ้างอิง Atlassian Metric Scale & Linear):** เปลี่ยนเป็น Metric Header ชิดซ้าย (`text-3xl font-bold tabular-nums` + อัตราส่วน `text-sm text-text-2`), แถบความคืบหน้าแนวนอนสูง 8 px (`h-2 rounded-sm`) ที่อ่านสัดส่วนเปรียบเทียบได้แม่นยำกว่าวงกลม, และแถวปุ่ม Drill-through ด้านล่าง จะประหยัดพื้นที่แนวตั้งได้ราว 90–110 px ทำให้หน้า [OverviewPage.tsx](../../frontend/src/pages/overview/OverviewPage/OverviewPage.tsx) เห็นทั้งภาพรวมกะและจุดที่ต้องติดตามพร้อมกันใน 1 หน้าจอ 1280x800
2. **แยกชั้นพื้นผิว Sidebar ออกจากพื้นที่ทำงานหลัก (Impact: สูง, อ้างอิง Linear 2024/2026)**
   - **ปัญหาที่พบในโค้ดจริง:** ปัจจุบันใน [AppLayout.tsx](../../frontend/src/shared/components/AppLayout.tsx) Sidebar ใช้ `bg-surface` (`#FFFFFF`) สีเดียวกับ Card และ Table ทุกใบ ทำให้ Sidebar แข่งความเด่นกับเนื้อหาหลัก
   - **แนวทาง Redesign:** เพิ่ม Token `--color-sidebar: #F8FAFC` (เทาสว่างอมฟ้าเย็นเบากว่า `--color-bg` `#F4F6F8` เล็กน้อย หรือใช้โทนเดียวกับ `--color-surface-2` `#F9FAFB`) พร้อมเส้นเน้นด้านซ้าย 3 px บนเมนูที่เลือกอยู่ (`aria-current="page"`) คู่กับพื้น `accent-subtle` ทำให้สายตาของ Admin จับพื้นที่เนื้อหาสีขาวบริสุทธิ์ตรงกลางได้ทันที
3. **ยกระดับความสแกนง่ายของตารางข้อมูล (`Boxes.tsx` `Table` และ `AreaResults.tsx`) (Impact: สูง, อ้างอิง Polaris `IndexTable` & Vercel Geist)**
   - **ปัญหาที่พบในโค้ดจริง:** ใน [Boxes.tsx](../../frontend/src/shared/components/Boxes.tsx) แถวตารางไม่มี `hover:bg-surface-2` สำหรับการไล่สายตาแนวนอนด้วยเมาส์ และใน [AreaResults.tsx](../../frontend/src/pages/overview/AreaResults/AreaResults.tsx) บรรทัด 125 แสดงรหัสและชื่อพื้นที่รวมเป็นสตริงเดียว (`${row.code} · ${row.name}`) ด้วยน้ำหนักและขนาดเท่ากัน
   - **แนวทาง Redesign:**
     - เพิ่ม `[:where(&_tbody_tr:hover)]:bg-surface-2/70` (หรือโทนอ่อนที่กำหนดเป็น Token) เฉพาะอุปกรณ์ที่มี Pointer เพื่อช่วยไล่สายตาข้ามตารางกว้าง 720–900 px
     - แยกลำดับชั้นสายตาในเซลล์หลัก: แสดงชื่อพื้นที่เป็นตัวหลัก (`font-semibold text-text`) และแสดงรหัสพื้นที่ (`row.code`) ด้วย `font-mono text-xs text-text-2` ด้านหน้าหรือบรรทัดรอง เพื่อให้ Admin กวาดสายตาหาชื่อและรหัสได้เร็วขึ้น
     - ตรึงหัวตาราง (`sticky top-0 z-10`) ในตารางที่มีความสูงมาก และเพิ่มเงาขอบแนวตั้งจาง ๆ ที่คอลัมน์ซ้ายเมื่อตารางมีการเลื่อนแนวนอน (`overflows === true`) เพื่อบอกให้รู้ว่าเลื่อนต่อได้
4. **ความกระชับของ Filter Toolbar (`OverviewPage.tsx` และหน้าตัวกรองอื่น) (Impact: ปานกลาง)**
   - ใน [OverviewPage.tsx](../../frontend/src/pages/overview/OverviewPage/OverviewPage.tsx) บรรทัด 46–104 ใช้ `items-start` ทำให้ปุ่ม `กลับกะปัจจุบัน` ต้องใช้ `sm:mt-6` แบบ manual เพื่อจัดแนวให้ตรงกับช่องกรอก ควรเปลี่ยนเป็นการจัดแนวฐานล่าง (`lg:items-end`) ร่วมกับความสูงสม่ำเสมอของตัวควบคุม (`min-h-9`) เพื่อให้ทุกคอนโทรลในแถบตัวกรองเรียงเป็นเส้นแนวนอนเดียวกันอย่างเนี้ยบตามหลัก Layout Quality ของ `unslop-ui`
5. **ปรับปรุงการ์ด KPI (`KpiCard.tsx`) ให้สื่อความหมายระดับ Pro-Tool (Impact: ปานกลาง)**
   - ใน [KpiCard.tsx](../../frontend/src/shared/components/KpiCard/KpiCard.tsx) เพิ่มความต่างระหว่างตัวเลขหลัก (`text-3xl font-bold tracking-tight tabular-nums` สำหรับตัวเลขสรุปหลัก) กับป้ายชื่อ (`text-xs font-semibold text-text-2`) และจัดตำแหน่งไอคอนให้อยู่ในกรอบสีพื้นอ่อนขนาด `size-8` (`rounded-md`) เฉพาะโทนสถานะเพื่อช่วยให้ Admin แยกประเภทการ์ดจากหางตาได้เร็วขึ้นโดยไม่เพิ่มความรก

#### พื้นผิวที่ 2: Supervisor Responsive (`MyBuildingPage`, `SchedulePage`, `ScheduleContextBar`)

1. **เพิ่มระดับพื้นผิว (Raised Elevation) ให้ `ScheduleContextBar` (Impact: สูง, อ้างอิง Polaris Sticky Action Bar)**
   - ใน [ScheduleContextBar.tsx](../../frontend/src/pages/schedules/SchedulePage/ScheduleContextBar.tsx) ปัจจุบันแถบจัดการวันที่เลือกใช้กรอบ `border-border bg-surface` เหมือน Panel ทั่วไป ทำให้กลืนกับตารางรอบด้านเมื่อเลือกช่อง `(person, day)`
   - **แนวทาง Redesign:** ใช้ Token `--shadow-raised` (เงาบางมาก 1–4 px) ร่วมกับขอบสี `border-accent/40` หรือแถบซ้ายสี `accent` เพื่อยกระดับให้เห็นชัดว่าเป็น **Contextual Action Bar ที่กำลังทำงานอยู่** และพิจารณายึดติดด้านล่างหน้าจอ (`sticky bottom-3 z-20`) บนหน้าจอเดสก์ท็อป/แท็บเล็ตเมื่อตารางรายชื่อยาว
2. **แยกสถานะ "กดเลือกอยู่" กับ "ยังไม่เลือก" ให้คมชัดขึ้นใน `MyBuildingPage` `FilterTile` (Impact: ปานกลาง)**
   - ใน [MyBuildingPage.tsx](../../frontend/src/pages/my-building/MyBuildingPage.tsx) บรรทัด 81–104 การ์ด "รอตรวจ" ใช้พื้น `bg-pending-bg` ตลอดเวลาแม้ยังไม่ถูกกดเลือกเป็นตัวกรอง ขณะที่ "รอแม่บ้านแก้" และ "ตรวจผ่าน" ใช้ `bg-surface` ทำให้ผู้ใช้เข้าใจผิดได้ว่า "รอตรวจ" ถูกเลือกกรองอยู่แล้ว
   - **แนวทาง Redesign:** ให้ทั้ง 3 การ์ดใช้พื้น `bg-surface` เหมือนกันเมื่อยังไม่เลือก (แยกด้วยสีตัวเลขและไอคอนตามสถานะ) และเมื่อถูกกดเลือก (`aria-pressed="true"`) จึงแสดงกรอบ `border-2 border-accent bg-accent-subtle` ตามกฎสีน้ำเงิน = สิ่งที่เลือก/กดได้ ใน [MASTER.md](../../design-system/janitorial/MASTER.md)

#### พื้นผิวที่ 3: Cleaner Mobile (`MyWorkPage`, `NextJob`, `CheckInPage`, `ScanPage`)

1. **ยกระดับการอ่านกลางแจ้งของการ์ด "ทำอันนี้ก่อน" (`NextJob.tsx`) (Impact: สูงมาก, อ้างอิง Apple Design Awards Inclusivity & GOV.UK)**
   - **ปัญหาที่พบในโค้ดจริง:** ใน [NextJob.tsx](../../frontend/src/pages/my-work/NextJob.tsx) ใช้พื้นแถบหัวการ์ดสีอ่อน (`bg-rework-bg`, `bg-overdue-bg`) และชิปสถานะสีอ่อนซ้อนกันในแถบเดียวกัน เมื่ออยู่กลางแดดจัดความต่างของสีอ่อนบนพื้นขาวจะลดลงอย่างมาก
   - **แนวทาง Redesign (สอดคล้องกับ [DESIGN_SPEC.md](enterprise-light/DESIGN_SPEC.md) §5):**
     - สำหรับงานเร่งด่วน (`Rework` / `Overdue`) ใช้ **Solid High-Contrast Status Chip** (พื้นสีเข้ม `--color-rework` / `--color-overdue-strong` ตัวอักษร `#FFFFFF`) หรือแถบเน้นด้านซ้ายหนา 4 px (`border-l-4`) เพื่อดึงสายตาทันทีกลางแจ้ง
     - ขยายชื่อจุดทำความสะอาดใน `NextJob` จาก `text-lg` (18 px) เป็น `text-xl` (20 px) เพื่อให้เทียบชัดกับคำแนะนำด้านล่าง และแยกกล่องหมายเหตุ "หัวหน้าให้แก้" ออกเป็นแถบพื้นอ่อนมีไอคอนเตือนชัดเจนไม่ให้ปนกับรายละเอียดจุดปกติ
2. **แยกขอบเขตของ `BottomBar` ใน `CheckInPage.tsx` ด้วย Hairline + Subtle Upward Shadow (Impact: ปานกลาง)**
   - ใน [CheckInPage.tsx](../../frontend/src/pages/check-in/CheckInPage/CheckInPage.tsx) เมื่อมีแจ้งเตือนหลายใบ (`isDayOff`, `isLeave`, `transferPending`, `AttendanceTimeline`) เนื้อหาจะเลื่อนผ่านด้านหลัง `BottomBar` การเพิ่มเงาด้านบนแบบบาง (`0 -2px 8px rgb(16 24 40 / 0.06)`) บน `BottomBar` ช่วยให้แม่บ้านแยกปุ่มหลักสีน้ำเงินสูง 56 px ออกจากเนื้อหาที่กำลังเลื่อนได้อย่างเป็นธรรมชาติ (ตามมาตรฐาน iOS/Polaris)
3. **ปรับจังหวะความหนาและตัวเลขใน `ShiftSummaryCard` (`MyWorkPage.tsx`) (Impact: เล็กน้อย-ปานกลาง)**
   - ใน [MyWorkPage.tsx](../../frontend/src/pages/my-work/MyWorkPage.tsx) บรรทัด 208 แถบความคืบหน้าสูงเพียง `h-1.5` (6 px) ซึ่งมองยากกลางแจ้ง ควรเพิ่มเป็น `h-2` (8 px) และให้ตัวเลข `ส่งแล้ว X จาก Y จุด` มีขนาดและความคมชัดระดับสายตากวาดผ่านได้ทันที

#### พื้นผิวที่ 4: ป้าย QR ที่พิมพ์ (D5 — `PrintSignsPage.tsx`)

- **กฎเหล็กที่ต้องรักษา ([facility-0087](../adr/facility-0087-new-look-readable-at-the-sign.md) ข้อ 8):** ห้ามแก้ไขขนาดกระดาษ A4 (`210mm x 297mm`), ขอบ `8mm`, ขนาด QR (`36mm` / `80mm`), และขนาดฟอนต์ `pt` บนตัวป้าย เพื่อให้ป้ายเดิมที่ติดผนังอยู่แล้วกับป้ายใหม่เข้าชุดกัน
- **สิ่งที่ปรับปรุงได้โดยไม่กระทบตัวป้ายจริง:**
  1. เพิ่ม `shadow-raised` (เฉพาะโหมดหน้าจอ `print:shadow-none`) ให้แผ่น A4 พรีวิวบนพื้น `bg-skeleton` ใน [PrintSignsPage.tsx](../../frontend/src/pages/print-signs/PrintSignsPage.tsx) บรรทัด 120 เพื่อให้ Admin มองเห็นขอบกระดาษ A4 ชัดเจนก่อนสั่งพิมพ์
  2. หากอนุมัติใช้ `IBM Plex Sans Thai Looped` ตัวอักษรบนป้ายพิมพ์ D5 จะเหมือนกันทุกเครื่องพิมพ์โดยอัตโนมัติ (ต้องทดสอบพิมพ์จริง 1 แผ่นทั้งขนาดเล็ก 6 ป้ายและ A5 เพื่อยืนยันว่าไม่มีชื่อจุดยาวตัดบรรทัดล้นกรอบ)

---

### 4.3 ร่างสเปก Design Tokens และ Typography ที่เสนอ (Draft Proposal)

> **หมายเหตุ:** บล็อก CSS ด้านล่างเป็น **ร่างข้อเสนอสำหรับให้เจ้าของโปรเจกต์พิจารณา** ยังไม่ได้นำไปแก้ไขใน [frontend/src/index.css](../../frontend/src/index.css)
> - การเปลี่ยน `--font-sans` ต้องได้รับอนุมัติเพื่อแก้ไข/แทนที่ [facility-0072](../adr/facility-0072-system-font-instead-of-ibm-plex.md)
> - การเพิ่ม Token สีพื้นผิว (`--color-sidebar`, `--color-row-hover`) และเงา (`--shadow-raised`, `--shadow-bottom-bar`) ต้องบันทึกเป็น Amendment ของ [facility-0087](../adr/facility-0087-new-look-readable-at-the-sign.md) และอัปเดตใน [MASTER.md](../../design-system/janitorial/MASTER.md) พร้อมกัน

```css
/* === ร่างข้อเสนออัปเกรด @theme ใน frontend/src/index.css (Draft Only) === */
@theme {
  /* 1. Typography: ข้อเสนอหลัก (ต้องอนุมัติแก้ facility-0072)
   * Self-hosted @fontsource/ibm-plex-sans-thai-looped (400, 600, 700) + unicode-range subsetting
   * ทางเลือกรอง (ไม่มีหัว): 'Anuphan Variable', ...
   * ทางเลือก 0 kB (คง facility-0072): system-ui, -apple-system, 'Segoe UI', 'Leelawadee UI', 'Sukhumvit Set', 'Noto Sans Thai', Roboto, sans-serif
   */
  --font-sans: 'IBM Plex Sans Thai Looped', system-ui, -apple-system, 'Segoe UI', 'Leelawadee UI', 'Noto Sans Thai', sans-serif;
  --font-mono: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;

  /* 2. Calmer Surface Hierarchy (อ้างอิง Linear & Polaris) */
  --color-bg: #f4f6f8;
  --color-sidebar: #f8fafc;       /* ใหม่: แยก Sidebar ให้สงบกว่า Card สีขาว */
  --color-surface: #ffffff;
  --color-surface-2: #f9fafb;     /* หัวตาราง, แถวปิดใช้งาน */
  --color-row-hover: #f4f7fb;     /* ใหม่: แถบไฮไลต์บางเมื่อเอาเมาส์ชี้แถวตาราง */

  /* 3. Elevation Scale 3 ระดับ (อ้างอิง Atlassian & Polaris: Flat / Raised / Overlay) */
  --shadow-raised: 0 1px 2px rgb(16 24 40 / 0.06), 0 1px 3px rgb(16 24 40 / 0.04); /* ใหม่: Contextual bar, Preview A4 */
  --shadow-bottom-bar: 0 -2px 8px rgb(16 24 40 / 0.06);                            /* ใหม่: แยก BottomBar มือถือจากเนื้อหาที่เลื่อน */
  --shadow-overlay: 0 12px 32px rgb(16 24 40 / 0.18);                              /* เดิม: Modal, Drawer, Sheet */

  /* 4. Tracking สำหรับหัวข้อและตัวเลข KPI (อ้างอิง Apple HIG & Atlassian) */
  --tracking-heading: -0.015em;   /* ใช้กับ text-xl / text-2xl / text-3xl ภาษาละตินและตัวเลข KPI */
  --tracking-normal: 0em;         /* คงค่า 0em เสมอสำหรับข้อความภาษาไทยเพื่อไม่ให้สระชนกัน */
}
```

**ข้อควรระวังเฉพาะภาษาไทยเกี่ยวกับ Letter-Spacing (`tracking`):**
ห้ามใส่ negative letter-spacing แรง ๆ กับตัวอักษรภาษาไทย เพราะจะทำให้สระบน/วรรณยุกต์ของพยัญชนะติดกันดูเบียด ให้ใช้ `--tracking-heading` เฉพาะตัวเลข KPI (`tabular-nums`) หรือหัวข้อขนาดใหญ่ 24–30 px ในระดับเบามาก (`-0.01em` ถึง `-0.015em`) และทดสอบด้วยตาจริงเสมอ

---

### 4.4 แผนการดำเนินการแบบแบ่งระยะ (Phased Implementation Roadmap)

เพื่อให้การปรับโฉมมีความเสี่ยงต่ำ ไม่กระทบ Business Logic, API, หรือ Test ที่มีอยู่ และปฏิบัติตามกฎใน [AGENTS.md](../../AGENTS.md) อย่างครบถ้วน ควรดำเนินการเป็น 5 ระยะ:

1. **ระยะที่ 1: ตัดสินใจและอัปเดตเอกสารมาตรฐานก่อนแก้โค้ด**
   - เจ้าของโปรเจกต์เลือกระหว่าง **Option A (`IBM Plex Sans Thai Looped`)**, **Option B (`Anuphan` Variable)**, หรือ **Option C (คง `facility-0072` 0 kB บนมือถือ และ/หรือใช้เว็บฟอนต์เฉพาะ Admin + Print)**
   - บันทึก Amendment ใน [facility-0072](../adr/facility-0072-system-font-instead-of-ibm-plex.md) และ [facility-0087](../adr/facility-0087-new-look-readable-at-the-sign.md)
   - อัปเดต [MASTER.md](../../design-system/janitorial/MASTER.md), [pages/admin.md](../../design-system/janitorial/pages/admin.md) และ [pages/phone.md](../../design-system/janitorial/pages/phone.md) เป็นลำดับแรก
2. **ระยะที่ 2: อัปเดต Design Tokens และฟอนต์ใน `frontend/src/index.css`**
   - ติดตั้งแพ็กเกจ `@fontsource` (หากอนุมัติ) พร้อมตรวจสอบ Cache header ของเว็บเซิร์ฟเวอร์ และตรวจขนาด `vite build` ให้ main JS ยังอยู่ในงบ <= 200 kB gzip ([frontend-standards.md](../../docs/agents/frontend-standards.md))
   - เพิ่ม Token พื้นผิวและ Elevation ใหม่ใน `@theme`
3. **ระยะที่ 3: ยกระดับ Shared Components**
   - ปรับ `AppLayout.tsx` (Sidebar surface), `AdminNav.tsx` (Active rail), `Boxes.tsx` (`Table` hover, sticky header, scroll cue), `KpiCard.tsx`, `StatusChip.tsx` (เพิ่ม variant `solid` สำหรับการ์ดเร่งด่วนบนมือถือ), และ `PhoneScreen` / `BottomBar`
4. **ระยะที่ 4: ปรับหน้าที่มีผลกระทบต่อสายตาและงานหน้างานสูงสุด**
   - Admin: `OverviewPage` + `CoveragePanel` (เปลี่ยนวงแหวนเป็น Metric + Progress bar) + `AreaResults` (แยกรหัส `font-mono` ออกจากชื่อพื้นที่)
   - Supervisor: `MyBuildingPage` (`FilterTile` state) + `ScheduleContextBar` (`shadow-raised` / sticky behavior)
   - Cleaner: `NextJob` (solid urgent chip + 20 px title + defect callout) + `MyWorkPage` (`h-2` progress bar)
   - Print: `PrintSignsPage` (เพิ่ม `shadow-raised print:shadow-none` เฉพาะกรอบพรีวิว)
5. **ระยะที่ 5: ตรวจสอบคุณภาพครบทุกมิติ (Verification Checklist)**
   - รันตัวสแกน `unslop-ui`: `python3 .agents/skills/unslop-ui/scripts/devibe_scan.py frontend/src` และตรวจสอบความหมายของทุกสัญญาณที่รายงาน
   - ตรวจความต่างสี (WCAG AA: ข้อความ >= 4.5:1, ขอบปุ่ม/ไอคอน >= 3:1)
   - ตรวจหน้าจอจริงที่ความกว้าง **1280 px (Desktop)** และ **375 px (Mobile)** ทั้ง 3 บทบาท ไม่มี Horizontal Page Scroll
   - ตรวจด้วยตาบน **iPhone จริง 1 เครื่อง + Android ระดับกลางจริง 1 เครื่อง** (รวมสภาพแสงกลางแจ้ง) และทดสอบ **สั่งพิมพ์ป้าย D5 จริง 1 แผ่น A4** ทั้งขนาดเล็กและ A5
   - รัน Automated Tests และ `vite build` ให้ผ่านครบก่อนเปิด PR

---

## 5. แหล่งข้อมูลปฐมภูมิและเอกสารอ้างอิง (Primary Sources & References)

### แหล่งข้อมูลภายนอก (Official Award Sites, Design Systems & Font Specifications)
- **Apple Design Awards (2024–2025 Winners & Categories):** [https://developer.apple.com/design/awards/](https://developer.apple.com/design/awards/)
- **Apple Human Interface Guidelines — Typography:** [https://developer.apple.com/design/human-interface-guidelines/typography](https://developer.apple.com/design/human-interface-guidelines/typography)
- **UX Design Awards (IDZ Berlin — Categories & Jury Criteria):** [https://ux-design-awards.com/](https://ux-design-awards.com/)
- **iF Design Award (Evaluation Criteria):** [https://ifdesign.com/](https://ifdesign.com/)
- **Red Dot Award: Brands & Communication Design (Interface & UX):** [https://www.red-dot.org/](https://www.red-dot.org/)
- **The Webby Awards (Best User Experience & Best User Interface 2024–2025):** [https://www.webbyawards.com/](https://www.webbyawards.com/)
- **Awwwards (Evaluation System & Judging Criteria):** [https://www.awwwards.com/](https://www.awwwards.com/)
- **Linear Blog — A design reset (part I):** [https://linear.app/blog/a-design-reset-part-i](https://linear.app/blog/a-design-reset-part-i)
- **Linear Blog — How we redesigned the Linear UI (part II):** [https://linear.app/blog/how-we-redesigned-the-linear-ui-part-ii](https://linear.app/blog/how-we-redesigned-the-linear-ui-part-ii)
- **Linear Changelog — Welcome to the new Linear (2024):** [https://linear.app/changelog/2024/03/27/welcome-to-the-new-linear](https://linear.app/changelog/2024/03/27/welcome-to-the-new-linear)
- **Linear Blog — A calmer interface for a product in motion (2026):** [https://linear.app/blog/a-calmer-interface-for-a-product-in-motion](https://linear.app/blog/a-calmer-interface-for-a-product-in-motion)
- **Stripe Blog — Designing accessible color systems:** [https://stripe.com/blog/accessible-color-systems](https://stripe.com/blog/accessible-color-systems)
- **Shopify Polaris Design System:** [https://polaris.shopify.com/](https://polaris.shopify.com/)
- **GOV.UK Design System — Typography:** [https://design-system.service.gov.uk/styles/typography/](https://design-system.service.gov.uk/styles/typography/)
- **Vercel Geist Font & Design Guidelines:** [https://vercel.com/font](https://vercel.com/font)
- **Atlassian Design System — Typography & Foundations:** [https://atlassian.design/foundations/typography](https://atlassian.design/foundations/typography)
- **Inter Typeface Official Spec & Repository:** [https://rsms.me/inter/](https://rsms.me/inter/) และ [https://github.com/rsms/inter](https://github.com/rsms/inter)
- **IBM Plex Official Repository (IBM Plex Sans Thai & Looped):** [https://github.com/IBM/plex](https://github.com/IBM/plex)
- **Google Fonts — IBM Plex Sans Thai Looped:** [https://fonts.google.com/specimen/IBM+Plex+Sans+Thai+Looped](https://fonts.google.com/specimen/IBM+Plex+Sans+Thai+Looped)
- **Google Fonts — IBM Plex Sans Thai:** [https://fonts.google.com/specimen/IBM+Plex+Sans+Thai](https://fonts.google.com/specimen/IBM+Plex+Sans+Thai)
- **Cadson Demak — Anuphan Repository & Google Fonts Specimen:** [https://github.com/cadsondemak/Anuphan](https://github.com/cadsondemak/Anuphan) และ [https://fonts.google.com/specimen/Anuphan](https://fonts.google.com/specimen/Anuphan)
- **Google Noto Thai Repository & Specimens:** [https://github.com/notofonts/thai](https://github.com/notofonts/thai), [https://fonts.google.com/specimen/Noto+Sans+Thai+Looped](https://fonts.google.com/specimen/Noto+Sans+Thai+Looped), และ [https://fonts.google.com/specimen/Noto+Sans+Thai](https://fonts.google.com/specimen/Noto+Sans+Thai)
- **Google Fonts Knowledge (Thai Script & Readability):** [https://fonts.google.com/knowledge](https://fonts.google.com/knowledge)
- **Google Fonts — Sarabun, Prompt, Kanit, Plus Jakarta Sans:** [https://fonts.google.com/specimen/Sarabun](https://fonts.google.com/specimen/Sarabun), [https://fonts.google.com/specimen/Prompt](https://fonts.google.com/specimen/Prompt), [https://fonts.google.com/specimen/Kanit](https://fonts.google.com/specimen/Kanit), และ [https://fonts.google.com/specimen/Plus+Jakarta+Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans)
- **LINE Seed Official Site (LINE Seed Sans TH):** [https://seed.line.me/](https://seed.line.me/)
- **Fontsource (Self-hosted WOFF2 & Variable Subsetting):** [https://fontsource.org/](https://fontsource.org/)

### เอกสารและโค้ดอ้างอิงภายในโปรเจกต์
- [design-system/janitorial/MASTER.md](../../design-system/janitorial/MASTER.md)
- [design-system/janitorial/pages/admin.md](../../design-system/janitorial/pages/admin.md)
- [design-system/janitorial/pages/phone.md](../../design-system/janitorial/pages/phone.md)
- [docs/design/enterprise-light/DESIGN_SPEC.md](enterprise-light/DESIGN_SPEC.md)
- [docs/adr/facility-0055-data-retention-and-pdpa-before-production.md](../adr/facility-0055-data-retention-and-pdpa-before-production.md)
- [docs/adr/facility-0072-system-font-instead-of-ibm-plex.md](../adr/facility-0072-system-font-instead-of-ibm-plex.md)
- [docs/adr/facility-0087-new-look-readable-at-the-sign.md](../adr/facility-0087-new-look-readable-at-the-sign.md)
- [docs/agents/frontend-standards.md](../agents/frontend-standards.md)
- [.agents/skills/unslop-ui/SKILL.md](../../.agents/skills/unslop-ui/SKILL.md) และ [.agents/skills/unslop-ui/references/tells.md](../../.agents/skills/unslop-ui/references/tells.md)
- [frontend/src/index.css](../../frontend/src/index.css)
- [frontend/src/shared/components/AppLayout.tsx](../../frontend/src/shared/components/AppLayout.tsx)
- [frontend/src/shared/components/AdminNav.tsx](../../frontend/src/shared/components/AdminNav.tsx)
- [frontend/src/shared/components/Boxes.tsx](../../frontend/src/shared/components/Boxes.tsx)
- [frontend/src/shared/components/KpiCard/KpiCard.tsx](../../frontend/src/shared/components/KpiCard/KpiCard.tsx)
- [frontend/src/shared/components/StatusChip.tsx](../../frontend/src/shared/components/StatusChip.tsx)
- [frontend/src/pages/overview/OverviewPage/OverviewPage.tsx](../../frontend/src/pages/overview/OverviewPage/OverviewPage.tsx)
- [frontend/src/pages/overview/CoveragePanel/CoveragePanel.tsx](../../frontend/src/pages/overview/CoveragePanel/CoveragePanel.tsx)
- [frontend/src/pages/overview/AreaResults/AreaResults.tsx](../../frontend/src/pages/overview/AreaResults/AreaResults.tsx)
- [frontend/src/pages/check-in/CheckInPage/CheckInPage.tsx](../../frontend/src/pages/check-in/CheckInPage/CheckInPage.tsx)
- [frontend/src/pages/my-work/MyWorkPage.tsx](../../frontend/src/pages/my-work/MyWorkPage.tsx)
- [frontend/src/pages/my-work/NextJob.tsx](../../frontend/src/pages/my-work/NextJob.tsx)
- [frontend/src/pages/my-building/MyBuildingPage.tsx](../../frontend/src/pages/my-building/MyBuildingPage.tsx)
- [frontend/src/pages/schedules/SchedulePage/ScheduleContextBar.tsx](../../frontend/src/pages/schedules/SchedulePage/ScheduleContextBar.tsx)
- [frontend/src/pages/print-signs/PrintSignsPage.tsx](../../frontend/src/pages/print-signs/PrintSignsPage.tsx)
