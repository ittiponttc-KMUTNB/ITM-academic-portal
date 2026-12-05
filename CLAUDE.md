# CLAUDE.md — KMUTNB Academic Portal (ITM-academic-portal)

เว็บสื่อการสอนและผลงานวิจัยของ รศ.ดร.อิทธิพล มีผล (ภาควิชาครุศาสตร์โยธา มจพ.)
เว็บสถิต (HTML/CSS/JS ล้วน ไม่มี build step) โฮสต์บน GitHub Pages จาก branch `main` โฟลเดอร์ root

- เว็บจริง: https://ittiponttc-kmutnb.github.io/ITM-academic-portal/
- Repo: https://github.com/ittiponttc-KMUTNB/ITM-academic-portal
- ผู้ใช้สื่อสารภาษาไทย ตอบเป็นภาษาไทย

## โครงสร้าง
- `data.js` — **ข้อมูลทั้งหมด** (PROFILE_DATA, COURSES_DATA, MATERIALS_DATA, RESEARCH_DATA) แก้เนื้อหาที่ไฟล์นี้เป็นหลัก
- `index.html` — หน้าแรก (hero, Virtual Labs เด่น, การ์ด 6 วิชา, ผลงานวิจัย)
- `course.html?id=<courseId>` — หน้ารายวิชา (แบบทดสอบ, สื่อการสอน, รายวิชาอื่น)
- `assets/site.css`, `assets/site.js` — สไตล์และฟังก์ชันที่ใช้ร่วมกัน (`esc`, `isReady`, `linkAttrs`, `courseSvg`, `courseQuizApp` ฯลฯ)
- `labs/*.html` — Virtual Lab แบบไฟล์เดียว (ใหญ่ ~120–155 KB) ไม่แก้ถ้าไม่ได้ขอ
  (lab เดิมแทรกเพียง 2 บรรทัดสำหรับ Lab Shell: `<link>` ก่อน `</head>` และ `<script>` ก่อน `</body>`)
- `labs/shared/lab-shell.css|js` — ส่วนกลางของ lab: แถบ "กลับหน้ารายวิชา / หน้าหลัก" (ใส่อัตโนมัติ) +
  ฟังก์ชันโหมดฝึกหัด `LabShell.rand/round/checkAnswer/checkAll/clearAnswers` ; ตั้ง `data-course` เป็น id รายวิชา
  (ห้ามเปลี่ยนชื่อโฟลเดอร์ให้ขึ้นต้นด้วย `_` เพราะ GitHub Pages จะไม่เผยแพร่)
- `labs/lab-template.html` — แม่แบบ lab ใหม่ (คัดลอกแล้วแก้จุด ✏️) โครง: วัตถุประสงค์ → อุปกรณ์จำลอง → ตารางบันทึก (โหมดฝึกหัด/เฉลย) → กราฟ → สรุป
- `docs/LAB-WORKFLOW.md` — **อ่านก่อนสร้าง lab ใหม่ทุกครั้ง**: ธีม/สีประจำวิชา, หลักออกแบบแบบเกม (ต้นแบบ CON 01), workflow 6 ขั้น, prompt template, checklist ก่อนขึ้นเว็บ
- คะแนนใน Virtual Lab ใช้ฝึกเท่านั้น **ไม่บันทึก/ไม่ส่งออก** (วัดผลจริงด้วย Pre/Post-test) — อาจารย์ตัดสินใจแล้ว
- `images/labs/*.jpg` — ภาพตัวอย่างการ์ด Virtual Lab (800×500) อ้างด้วยฟิลด์ `image`
- **ห้ามใช้ `cdn.tailwindcss.com` ใน lab** (CDN ช้า/ถูกบล็อก → หน้าพัง โลโก้ขยายเต็มจอ) — LAB 05, 07, 08 เปลี่ยนเป็น CSS คอมไพล์ฝังใน
  `<style id="tailwind-compiled">` แล้ว (Tailwind v3.4.17, ธ.ค. 2569) ; เพิ่มคลาสใหม่ต้องคอมไพล์ใหม่:
  `npx tailwindcss@3.4.17 -c tw.config.js -i in.css -o out.css --minify` (config = `content` ไฟล์นั้น + `theme.extend` เดิมของไฟล์
  — ดูใน commit 62fba43, eb55a5e) แล้วแทนเนื้อหาใน `<style>` ; ค้าง: Font Awesome จาก `cdnjs` ใน LAB 02/04/05 (ถ้า CDN ล่มไอคอนหาย หน้าไม่พัง — ยังไม่ตัดสินใจแก้)

## กฎสำคัญ (ห้ามลืม)
1. **Cache busting:** แก้ `data.js`, `assets/site.js` หรือ `assets/site.css` แล้วต้องเพิ่มเลข `?v=N` ทุกจุดใน
   `index.html` และ `course.html` (มี 3 จุดต่อไฟล์) — ไม่งั้นเบราว์เซอร์ใช้ไฟล์เก่า และอาจทำให้หน้าพังเมื่อฟังก์ชันใหม่ยังไม่โหลด
   แก้ `labs/shared/*` แล้วต้องเพิ่ม `?v=N` ในไฟล์ lab ทุกตัวที่ใช้ (รวม `lab-template.html`)
2. **ห้ามใส่ความลับในเว็บ:** repo เป็นสาธารณะ ห้ามใส่ Lab PIN, รหัสผู้สอน, API key ใน `data.js` หรือไฟล์ใด ๆ
3. **ลิงก์ที่ยังไม่พร้อมใช้ `url: "#"`** → ระบบแสดงป้าย "เร็ว ๆ นี้" อัตโนมัติ (ไม่ต้องลบรายการ)
4. **แสดงข้อมูลผ่าน `esc()` เสมอ** เวลาเพิ่ม template ใหม่
5. **ไอคอน Lucide ล็อกเวอร์ชัน** `lucide@1.86.0` — ใช้ชื่อไอคอนที่มีในเวอร์ชันนี้ (เช่น `circle-play` ไม่ใช่ `play-circle`)

## รายวิชาและเลข LAB
- Soil Mechanics LAB: **เลข LAB ยึดตามแอปแบบทดสอบ 13 LAB** —
  01 Soil Investigation, 02 Water Content & Atterberg, 03 Specific Gravity, 04 Sieve, 05 Hydrometer,
  06 Compaction, 07 CBR, 08 Sand Cone, 09 Permeability, 10 UC, 11 Direct Shear, 12 Triaxial, 13 Consolidation
- เว็บมีแล้ว: LAB 01–08 พร้อมใช้ (มีภาพการ์ดครบใน `images/labs/`), LAB 09–13 รอเนื้อหา (`url: "#"`)
- ภาพการ์ด lab = **ส่วนเครื่องมือจำลองขณะกำลังทดลอง** (ไม่ใช่หัวหน้าเว็บ) — ตั้ง viewport 1280×800,
  เล่น lab ให้ภาพมีดิน/อุปกรณ์ทำงาน (เลือกคำตอบที่ถูก ไม่ให้มีกล่องแจ้งเตือนสีแดง), ซ่อนแถบหัว sticky ชั่วคราว,
  เลื่อนให้กล่องอุปกรณ์อยู่บนสุด แล้วถ่าย (ได้ไฟล์ 800×500) บันทึกเป็น `images/labs/<ชื่อ>.jpg`
- เปลี่ยนภาพเดิม → เพิ่มเลข `?v=N` ท้าย path ในฟิลด์ `image` (เช่น `cbr.jpg?v=2`) กันเบราว์เซอร์ใช้ภาพเก่า
- Material Testing: **รหัสแยกตามวัสดุ** `CON xx` (คอนกรีต เรียงตามลำดับงาน: CON 00 = ทดสอบมวลรวม [พร้อมใช้], CON 01 = Mix Design ACI 211.1, CON 02 = Slump [พร้อมใช้], CON 09 = C39 [พร้อมใช้] ; 03–08 เว้นไว้ให้ lab คอนกรีตสด/หล่อบ่มที่มีแผนเพิ่ม — อาจารย์ยืนยัน), `STEEL xx`, `TIMBER xx`,
  `ALT 01` (วัสดุทางเลือก — option อนาคต) ; spec คอนกรีตที่ `docs/specs/concrete-lab01-mix-design-spec.md` (อาจารย์ตอบคำถามครบแล้ว)
  **CON 01 พร้อมใช้** (`labs/concrete-01-mix-design.html` ; สลับเลขจาก CON 00 เมื่อ 5 ธ.ค. 2569 — ไฟล์ชื่อเดิมเป็นหน้า redirect ห้ามลบ, ไฟล์เดียว ไม่ใช้ CDN ยกเว้น Google Fonts) — ตาราง/สูตร ACI อยู่ส่วนบนของ `<script>`
  ; **รูปแบบเกม 5 ฉาก** (อาจารย์ขอ ธ.ค. 2569: เดิมดูเป็นโปรแกรมคำนวณ ตัวหนังสือเยอะ) รับงาน → เลือกหิน → ตั้งสูตร → ชั่งและเติม → ทดสอบผล
  ให้เด็กเลือกผิดได้แล้วเห็นผลในฉาก 5 (ดาว 3 ดวง: รับแรง / เทได้ / ประหยัด) ; คำอธิบายสั้น ตารางซ่อนหลังปุ่ม "คู่มือ ACI"
  ; ราคาวัสดุ (บาท/kg แก้ได้ เก็บใน localStorage) แสดงต้นทุนบาท/คิว — อาจารย์ขอให้แสดง kg และราคา ; Data Sheet 14 ช่องอยู่แท็บ "ฝึกคำนวณ"
  ; lab ใหม่ที่เป็นงานคำนวณ ควรออกแบบแนวเดียวกัน (ลงมือ + เห็นผลลัพธ์ ไม่ใช่ใบงาน)
  ; test case = ตัวอย่างข้อ 5 ใน spec (กลุ่ม "ตัวอย่าง") ; โจทย์กลุ่ม 1–50 ใช้ seeded random (f'c สุ่มเฉพาะ 18–30 เพื่อให้ f'cr ≤ 40 อยู่ในตาราง)
  ; ส่งต่อ lab ถัดไปผ่าน `localStorage["concrete_mix_profile"]` 
  ; **CON 02 Slump พร้อมใช้** (`labs/concrete-02-slump.html`, spec `docs/specs/concrete-lab02-slump-spec.md`) อ่าน `concrete_mix_profile` จาก CON 01 (ไม่มี → ส่วนผสมถูกต้องของกลุ่ม) แล้วเขียน `slump`, `slumpType`, `slumpStatus`, `slumpDecision` กลับ
  ; Slump จำลองจากตาราง ACI 6.3.3 กลับด้าน ; ~1/3 ของกลุ่มได้นอกเป้า: สูง = ทรายเปียก (น้ำอิสระเกิน w/c ขึ้น) / ต่ำ = Slump loss ขนส่งนาน (น้ำเท่าเดิม) ; คำตอบที่ถูก: ผ่าน → ใช้ได้, ต่ำ → เพสต์ w/c เดิมหรือสารลดน้ำ, สูง → ไม่ใช้ ปรับสูตร ; เติมน้ำเปล่า = ผิดเสมอ (อาจารย์ตัดสิน)
  ; นาฬิกา 2½ นาทีนับตามการกระทำ (เทจริง ×5, กระทุ้ง 1.2 s/ครั้ง, ปาดหน้า 8 s) ไม่ใช่เวลาจริง ×5 — ไม่งั้นแค่คลิก 75 ครั้งก็เกินเวลา
  ; **หลักเชื่อม lab (แบบ ข.):** ทุก lab เล่นเดี่ยวได้ ใช้ `genProblem(g)` seed เดียวกันให้ตัวเลขกลุ่มเดียวกันต่อกันทุก lab ; ดึงค่าจาก localStorage เป็นทางเลือกเสริมเท่านั้น
  ; **CON 09 กำลังอัด พร้อมใช้** (`labs/concrete-09-compressive.html`, spec `docs/specs/concrete-lab09-compressive-spec.md`, core `compOf(g)` ใน compcore.js) — ทรงกระบอก 150×300 อายุ 28 วัน, แผ่นยาง C1231 อย่างเดียว (ปลายเอียง > 0.5° ต้องเจียร), ตั้งอัตรา kN/s แล้วกดค้าง ×10, ตัดสิน ACI 318 (เฉลี่ย 3 ผล ≥ f'c และไม่มีผล < f'c − 3.5) ; ~1/5 กลุ่มไม่ผ่าน: เติมน้ำ → "คอนกรีตไม่ได้คุณภาพ" / บ่มไม่ดี → "สงสัยตัวอย่าง เจาะแกนก่อน" ; การ์ดลูกบาศก์ ksc ท้ายฉาก 5 ใช้อัตราส่วน 0.80 (รับ 0.80–0.83, 1 MPa = 10.2 ksc) — อาจารย์ตัดสิน
  ; **CON 00 มวลรวม พร้อมใช้** (`labs/concrete-00-aggregate.html`, spec `docs/specs/concrete-lab00-aggregate-spec.md`) — C136 (เลือกตะแกรงเอง 12 ใบ+ถาด ต้องถูกก่อนเขย่า) / C29 / C127 / C128 (มินิเกมกรวย SSD) / C566 ; ข้อมูลดิบคำนวณย้อนจาก `genProblem(g)` ให้ได้ค่าเท่าโจทย์ CON 01 กลุ่มเดียวกัน (aggcore.js: `aggOf`, `resultsOf`, `c33Of`)
  ; ~1/5 ของกลุ่มทรายไม่ผ่าน C33 (ฝุ่นเกิน 10% หรือค้างระหว่างตะแกรงติดกัน > 45%) แต่ FM ยังตรงเป้า ; หินไม่จำลองการร่อน แต่มีการ์ดอ่านผลร่อนหิน (หา NMSA + C33 ตามเบอร์ขนาด 57/67/7, `caGradeOf`) ท้ายฉาก 2 ; ρw = 1000 kg/m³ (วงเล็บ 997.5) ยอมรับทั้งสองค่า ; กระทุ้งไม่ครบ → มวลหินลด → DRUW ต่ำกว่าโจทย์
  ; บันทึก `aggregate_profile` (ค่าที่นักศึกษาคำนวณเอง) → CON 01 เมนู "แก้โจทย์เอง" มีปุ่ม "ใช้ค่าที่ฉันวัดจาก CON 00" (โชว์เฉพาะเมื่อมีข้อมูล ไม่เปลี่ยนค่าเริ่มต้น)
  ; ไฟล์สร้างจาก template + core (mixcore.js + slumpcore.js / aggcore.js) ด้วยสคริปต์ build ใน scratchpad — แก้ไฟล์ HTML ตรงๆ ได้เลยถ้าไม่มี scratchpad
- Pavement Design: TOOL 01–05 ลิงก์ไป GitHub Pages ของ repo แยก (ESALs-Pave.HTML, Flexible_pavement.html,
  Rigid-pavement-HTML, K-optimum-rigid-pave, Asphalt-Mix-design)

## ฟิลด์ด้านการสอนใน data.js (ไม่บังคับ — ไม่ใส่ = ไม่แสดง)
- รายวิชา: `objectives` (CLO, แสดงใต้คำอธิบาย), `learningPath: [{title, detail}]` (แถบขั้นตอน; เมื่อมีจะซ่อนป้าย 3 ขั้นในการ์ดแบบทดสอบ)
- สื่อ: `objectives` (พับเก็บได้บนการ์ด, ค้นหาได้), `order` (เรียงหลัง "พร้อมใช้ก่อน")
- Padlet (`type: "Padlet"`) แสดงในหัวข้อแยก **"ห้องเรียนออนไลน์ (Padlet)"** (ไม่อยู่ในหมวด Virtual Lab):
  `role: "media"` = คลังสื่อ (สีประจำวิชา ปุ่ม "เข้าดูคลังสื่อ") | `role: "assignment"` = ส่งงาน (สีส้ม ปุ่ม "ไปส่งงาน")
  ; `badge` ป้ายเล็ก (ว่าง = ไม่แสดง — **อย่าใส่เลขรุ่น** เช่น "รุ่น 69" เพราะนักศึกษารุ่นอื่นจะคิดว่าส่งไม่ได้ อาจารย์สั่งเอาออกแล้ว) ; `note` คำแนะนำการส่งงาน (ว่าง = ซ่อน) — อาจารย์ยังไม่ได้กำหนดข้อความ note
- Padlet แสดง 3 จุด (ข้อมูลจาก `data.js` ที่เดียว ผ่าน `coursePadlets()` ใน site.js):
  หน้าแรกหัวข้อ `#classroom` + เมนู "ห้องเรียนออนไลน์" ; ปุ่มลัดใน hero หน้ารายวิชา ; ป้าย "ห้องเรียนออนไลน์" บนการ์ดวิชา
- **Padlet ที่ `url: "#"` ถูกซ่อนทุกที่** (ไม่ขึ้น "เร็ว ๆ นี้" ต่างจากสื่ออื่น — ดู `isVisibleMaterial()`) ;
  ลิงก์ Padlet ของวิชาอื่นอยู่ท้าย `MATERIALS_DATA` (หัวข้อ "ห้องเรียนออนไลน์ (Padlet) ของวิชาอื่น ๆ") — ครบทุกวิชาแล้ว (คลังสื่อ + ส่งงาน 6 วิชา)
- ข้อความ objectives/learningPath ที่ใส่ไว้ตอนนี้เป็น **ร่าง** รออาจารย์ตรวจ

## แบบทดสอบ (Google Apps Script)
- แอป Pre/Post-test 13 LAB ผูกกับ Google Sheet ของอาจารย์ ใส่ใน `COURSES_DATA[soil-mechanics-lab].quizApp.url`
- ใช้ลิงก์ **`/exec` เท่านั้น** (`/dev` เปิดได้เฉพาะเจ้าของ)
- เมื่ออาจารย์แก้โค้ดแอป ต้อง deploy ด้วย **Manage deployments → Edit → New version** (ห้าม New deployment เพราะลิงก์ `/exec` จะเปลี่ยน)
- ช่อง `preTest` / `postTest` ต่อวิชา = การ์ดแยก (ว่าง = ซ่อน) ; `quizApp` = การ์ดใหญ่ใบเดียว (ว่าง = ซ่อน)
- ค้างอยู่: ในแอปยังมีคำว่า "ชุดทดลอง LAB 02" ให้อาจารย์ลบเองใน Apps Script (clasp ในเครื่องยังไม่ได้ล็อกอิน)

## อัปเดตผลงานวิจัยจาก Google Scholar
- โปรไฟล์: https://scholar.google.com/citations?user=CwRzmmUAAAAJ
- ดึงด้วย built-in browser (`&pagesize=100&sortby=pubdate`) แล้วเปิดหน้ารายละเอียดแต่ละเรื่องเพื่อเอาผู้แต่งครบและลิงก์วารสาร
- ตัดรายการซ้ำ (รายการไม่มีปี, preprint ของงานที่ตีพิมพ์แล้ว) ; ลบช่องว่างที่ Scholar ใส่ในชื่อเรื่องภาษาไทย
- `doiUrl` = หน้าบทความ, `pdfUrl` = เฉพาะ PDF ที่เปิดอ่านฟรี, `citations` = จำนวนอ้างอิง
- อัปเดต `PROFILE_DATA.scholarStats` (citations, hIndex, i10Index, updated) ด้วย
- รายการเดิมที่ไม่อยู่ใน Scholar เก็บเป็นคอมเมนต์ท้าย `data.js` — ห้ามลบทิ้ง
- หน้าแรกแสดง 3 เรื่องล่าสุด (`RESEARCH_PREVIEW` ใน `index.html`) กด "ดูทั้งหมด" เพื่อกาง

## ขั้นตอนทำงาน
1. แก้ไฟล์ → ทดสอบในเครื่อง: `python -m http.server 8765` แล้วเปิด http://localhost:8765 (ตรวจทั้งจอคอมและมือถือ 375px, ดู console error)
2. commit (ผู้เขียน: Ittipon Meepon)
3. **ถามอาจารย์ก่อน push** ทุกครั้ง แล้ว `git push origin main`
4. รอ GitHub Pages ~1 นาที แล้วเปิดเว็บจริงตรวจซ้ำ
