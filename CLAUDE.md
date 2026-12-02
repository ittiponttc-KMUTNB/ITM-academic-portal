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
- `images/labs/*.jpg` — ภาพตัวอย่างการ์ด Virtual Lab (800×500) อ้างด้วยฟิลด์ `image`

## กฎสำคัญ (ห้ามลืม)
1. **Cache busting:** แก้ `data.js`, `assets/site.js` หรือ `assets/site.css` แล้วต้องเพิ่มเลข `?v=N` ทุกจุดใน
   `index.html` และ `course.html` (มี 3 จุดต่อไฟล์) — ไม่งั้นเบราว์เซอร์ใช้ไฟล์เก่า และอาจทำให้หน้าพังเมื่อฟังก์ชันใหม่ยังไม่โหลด
2. **ห้ามใส่ความลับในเว็บ:** repo เป็นสาธารณะ ห้ามใส่ Lab PIN, รหัสผู้สอน, API key ใน `data.js` หรือไฟล์ใด ๆ
3. **ลิงก์ที่ยังไม่พร้อมใช้ `url: "#"`** → ระบบแสดงป้าย "เร็ว ๆ นี้" อัตโนมัติ (ไม่ต้องลบรายการ)
4. **แสดงข้อมูลผ่าน `esc()` เสมอ** เวลาเพิ่ม template ใหม่
5. **ไอคอน Lucide ล็อกเวอร์ชัน** `lucide@1.86.0` — ใช้ชื่อไอคอนที่มีในเวอร์ชันนี้ (เช่น `circle-play` ไม่ใช่ `play-circle`)

## รายวิชาและเลข LAB
- Soil Mechanics LAB: **เลข LAB ยึดตามแอปแบบทดสอบ 13 LAB** —
  01 Soil Investigation, 02 Water Content & Atterberg, 03 Specific Gravity, 04 Sieve, 05 Hydrometer,
  06 Compaction, 07 CBR, 08 Sand Cone, 09 Permeability, 10 UC, 11 Direct Shear, 12 Triaxial, 13 Consolidation
- เว็บมีแล้ว: LAB 02 / 04 / 06 (พร้อมใช้), LAB 01 / 08 (รอเนื้อหา `url: "#"`)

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
