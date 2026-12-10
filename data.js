// ============================================================================
// ไฟล์ฐานข้อมูลกลางสำหรับเว็บไซต์วิชาการ (KMUTNB Academic Portal)
// อาจารย์สามารถแก้ไข เพิ่ม ลบ รายวิชา สื่อการสอน และงานวิจัยได้ในไฟล์นี้โดยตรง
// ============================================================================

const PROFILE_DATA = {
  academicTitleTh: "รองศาสตราจารย์ ดร. อิทธิพล มีผล",
  academicTitleEn: "Assoc. Prof. Dr. Ittipon Meepon",
  departmentTh: "ภาควิชาครุศาสตร์โยธา คณะครุศาสตร์อุตสาหกรรม",
  universityTh: "มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าพระนครเหนือ (KMUTNB)",
  affiliationShort: "ภาควิชาครุศาสตร์โยธา • คณะครุศาสตร์อุตสาหกรรม มจพ.", // ข้อความสั้นที่แสดงบนแบนเนอร์
  expertise: "Geotechnical Engineering • Pavement Design • Civil Engineering Materials • Educational Coding",
  bio: "ศูนย์รวมสื่อการสอน ห้องปฏิบัติการเสมือนจริง (Virtual Labs) เครื่องมือคำนวณทางวิศวกรรม และผลงานวิจัยด้านวิศวกรรมปฐพี วิศวกรรมทาง และวัสดุวิศวกรรม",
  profileImage: "images/profile.jpg", // นำรูปโปรไฟล์มาวางในโฟลเดอร์ images/ ชื่อ profile.jpg
  // โลโก้หน่วยงาน (ระบบตรวจจับอัตโนมัติ: อัปโหลด 1, 2 หรือ 3 รูป ระบบจะแสดงเฉพาะรูปที่มีอยู่จริง หากยังไม่อัปโหลดจะซ่อนกล่องให้อัตโนมัติ)
  logos: [
    { name: "มจพ. (KMUTNB)", src: "images/logo-kmutnb.png" },
    { name: "คณะครุศาสตร์อุตสาหกรรม", src: "images/logo-fte.png" },
    { name: "ภาควิชาครุศาสตร์โยธา", src: "images/logo-dept.png" }
  ],
  // สถิติจาก Google Scholar (อัปเดตเองเมื่อมีการเปลี่ยนแปลง)
  scholarStats: { citations: 54, hIndex: 5, i10Index: 3, updated: "2 ธ.ค. 2569" },
  links: [
    { label: "Google Scholar", url: "https://scholar.google.com/citations?user=CwRzmmUAAAAJ&hl=th", icon: "graduation-cap" },
    { label: "ResearchGate", url: "#", icon: "book-open" },
    { label: "reg_kmutnb", url: "https://reg3.kmutnb.ac.th/registrar/home", icon: "school" },
    { label: "ติดต่อ / Email", url: "mailto:ittipon.m@fte.kmutnb.ac.th", icon: "mail" }
  ]
};

// ============================================================================
// ข้อมูลรายวิชาทั้ง 6 วิชา (ปรับชื่อ คำอธิบาย และโทนสีประจำวิชาได้ที่นี่)
// iconKey ใช้ไอคอนเวกเตอร์เฉพาะทางวิศวกรรมโยธา:
// "soil-strata" | "sieve-lab" | "foundation-pile" | "pavement-layers" | "ground-improvement" | "utm-testing"
//
// แบบทดสอบก่อนเรียน / หลังเรียน (ไม่บังคับ):
//   preTest:  ลิงก์แบบทดสอบก่อนเรียน  เช่น แอป GAS (ลิงก์ที่ลงท้าย /exec), Google Forms, Kahoot
//   postTest: ลิงก์แบบทดสอบหลังเรียน
//   ถ้าเว้นว่าง "" ระบบจะซ่อนการ์ดนั้นให้อัตโนมัติ (ถ้าว่างทั้งคู่จะซ่อนทั้งส่วน)
//
// แอปแบบทดสอบรวม (ไม่บังคับ) — ใช้เมื่อแอปเดียวมีทั้ง Pre-test และ Post-test:
//   quizApp: { url: "ลิงก์ /exec", title: "...", hint: "..." }
//   แสดงเป็นการ์ดใหญ่ใบเดียวด้านบนสุดของหน้ารายวิชา (url ว่าง = ซ่อน)
//   ⚠️ ห้ามใส่ Lab PIN หรือรหัสผู้สอนในไฟล์นี้ เพราะเว็บเป็นสาธารณะ
//
// ข้อมูลด้านการสอน (ไม่บังคับ — ไม่ใส่ = ไม่แสดง):
//   objectives:   ["...", "..."]  ผลลัพธ์การเรียนรู้ของรายวิชา (CLO) แสดงใต้คำอธิบายรายวิชา
//   learningPath: [{ title: "...", detail: "..." }, ...]  ขั้นตอนการเรียนที่แนะนำ แสดงเป็นแถบขั้นตอนบนหน้ารายวิชา
// ============================================================================
const COURSES_DATA = [
  {
    id: "soil-mechanics",
    number: "1",
    titleEn: "Soil Mechanics",
    titleTh: "ปฐพีกลศาสตร์",
    color: "#8D5B4C",      // โทนน้ำตาลดินอบอุ่น
    lightBg: "#F7F1EF",
    iconKey: "soil-strata",
    preTest: "",           // ลิงก์แบบทดสอบก่อนเรียน (ว่าง = ซ่อน)
    postTest: "",          // ลิงก์แบบทดสอบหลังเรียน (ว่าง = ซ่อน)
    description: "สมบัติทางกายภาพและวิศวกรรมของดิน การจำแนกประเภทดิน การไหลซึมของน้ำ ความเค้นประสิทธิผล การอัดตัวคายน้ำ และกำลังรับแรงเฉือนของดิน"
  },
  {
    id: "soil-mechanics-lab",
    number: "2",
    titleEn: "Soil Mechanics LAB",
    titleTh: "ปฏิบัติการปฐพีกลศาสตร์",
    color: "#C2410C",      // โทนส้มหมากสุก
    lightBg: "#FFF3ED",
    iconKey: "sieve-lab",
    preTest: "",           // ลิงก์แบบทดสอบก่อนเรียน (ว่าง = ซ่อน)
    postTest: "",          // ลิงก์แบบทดสอบหลังเรียน (ว่าง = ซ่อน)
    quizApp: {
      url: "https://script.google.com/macros/s/AKfycbwymrlenx6A6mb7uB1pswW--78UgXN2h9loVaZ63kgFPACvROhK8xN8zVzajfCXsSwG/exec", // ลิงก์ Web app (/exec เท่านั้น ห้ามใช้ /dev)
      title: "แบบทดสอบ Pre-test & Post-test (13 LAB)",
      hint: "กรอกรหัสนักศึกษา เลือก LAB แล้วปลดล็อกด้วย Lab PIN จากอาจารย์ • ชุดละ 15 ข้อสุ่ม พร้อมสรุปคะแนน Learning Gain"
    },
    // ขั้นตอนการเรียนแต่ละ LAB (ร่าง — อาจารย์ปรับข้อความได้)
    learningPath: [
      { title: "Pre-test", detail: "ทำแบบทดสอบก่อนเรียนของ LAB นั้นในแอปแบบทดสอบ" },
      { title: "อ่านคู่มือ", detail: "ศึกษาขั้นตอนและสมการจากคู่มือปฏิบัติการ" },
      { title: "ฝึก Virtual Lab", detail: "ทดลองเสมือนจริง เปลี่ยนค่าและลองซ้ำได้ไม่จำกัด" },
      { title: "ทดสอบจริง", detail: "ปฏิบัติการในห้องปฏิบัติการและบันทึกผล" },
      { title: "Post-test", detail: "ทำแบบทดสอบหลังเรียนเพื่อวัดผลสัมฤทธิ์" }
    ],
    description: "การทดสอบสมบัติของดินในห้องปฏิบัติการและภาคสนามตามมาตรฐาน ASTM และห้องปฏิบัติการเสมือนจริง (Interactive Virtual Labs)"
  },
  {
    id: "foundation",
    number: "3",
    titleEn: "Foundation Engineering",
    titleTh: "วิศวกรรมฐานราก",
    color: "#1E40AF",      // โทนน้ำเงินกรมท่า
    lightBg: "#EFF4FF",
    iconKey: "foundation-pile",
    preTest: "",           // ลิงก์แบบทดสอบก่อนเรียน (ว่าง = ซ่อน)
    postTest: "",          // ลิงก์แบบทดสอบหลังเรียน (ว่าง = ซ่อน)
    description: "การสำรวจชั้นดิน กำลังรับน้ำหนักบรรทุกของฐานรากตื้นและเสาเข็ม การทรุดตัว โครงสร้างกันดิน และเสถียรภาพของลาดดิน"
  },
  {
    id: "pavement-design",
    number: "4",
    titleEn: "Pavement Design",
    titleTh: "การออกแบบผิวทาง",
    color: "#334155",      // โทนเทาแอสฟัลต์
    lightBg: "#F1F5F9",
    iconKey: "pavement-layers",
    preTest: "",           // ลิงก์แบบทดสอบก่อนเรียน (ว่าง = ซ่อน)
    postTest: "",          // ลิงก์แบบทดสอบหลังเรียน (ว่าง = ซ่อน)
    description: "การวิเคราะห์ปริมาณจราจรและค่า ESAL การออกแบบโครงสร้างชั้นทางยืดหยุ่นและแข็งเกร็งตามมาตรฐาน AASHTO 1993 และกรมทางหลวง"
  },
  {
    id: "ground-improvement",
    number: "5",
    titleEn: "Ground Improvement",
    titleTh: "เทคนิคการปรับปรุงคุณภาพดิน",
    color: "#15803D",      // โทนเขียวคณะ
    lightBg: "#ECFDF3",
    iconKey: "ground-improvement",
    preTest: "",           // ลิงก์แบบทดสอบก่อนเรียน (ว่าง = ซ่อน)
    postTest: "",          // ลิงก์แบบทดสอบหลังเรียน (ว่าง = ซ่อน)
    description: "การบดอัดดินระดับลึก การระบายน้ำแนวดิ่ง (PVD) การปรับปรุงคุณภาพดินด้วยปูนซีเมนต์ ปูนขาว และวัสดุเหลือใช้ทางอุตสาหกรรม"
  },
  {
    id: "material-testing",
    number: "6",
    titleEn: "Material Testing",
    titleTh: "ปฏิบัติการทดสอบวัสดุวิศวกรรม",
    color: "#0F766E",      // โทนเขียวอมฟ้าเทอร์ควอยซ์เข้ม
    lightBg: "#F0FDFA",
    iconKey: "utm-testing",
    preTest: "",           // ลิงก์แบบทดสอบก่อนเรียน (ว่าง = ซ่อน)
    postTest: "",          // ลิงก์แบบทดสอบหลังเรียน (ว่าง = ซ่อน)
    description: "การทดสอบสมบัติทางกลและทางกายภาพของวัสดุก่อสร้าง มวลรวม คอนกรีต เหล็กเสริม และวัสดุทดแทนที่เป็นมิตรต่อสิ่งแวดล้อม"
  }
];

// ============================================================================
// รายการสื่อการสอนแยกตามรายวิชา
// ประเภทสื่อ (type) ที่รองรับ: "Virtual Lab" | "Lecture Notes" | "Video" | "Tool" | "Padlet"
// image (ไม่บังคับ): ภาพตัวอย่างบนการ์ด เช่น "images/labs/ชื่อไฟล์.jpg" (แนะนำขนาด 800x500)
// หลักการใส่ลิงก์ (url):
//   - ไฟล์โปรแกรมจำลอง (.html): วางในโฟลเดอร์ labs/ บน GitHub แล้วใส่ "labs/ชื่อไฟล์.html"
//   - ไฟล์เอกสาร (.pdf): วางใน Google Drive (เปิดแชร์สาธารณะ) แล้วใส่ลิงก์ Drive
//   - แอป Google Apps Script: ใส่ลิงก์ Web App URL ที่ลงท้ายด้วย /exec
//   - กระดาน Padlet: ใส่ลิงก์บอร์ด Padlet แล้วกำหนด type: "Padlet" → แสดงในหัวข้อ "ห้องเรียนออนไลน์"
//       role: "media" (คลังสื่อ) หรือ "assignment" (ส่งงาน) ; badge: ป้ายเล็ก ; note: คำแนะนำการส่งงาน
//
// ข้อมูลด้านการสอน (ไม่บังคับ — ไม่ใส่ = แสดงเหมือนเดิม):
//   objectives: ["...", "..."]  วัตถุประสงค์การเรียนรู้ แสดงเป็นหัวข้อพับเก็บได้บนการ์ด
//   order: 1, 2, 3 ...          ลำดับการเรียน (เลขน้อยแสดงก่อน) ไม่ใส่ = ตามลำดับในไฟล์นี้
//   (รายการที่พร้อมใช้งานจะแสดงก่อนรายการ "เร็ว ๆ นี้" เสมอ)
// ============================================================================
const MATERIALS_DATA = [
  // --- 1. Soil Mechanics ---
  {
    courseId: "soil-mechanics",
    type: "Lecture Notes",
    labCode: "บทที่ 1",
    title: "กำเนิดดินและสมบัติทางกายภาพ (Index Properties)",
    description: "เอกสารประกอบการบรรยายความสัมพันธ์ระหว่างเฟสของดิน (Phase Relationships) และโครงสร้างเม็ดดิน",
    tag: "PDF / Slides",
    url: "#"
  },
  {
    courseId: "soil-mechanics",
    type: "Lecture Notes",
    labCode: "บทที่ 2",
    title: "การจำแนกประเภทดินตามระบบ USCS และ AASHTO",
    description: "หลักเกณฑ์การจำแนกดินเม็ดหยาบและดินเม็ดละเอียดพร้อมตัวอย่างแบบฝึกหัด",
    tag: "PDF / Slides",
    url: "#"
  },
  {
    courseId: "soil-mechanics",
    type: "Tool",
    labCode: "TOOL 01",
    astmCode: "ASTM D2487",
    title: "โปรแกรมช่วยจำแนกประเภทดิน (Soil Classification Helper)",
    description: "เครื่องมือคำนวณค่า Cu, Cc และจำแนกกลุ่มดินตามมาตรฐาน USCS อัตโนมัติ",
    tag: "Web App",
    url: "#"
  },

  // --- 2. Soil Mechanics LAB ---
  // เลข LAB ยึดตามแอปแบบทดสอบ (13 LAB) • lab ยึดมาตรฐาน ASTM เป็นหลัก
  // url: "#" = แสดงเป็น "เร็ว ๆ นี้" (ใส่ลิงก์เมื่อ lab พร้อม)
  {
    courseId: "soil-mechanics-lab",
    type: "Virtual Lab",
    labCode: "LAB 01",
    astmCode: "ASTM D1586 / D1587",
    title: "Soil Investigation (การสำรวจชั้นดิน)",
    description: "การเจาะสำรวจชั้นดิน การเก็บตัวอย่างดิน และการอ่านผล Boring Log",
    tag: "HTML5 Simulation",
    url: "labs/soil_investigation.html",
    image: "images/labs/soil_investigation.jpg?v=2" // ภาพตัวอย่างบนการ์ด (ไม่ใส่ก็ได้)
  },  {
    courseId: "soil-mechanics-lab",
    type: "Virtual Lab",
    labCode: "LAB 02",
    astmCode: "ASTM D2216 / D4318",
    featured: true,        // แสดงเป็นตัวอย่างในหน้าแรก (ที่เหลืออยู่หลังปุ่ม "ดูทั้งหมด")
    title: "Water Content & Atterberg Limits (ปริมาณความชื้นและขีดจำกัดของอัตเตอร์เบิร์ก)",
    description: "ห้องปฏิบัติการเสมือนจริงการหาค่า Liquid Limit (Casagrande Cup) และ Plastic Limit พร้อมกราฟ Flow Curve",
    tag: "HTML5 Simulation",
    url: "labs/atterberg_limits_virtual_lab.html",
    image: "images/labs/atterberg.jpg?v=2", // ภาพตัวอย่างบนการ์ด (ไม่ใส่ก็ได้)
    objectives: [ // วัตถุประสงค์การเรียนรู้ (ร่าง — อาจารย์ปรับได้)
      "หาค่า Liquid Limit จาก Flow Curve ที่จำนวนครั้งเคาะ 25 ครั้ง",
      "หาค่า Plastic Limit และคำนวณ Plasticity Index (PI)",
      "จำแนกดินเม็ดละเอียดด้วย Plasticity Chart ตามระบบ USCS"
    ]
  },  {
    courseId: "soil-mechanics-lab",
    type: "Virtual Lab",
    labCode: "LAB 03",
    astmCode: "ASTM D854",
    title: "Specific Gravity of Soil Solids – Gs (ความถ่วงจำเพาะของเม็ดดิน)",
    description: "การหาค่าความถ่วงจำเพาะของเม็ดดินด้วยขวด Pycnometer",
    tag: "HTML5 Simulation",
    url: "labs/specific_gravity.html",
    image: "images/labs/specific_gravity.jpg?v=2" // ภาพตัวอย่างบนการ์ด (ไม่ใส่ก็ได้)
  },
  {
    courseId: "soil-mechanics-lab",
    type: "Virtual Lab",
    labCode: "LAB 04",
    astmCode: "ASTM D6913",
    title: "Sieve Analysis – Coarse-Grained Soil (การวิเคราะห์ขนาดเม็ดดินหยาบด้วยตะแกรงร่อน)",
    description: "จำลองการร่อนตะแกรงวิเคราะห์ขนาดเม็ดดิน พล็อตกราฟ Grain Size Distribution แบบโต้ตอบ",
    tag: "HTML5 Simulation",
    url: "labs/sieve_analysis.html",
    image: "images/labs/sieve.jpg?v=2", // ภาพตัวอย่างบนการ์ด (ไม่ใส่ก็ได้)
    objectives: [ // วัตถุประสงค์การเรียนรู้ (ร่าง — อาจารย์ปรับได้)
      "คำนวณร้อยละค้างและร้อยละผ่านตะแกรงแต่ละขนาด",
      "เขียนกราฟการกระจายขนาดเม็ดดิน (Grain Size Distribution)",
      "หาค่า D10, D30, D60 และคำนวณ Cu, Cc เพื่อประเมินการคละตัวของดิน"
    ]
  },  {
    courseId: "soil-mechanics-lab",
    type: "Virtual Lab",
    labCode: "LAB 05",
    astmCode: "ASTM D7928",
    title: "Hydrometer Analysis – Fine-Grained Soil (การวิเคราะห์ขนาดเม็ดดินละเอียด)",
    description: "การวิเคราะห์ขนาดเม็ดดินละเอียดด้วยไฮโดรมิเตอร์",
    tag: "HTML5 Simulation",
    url: "labs/hydrometer.html",
    image: "images/labs/hydrometer.jpg?v=2" // ภาพตัวอย่างบนการ์ด (ไม่ใส่ก็ได้)
  },
  {
    courseId: "soil-mechanics-lab",
    type: "Virtual Lab",
    labCode: "LAB 06",
    astmCode: "ASTM D698 / D1557",
    featured: true,        // แสดงเป็นตัวอย่างในหน้าแรก (ที่เหลืออยู่หลังปุ่ม "ดูทั้งหมด")
    title: "Compaction Test – Standard & Modified Proctor (การบดอัดดิน)",
    description: "การทดสอบหาความสัมพันธ์ระหว่างความชื้นและหน่วยน้ำหนักแห้งสูงสุด (OMC & MDD)",
    tag: "HTML5 Simulation",
    url: "labs/compaction_test.html",
    image: "images/labs/compaction.jpg?v=2", // ภาพตัวอย่างบนการ์ด (ไม่ใส่ก็ได้)
    objectives: [ // วัตถุประสงค์การเรียนรู้ (ร่าง — อาจารย์ปรับได้)
      "คำนวณปริมาณความชื้นและหน่วยน้ำหนักแห้งของตัวอย่างแต่ละจุด",
      "เขียนกราฟความสัมพันธ์ความชื้น–หน่วยน้ำหนักแห้ง พร้อมเส้น Zero Air Voids",
      "หาค่า OMC และ MDD เพื่อใช้ควบคุมงานบดอัดในสนาม"
    ]
  },  {
    courseId: "soil-mechanics-lab",
    type: "Virtual Lab",
    labCode: "LAB 07",
    astmCode: "ASTM D1883",
    featured: true,        // แสดงเป็นตัวอย่างในหน้าแรก (ที่เหลืออยู่หลังปุ่ม "ดูทั้งหมด")
    title: "California Bearing Ratio – CBR (อัตราส่วนรับน้ำหนักแคลิฟอร์เนีย)",
    description: "การทดสอบหาค่า CBR ของดินบดอัดในห้องปฏิบัติการ",
    tag: "HTML5 Simulation",
    url: "labs/cbr.html",
    image: "images/labs/cbr.jpg?v=2" // ภาพตัวอย่างบนการ์ด (ไม่ใส่ก็ได้)
  },
  {
    courseId: "soil-mechanics-lab",
    type: "Virtual Lab",
    labCode: "LAB 08",
    astmCode: "ASTM D1556",
    title: "Field Density Test – Sand Cone Method (ความหนาแน่นในสนาม)",
    description: "การทดสอบความหนาแน่นในสนามด้วยวิธีกรวยทราย",
    tag: "HTML5 Simulation",
    url: "labs/sand_cone.html",
    image: "images/labs/sand_cone.jpg?v=2" // ภาพตัวอย่างบนการ์ด (ไม่ใส่ก็ได้)
  },
  {
    courseId: "soil-mechanics-lab",
    type: "Virtual Lab",
    labCode: "LAB 09",
    astmCode: "ASTM D2434 / D5084",
    title: "Permeability Test – Constant & Falling Head (การซึมผ่านของน้ำ)",
    description: "การทดสอบหาสัมประสิทธิ์การซึมผ่านของน้ำในดิน",
    tag: "HTML5 Simulation",
    url: "#"
  },
  {
    courseId: "soil-mechanics-lab",
    type: "Virtual Lab",
    labCode: "LAB 10",
    astmCode: "ASTM D2166",
    title: "Unconfined Compression Test – UC (กำลังรับแรงอัดแบบไม่ถูกจำกัดด้านข้าง)",
    description: "การทดสอบกำลังรับแรงอัดของดินเหนียวแบบไม่ถูกจำกัดด้านข้าง",
    tag: "HTML5 Simulation",
    url: "#"
  },
  {
    courseId: "soil-mechanics-lab",
    type: "Virtual Lab",
    labCode: "LAB 11",
    astmCode: "ASTM D3080",
    title: "Direct Shear Test (กำลังรับแรงเฉือนโดยตรง)",
    description: "การทดสอบกำลังรับแรงเฉือนของดินโดยตรง หาค่า c และ φ",
    tag: "HTML5 Simulation",
    url: "#"
  },
  {
    courseId: "soil-mechanics-lab",
    type: "Virtual Lab",
    labCode: "LAB 12",
    astmCode: "ASTM D2850 / D4767",
    title: "Triaxial Compression Test – UU / CU / CD (แรงอัดสามแกน)",
    description: "การทดสอบกำลังรับแรงอัดสามแกนและการวิเคราะห์วงกลมมอร์",
    tag: "HTML5 Simulation",
    url: "#"
  },
  {
    courseId: "soil-mechanics-lab",
    type: "Virtual Lab",
    labCode: "LAB 13",
    astmCode: "ASTM D2435",
    title: "1-D Consolidation Test – Oedometer (การอัดตัวคายน้ำแบบหนึ่งมิติ)",
    description: "คำนวณ σ′vo จากหลุมเจาะ ตัดแต่งตัวอย่างลงวงแหวน ตั้งน้ำหนักแขวนบนคาน 1:10 เร่งเวลาอ่านเกจ ลากเส้นหา t90 (Taylor) และ t50 (Casagrande) เพื่อหา cv แล้วสร้างกราฟ e–log σ′ หา σ′p, Cc, Cr จำแนก NC/OC และตรวจตัวอย่างถูกรบกวน — มีแท็บฝึกคำนวณ Data Sheet ตามใบงานที่ 11",
    tag: "HTML5 Simulation",
    url: "labs/consolidation.html",
    image: "images/labs/consolidation.jpg?v=1",
    objectives: [ // ตรงกับ CLO ใน spec LAB 13 (อาจารย์ตัดสินใจครบ 5 ธ.ค. 2569)
      "คำนวณความเค้นประสิทธิผลในสนาม σ′vo และจัดลำดับน้ำหนักแขวนบนคานอัตราส่วน 1:10 ได้ถูกต้อง",
      "หาค่า t90 (Taylor) และ t50 (Casagrande) จากค่าที่อ่านเกจ แล้วคำนวณสัมประสิทธิ์การอัดตัวคายน้ำ cv",
      "เขียนกราฟ e–log σ′ หาค่า σ′p, Cc, Cr และ mv แล้วจำแนกดินเป็น NC/OC หรือสงสัยตัวอย่างถูกรบกวน"
    ]
  },
  {
    courseId: "soil-mechanics-lab",
    type: "Lecture Notes",
    labCode: "MANUAL",
    astmCode: "ASTM Standards",
    title: "คู่มือปฏิบัติการปฐพีกลศาสตร์ (รศ.ดร.อิทธิพล มีผล)",
    description: "รวมขั้นตอนการทดสอบ ตารางบันทึกผล และสมการคำนวณสำหรับนักศึกษา",
    tag: "Lab Manual",
    url: "https://1drv.ms/b/c/1f895038268696cf/IQBXzoo0Db1QS59xJ537K5SYAVk-iJKqR1pmXruSDgFSudE?e=meU5MF"
  },

  // --- 3. Foundation Engineering ---
  {
    courseId: "foundation",
    type: "Lecture Notes",
    labCode: "บทที่ 1",
    astmCode: "มยผ. / SPT",
    title: "การสำรวจชั้นดินและแปลผล Boring Log",
    description: "การเจาะสำรวจดิน การทดสอบ SPT และการประเมินพารามิเตอร์กำลังของดิน",
    tag: "PDF / Slides",
    url: "#"
  },
  {
    courseId: "foundation",
    type: "Lecture Notes",
    labCode: "บทที่ 2",
    title: "กำลังรับน้ำหนักบรรทุกของฐานรากตื้น (Bearing Capacity)",
    description: "ทฤษฎีของ Terzaghi, Meyerhof และผลของระดับน้ำใต้ดินต่อกำลังรับน้ำหนักของฐานราก",
    tag: "PDF / Slides",
    url: "#"
  },
  {
    courseId: "foundation",
    type: "Virtual Lab",
    labCode: "FDN 00",
    astmCode: "Site Investigation · พารามิเตอร์⁠ออกแบบ", // ⁠ = word joiner กันคำไทยขาดกลางคำบนมือถือ
    title: "Site Investigation (จากหลุมเจาะสำรวจ สู่พารามิเตอร์ออกแบบ)",
    description: "อ่าน Boring Log หาระดับน้ำใต้ดิน ปรับแก้ค่า SPT เป็น N60 และ (N1)60 แล้วประเมิน φ′ ของทราย 2 วิธี หา cu ของดินเหนียวจาก Vane Shear (แก้ด้วย Bjerrum λ ตรวจกับช่วงจาก CI) สรุปพารามิเตอร์ของชั้นที่ฐานวางส่งต่อ FDN 01 และอ่าน RQD ของแกนหิน — มีแท็บเครื่องคิดเลขและแท็บฝึกคำนวณ Data Sheet",
    tag: "HTML5 Simulation",
    url: "labs/foundation-00-site-investigation.html",
    image: "images/labs/foundation-00.jpg?v=3",
    objectives: [ // ตรงกับเป้าหมายการเรียนรู้ใน spec FDN 00 §1
      "อ่าน Boring Log: ชั้นดิน ระดับน้ำ ชนิดตัวอย่าง และผลทดสอบที่ใช้กับแต่ละชั้น (SPT ในทราย ; Vane ในดินเหนียว)",
      "ปรับแก้ค่า SPT เป็น N60 และ (N1)60 แล้วประเมิน φ′ ของทรายด้วยสหสัมพันธ์ 2 วิธี โดยใช้ค่า N ให้ถูกชุดกับสมการ",
      "ประเมิน cu ของดินเหนียวจาก Vane Shear แก้ด้วย Bjerrum λ และตรวจความสมเหตุสมผลด้วยช่วงจาก CI",
      "สรุปพารามิเตอร์ออกแบบ (γ, φ′, cu, ระดับน้ำ) ของชั้นที่ฐานวาง — ชุดเดียวกับที่ใช้ออกแบบฐานใน FDN 01 ; อ่าน RQD ของแกนหิน"
    ]
  },
  {
    courseId: "foundation",
    type: "Virtual Lab",
    labCode: "FDN 01",
    astmCode: "Bearing Capacity · สมการ\u2060ทั่วไป", // \u2060 = word joiner กันคำไทยขาดกลางคำบนมือถือ
    title: "Bearing Capacity (ภารกิจออกแบบฐานรากตื้น)",
    description: "รับงานจากผู้ออกแบบ เลือกตาราง N ให้ตรงกับสมการ หาตัวคูณรูปร่าง ความลึก ความเอียง ปรับตามระดับน้ำใต้ดิน แล้วออกแบบขนาดฐานให้ FS ผ่าน (ดินเหนียวตรวจระยะสั้น φ = 0 ด้วย) — แรงลัพธ์ผ่านจุดศูนย์กลางฐาน (แรงเยื้องศูนย์ดู FDN 02) ; มีแท็บเครื่องคิดเลขสำหรับสาธิตและแท็บฝึกคำนวณ Data Sheet",
    tag: "HTML5 Simulation",
    url: "labs/foundation-01-bearing-capacity.html",
    image: "images/labs/foundation-01.jpg?v=1",
    objectives: [ // ตรงกับเป้าหมายการเรียนรู้ใน spec FDN 01 (อาจารย์อนุมัติ 7 ธ.ค. 2569)
      "เลือกพารามิเตอร์ระยะยาว (c′, φ′) / ระยะสั้น (su, φ = 0) และหาตัวคูณ Nc, Nq, Nγ โดยไม่ผสมสมการต่างสำนัก",
      "ใช้ตัวคูณรูปร่าง ความลึก ความเอียง และปรับ q, γ ตามระดับน้ำใต้ดินทั้ง 3 กรณี",
      "ออกแบบขนาดฐานให้ FS ผ่านโดยไม่ใหญ่เกินจำเป็น (ฐานรับแรงเยื้องศูนย์ฝึกต่อใน FDN 02)"
    ]
  },
  {
    courseId: "foundation",
    type: "Virtual Lab",
    labCode: "FDN 02",
    astmCode: "Bearing Capacity · แรง\u2060เยื้อง\u2060ศูนย์",
    title: "Eccentric Loading (ฐานรากรับโมเมนต์และแรงเยื้องศูนย์)",
    description: "หาแรงลัพธ์และ e ที่ระดับฐาน (รวมน้ำหนักฐาน ดินถม แรงยกน้ำ และ H × ความหนาฐาน) วาดความดันใต้ฐาน ลากกรอบพื้นที่ประสิทธิผล B′ × L′ ทั้งเยื้องทางเดียวและสองทาง คำนวณ Qu แล้วเลือกระหว่างขยายฐานกับวางฐานเยื้องจากเสาให้ผ่านทั้ง FS และเกณฑ์ e — มีแท็บเครื่องคิดเลข (เทียบ Prakash & Saran, Highter & Anders) และแท็บฝึกคำนวณ Data Sheet",
    tag: "HTML5 Simulation",
    url: "labs/foundation-02-eccentric-loading.html",
    image: "images/labs/foundation-02.jpg?v=1",
    objectives: [ // ตรงกับเป้าหมายการเรียนรู้ใน spec FDN 02 §1 (อาจารย์อนุมัติ 7 ธ.ค. 2569)
      "หาแรงลัพธ์และระยะเยื้องศูนย์ที่ระดับฐาน โดยรวมน้ำหนักฐานรากและดินถม และโมเมนต์จากแรงราบ (H × ความหนาฐาน)",
      "คำนวณความดันใต้ฐาน แยกกรณี e ≤ B/6 (สี่เหลี่ยมคางหมู) กับ e > B/6 (ฐานยกตัวบางส่วน)",
      "หาพื้นที่ประสิทธิผล A′ = B′ × L′ ทั้งเยื้องศูนย์ทางเดียวและสองทาง คำนวณ Qu = qu′A′ และแยก q_max กับความดันบน A′ ว่าใช้ตรวจคนละเรื่อง",
      "ออกแบบฐานรับโมเมนต์ โดยเลือกระหว่างขยายฐานกับวางฐานเยื้องจากเสา ให้ผ่าน FS และเกณฑ์ e"
    ]
  },
  {
    courseId: "foundation",
    type: "Virtual Lab",
    labCode: "FDN 03",
    astmCode: "Settlement · ฐาน⁠ราก⁠ตื้น",
    title: "Settlement (การทรุดตัวของฐานรากตื้น)",
    description: "อ่านหน้าตัดดินใต้ฐาน แยกชั้นที่ทรุดทันทีกับชั้นที่อัดตัวคายน้ำ ลากสร้างแผนภาพ Iz แล้วหา Se ของทรายด้วยวิธี Schmertmann หา Δσ ด้วยวิธี 2:1 เลือกสมการ NC/OC หา Sc ของดินเหนียว แล้วรวม St เทียบค่าที่ยอมให้ (การ์ดเสริม Ss) — อ้างตำราวิศวกรรมฐานราก บทที่ 9 ; มีแท็บเครื่องคิดเลข (รวม Harr, Janbu และตัวอย่างในตำรา) และแท็บฝึกคำนวณ Data Sheet",
    tag: "HTML5 Simulation",
    url: "labs/foundation-03-settlement.html",
    image: "images/labs/foundation-03.jpg?v=1",
    objectives: [ // ตรงกับเป้าหมายการเรียนรู้ใน spec FDN 03 §1 (อาจารย์อนุมัติ 10 ธ.ค. 2569)
      "แยกชนิดการทรุดตัว (ทันที Se, อัดตัวคายน้ำ Sc, ทุติยภูมิ Ss) ตามชนิดดินใต้ฐาน และรู้ว่า St = Se + Sc",
      "คำนวณ Se ของฐานบนทรายด้วยวิธี Schmertmann: สร้างแผนภาพ Iz หา Iz กลางชั้นย่อย รวม Σ(Iz/Es)Δz และปรับด้วย C1, C2",
      "คำนวณ Sc ของชั้นดินเหนียว: หา Δσ ที่บน–กลาง–ล่างของชั้น เฉลี่ยแบบ (Δt + 4Δm + Δb)/6 และเลือกสมการตามสถานะ NC/OC",
      "รวมการทรุดตัวทั้งหมด เทียบกับค่าที่ยอมให้ และสรุปว่าฐานใช้ได้หรือไม่"
    ]
  },
  {
    courseId: "foundation",
    type: "Video",
    labCode: "FIELD",
    title: "วิดีโอสาธิต: ขั้นตอนการเจาะสำรวจดินและเก็บตัวอย่าง (Soil Boring)",
    description: "สื่อวิดีทัศน์ประกอบการบรรยายการเก็บตัวอย่างดินแบบคงสภาพและเปลี่ยนสภาพ",
    tag: "Video",
    url: "#"
  },
  {
    courseId: "foundation",
    type: "Padlet",
    role: "media",          // "media" = คลังสื่อ (สีประจำวิชา) | "assignment" = ส่งงาน (สีส้ม)
    title: "คลังสื่อและกรณีศึกษาวิศวกรรมฐานราก (Foundation Engineering Media)",
    description: "รวมสื่อประกอบการเรียนการสอน ภาพตัวอย่าง และแหล่งเรียนรู้เพิ่มเติมสำหรับรายวิชา Foundation Engineering",
    url: "https://padlet.com/ittiponm/foundation-engineering-s7is1ovh6hgwtbrn"
  },
  {
    courseId: "foundation",
    type: "Padlet",
    role: "assignment",
    badge: "",              // ป้ายเล็กมุมการ์ด (ว่าง = ไม่แสดง)
    title: "กระดานส่งงานวิศวกรรมฐานราก (Foundation Engineering Assignment)",
    description: "สำหรับส่งงาน มอบหมายงาน และติดตามความคืบหน้างานของนักศึกษาวิชา Foundation Engineering",
    note: "",               // คำแนะนำการส่งงาน เช่น "ตั้งชื่อโพสต์: รหัส_ชื่อ_งานที่" (ว่าง = ไม่แสดง)
    url: "https://padlet.com/ittiponm/assignment-foundation-69-s0260a9iv4waqno1lr6e"
  },

  // --- 4. Pavement Design ---
  // เครื่องมือคำนวณ: แต่ละตัวอยู่ใน repo แยกของอาจารย์ (เปิดผ่าน GitHub Pages)
  {
    courseId: "pavement-design",
    type: "Tool",
    labCode: "TOOL 01",
    astmCode: "AASHTO 1993",
    title: "ESAL & Truck Factor Calculator (คำนวณปริมาณจราจร)",
    description: "เครื่องมือคำนวณปริมาณเพลาเดี่ยวมาตรฐานเทียบเท่า (ESAL) สำหรับผิวทางยืดหยุ่นและผิวทางแข็งเกร็ง",
    tag: "Web Calculator",
    url: "https://ittiponttc-kmutnb.github.io/ESALs-Pave.HTML/"
  },
  {
    courseId: "pavement-design",
    type: "Tool",
    labCode: "TOOL 02",
    astmCode: "AASHTO 1993",
    title: "Flexible Pavement Design (ออกแบบผิวทางลาดยาง)",
    description: "ออกแบบโครงสร้างชั้นทางลาดยางตามวิธี AASHTO 1993 หาค่า Structural Number (SN) และความหนาแต่ละชั้น",
    tag: "Web Calculator",
    url: "https://ittiponttc-kmutnb.github.io/Flexible_pavement.html/"
  },
  {
    courseId: "pavement-design",
    type: "Tool",
    labCode: "TOOL 03",
    astmCode: "AASHTO 1993",
    title: "Rigid Pavement Design (ออกแบบผิวทางคอนกรีต)",
    description: "ออกแบบความหนาแผ่นคอนกรีตของผิวทางแข็งเกร็งตามวิธี AASHTO 1993",
    tag: "Web Calculator",
    url: "https://ittiponttc-kmutnb.github.io/Rigid-pavement-HTML/"
  },
  {
    courseId: "pavement-design",
    type: "Tool",
    labCode: "TOOL 04",
    astmCode: "AASHTO 1993",
    title: "Rigid Pavement k Optimum (ค่า k ที่เหมาะสม)",
    description: "วิเคราะห์ค่า k ของชั้นรองรับที่เหมาะสมกับความหนาแผ่นคอนกรีตแต่ละค่า สำหรับผิวทาง JPCP และ CRCP",
    tag: "Web Calculator",
    url: "https://ittiponttc-kmutnb.github.io/K-optimum-rigid-pave/"
  },
  {
    courseId: "pavement-design",
    type: "Tool",
    labCode: "TOOL 05",
    astmCode: "ทล.-ม. 408/2532",
    title: "Asphalt Mix Design (Marshall Method)",
    description: "วิเคราะห์ขนาดคละมวลรวม ผสม Cold Bin และหาปริมาณยางที่เหมาะสม (OAC) จากผลทดสอบ Marshall",
    tag: "Web Calculator",
    url: "https://ittiponttc-kmutnb.github.io/Asphalt-Mix-design/"
  },
  {
    courseId: "pavement-design",
    type: "Lecture Notes",
    labCode: "บทที่ 3",
    astmCode: "AASHTO 1993",
    title: "การออกแบบโครงสร้างชั้นทางลาดยาง (Flexible Pavement Design)",
    description: "การหาค่า Structural Number (SN) ความหนาชั้นทาง และค่าสัมประสิทธิ์วัสดุ (Layer Coefficients)",
    tag: "PDF / Slides",
    url: "#"
  },

  // --- 5. Ground Improvement ---
  {
    courseId: "ground-improvement",
    type: "Lecture Notes",
    labCode: "บทที่ 1",
    title: "การปรับปรุงคุณภาพดินอ่อนด้วยเสาเข็มดินซีเมนต์ (Deep Cement Mixing)",
    description: "หลักการออกแบบ อัตราส่วนผสม และการควบคุมคุณภาพในสนาม",
    tag: "PDF / Slides",
    url: "#"
  },
  {
    courseId: "ground-improvement",
    type: "Lecture Notes",
    labCode: "บทที่ 2",
    title: "การประยุกต์ใช้เถ้าวัสดุเหลือใช้ทางการเกษตรและอุตสาหกรรมในงานปฐพี",
    description: "แนวทางการใช้เถ้าชีวมวลและวัสดุประสานทางเลือกเพื่อปรับปรุงกำลังรับแรงอัดของดิน",
    tag: "PDF / Slides",
    url: "#"
  },

  // --- 6. Material Testing ---  (รหัสแยกตามวัสดุ: CON = คอนกรีต, STEEL = เหล็ก, TIMBER = ไม้, ALT = วัสดุทางเลือก)
  // ลำดับคอนกรีต: CON 00 ทดสอบมวลรวม → CON 01 Mix Design → CON 02 Slump → … → CON 09 C39 (สลับเลข 5 ธ.ค. 2569)
  {
    courseId: "material-testing",
    type: "Virtual Lab",
    labCode: "CON 00",
    astmCode: "ASTM C136 / C29 / C127 / C128 / C566",
    title: "Aggregate Testing (ทดสอบมวลรวมสำหรับคอนกรีต)",
    description: "เลือกตะแกรงร่อนทรายหา FM และตัดสินเกณฑ์ C33 ตวงหินแบบกระทุ้งหา DRUW ชั่งในน้ำหา SG และการดูดซึม (มีมินิเกมกรวย SSD) อบหาความชื้น ได้บัตรมวลรวม 8 ค่าไปใช้ใน CON 01 — มีแท็บฝึกคำนวณ Data Sheet",
    tag: "HTML5 Simulation",
    url: "labs/concrete-00-aggregate.html",
    image: "images/labs/concrete-00.jpg?v=2",
    objectives: [
      "ทดสอบสมบัติมวลรวมตามมาตรฐาน ASTM ได้ถูกขั้นตอน (ร่อน ตวง ชั่งในน้ำ อบแห้ง)",
      "คำนวณ FM, DRUW, ความถ่วงจำเพาะ (OD / SSD / Apparent), การดูดซึม และความชื้น",
      "ตัดสินคุณภาพทรายตาม ASTM C33 และอธิบายว่าแต่ละค่าใช้ตรงไหนใน Mix Design"
    ]
  },
  {
    courseId: "material-testing",
    type: "Virtual Lab",
    labCode: "CON 01",
    astmCode: "ACI 211.1-91",
    title: "Concrete Mix Design (ภารกิจผสมคอนกรีต)",
    description: "รับงาน เลือกหิน ตั้งสูตร w/c ชั่งวัสดุเติมกล่อง 1 m³ แล้วทดสอบ Slump และกำลังอัด พร้อมคิดราคาต่อคิว — มีแท็บฝึกคำนวณ Data Sheet ตาม ACI 211.1",
    tag: "HTML5 Simulation",
    url: "labs/concrete-01-mix-design.html",
    image: "images/labs/concrete-01.jpg?v=1",
    objectives: [ // ตรงกับ CLO ใน spec (อาจารย์ตรวจแล้ว 4 ธ.ค. 2569)
      "เลือกค่า Slump และ NMSA ให้เหมาะกับชนิดโครงสร้างและระยะเหล็กเสริม",
      "เปิดตาราง ACI 211.1 หาน้ำ ฟองอากาศ w/c และปริมาตรหิน (รวมการ interpolate)",
      "คำนวณส่วนผสมต่อ 1 m³ ด้วยวิธีปริมาตรสัมบูรณ์ และปรับแก้ความชื้นหน้างาน"
    ]
  },
  {
    courseId: "material-testing",
    type: "Virtual Lab",
    labCode: "CON 02",
    astmCode: "ASTM C143/C143M",
    title: "Slump Test (ทดสอบค่ายุบตัวคอนกรีตสด)",
    description: "รับคอนกรีตจาก CON 01 เตรียมอุปกรณ์ ใส่ 3 ชั้น กระทุ้งชั้นละ 25 ครั้ง ยกกรวย 5 ± 2 วินาที แล้ววัดค่าและตัดสินใจเมื่อ Slump ไม่ผ่าน — มีแท็บจับผิดการทดสอบและใบรายงาน",
    tag: "HTML5 Simulation",
    url: "labs/concrete-02-slump.html",
    image: "images/labs/concrete-02.jpg?v=1",
    objectives: [ // ตรงกับ CLO ใน spec CON 02 (อาจารย์ตอบคำถามครบ 5 ธ.ค. 2569)
      "ทดสอบ Slump ตามขั้นตอน ASTM C143/C143M ได้ถูกต้อง (3 ชั้น ชั้นละ 25 ครั้ง ยกกรวย 5 ± 2 วินาที)",
      "อ่านค่าและจำแนกรูปแบบการยุบตัว (ยุบตัวจริง / เฉือน / พังทลาย) และรู้ว่าเมื่อไรผลใช้ไม่ได้",
      "ตัดสินใจเมื่อ Slump ไม่ตรงเป้าหมาย และอธิบายว่าทำไมห้ามเติมน้ำหน้างาน"
    ]
  },
  {
    courseId: "material-testing",
    type: "Virtual Lab",
    labCode: "CON 09",
    astmCode: "ASTM C39/C39M · ACI 318",
    title: "Compressive Strength (กำลังรับแรงอัดคอนกรีตทรงกระบอก)",
    description: "รับก้อนทรงกระบอก 28 วันจากบ่อบ่ม วัดขนาด ตรวจปลายก้อน ตั้งอัตรา kN/s แล้วกดค้างจนก้อนแตก จำแนกรูปแบบการแตก และตัดสินรับคอนกรีตตาม ACI 318 (มีการ์ดแปลงผลลูกบาศก์ ksc) — มีแท็บฝึกคำนวณ Data Sheet",
    tag: "HTML5 Simulation",
    url: "labs/concrete-09-compressive.html",
    image: "images/labs/concrete-09.jpg?v=1",
    objectives: [ // ตรงกับ CLO ใน spec CON 09 (อาจารย์ตัดสินใจครบ 5 ธ.ค. 2569)
      "เตรียมและทดสอบกำลังอัดทรงกระบอกตามขั้นตอน ASTM C39 ได้ถูกต้อง (วัดขนาด ตรวจปลายก้อน อัตราน้ำหนัก 0.25 ± 0.05 MPa/s)",
      "คำนวณกำลังอัด จำแนกรูปแบบการแตก (Type 1–6) และตรวจความน่าเชื่อถือของผล (ช่วงต่างระหว่างก้อน, L/D)",
      "ตัดสินการยอมรับคอนกรีตตามเกณฑ์ ACI 318 และอธิบายผลของ w/c การเติมน้ำ และการบ่มต่อกำลังอัด"
    ]
  },
  {
    courseId: "material-testing",
    type: "Lecture Notes",
    labCode: "ALT 01",
    title: "การทดสอบวัสดุทางเลือกและวัสดุรีไซเคิลเพื่องานก่อสร้างที่ยั่งยืน",
    description: "กรณีศึกษาการทดสอบแผ่นชิ้นไม้อัดจากวัสดุเหลือใช้ทางการเกษตรและเปลือกหอยแครงเผา",
    tag: "PDF / Slides",
    url: "#"
  },

  // --- ห้องเรียนออนไลน์ (Padlet) ของวิชาอื่น ๆ ---
  // ใส่ลิงก์ Padlet แทน "#" แล้วการ์ด/ปุ่มจะขึ้นเองทั้งหน้าแรกและหน้ารายวิชา
  // (Padlet ที่ยังเป็น "#" จะถูกซ่อน ไม่ขึ้นป้าย "เร็ว ๆ นี้")
  // role: "media" = คลังสื่อ | "assignment" = กระดานส่งงาน ; badge: ป้ายเล็ก (ไม่ใส่เลขรุ่น) ; note: คำแนะนำการส่งงาน
  {
    courseId: "soil-mechanics",
    type: "Padlet",
    role: "media",
    title: "คลังสื่อปฐพีกลศาสตร์ (Soil Mechanics Media)",
    description: "รวมสื่อประกอบการเรียน ภาพตัวอย่าง และแหล่งเรียนรู้เพิ่มเติมของรายวิชา Soil Mechanics",
    url: "https://padlet.com/ittiponm/soil-mechanics-1-2569-qjlrlgcvltr6aevo"
  },
  {
    courseId: "soil-mechanics",
    type: "Padlet",
    role: "assignment",
    badge: "",
    title: "กระดานส่งงานปฐพีกลศาสตร์ (Soil Mechanics Assignment)",
    description: "สำหรับส่งงาน มอบหมายงาน และติดตามความคืบหน้างานของนักศึกษาวิชา Soil Mechanics",
    note: "",
    url: "https://padlet.com/ittiponm/soil-mechanics-s0261jl8c6ljzoogkkij"
  },
  {
    courseId: "soil-mechanics-lab",
    type: "Padlet",
    role: "media",
    title: "คลังสื่อปฏิบัติการปฐพีกลศาสตร์ (Soil Mechanics LAB Media)",
    description: "รวมสื่อประกอบการเรียน ภาพตัวอย่าง และแหล่งเรียนรู้เพิ่มเติมของรายวิชา Soil Mechanics LAB",
    url: "https://padlet.com/ittiponm/lab-soil-mechanics-bvx56la41cej8ol7"
  },
  {
    courseId: "soil-mechanics-lab",
    type: "Padlet",
    role: "assignment",
    badge: "",
    title: "กระดานส่งงานปฏิบัติการปฐพีกลศาสตร์ (Soil Mechanics LAB Assignment)",
    description: "สำหรับส่งงาน มอบหมายงาน และติดตามความคืบหน้างานของนักศึกษาวิชา Soil Mechanics LAB",
    note: "",
    url: "https://padlet.com/ittiponm/report-lab-soil-s0261kpbcspc6kuph6z4"
  },
  {
    courseId: "pavement-design",
    type: "Padlet",
    role: "media",
    title: "คลังสื่อการออกแบบผิวทาง (Pavement Design Media)",
    description: "รวมสื่อประกอบการเรียน ภาพตัวอย่าง และแหล่งเรียนรู้เพิ่มเติมของรายวิชา Pavement Design",
    url: "https://padlet.com/ittiponm/pavement-design-lsrmm4cg64isx32s"
  },
  {
    courseId: "pavement-design",
    type: "Padlet",
    role: "assignment",
    badge: "",
    title: "กระดานส่งงานการออกแบบผิวทาง (Pavement Design Assignment)",
    description: "สำหรับส่งงาน มอบหมายงาน และติดตามความคืบหน้างานของนักศึกษาวิชา Pavement Design",
    note: "",
    url: "https://padlet.com/ittiponm/pavement-design-s0261kuhlvrq8jj5wa9v"
  },
  {
    courseId: "ground-improvement",
    type: "Padlet",
    role: "media",
    title: "คลังสื่อเทคนิคการปรับปรุงคุณภาพดิน (Ground Improvement Media)",
    description: "รวมสื่อประกอบการเรียน ภาพตัวอย่าง และแหล่งเรียนรู้เพิ่มเติมของรายวิชา Ground Improvement",
    url: "https://padlet.com/ittiponm/ground-improvement-techniques-bbgalp4vz1mwy6jy"
  },
  {
    courseId: "ground-improvement",
    type: "Padlet",
    role: "assignment",
    badge: "",
    title: "กระดานส่งงานเทคนิคการปรับปรุงคุณภาพดิน (Ground Improvement Assignment)",
    description: "สำหรับส่งงาน มอบหมายงาน และติดตามความคืบหน้างานของนักศึกษาวิชา Ground Improvement",
    note: "",
    url: "https://padlet.com/ittiponm/ground-improvement-vqy2f40866hd4j59"
  },
  {
    courseId: "material-testing",
    type: "Padlet",
    role: "media",
    title: "คลังสื่อปฏิบัติการทดสอบวัสดุวิศวกรรม (Material Testing Media)",
    description: "รวมสื่อประกอบการเรียน ภาพตัวอย่าง และแหล่งเรียนรู้เพิ่มเติมของรายวิชา Material Testing",
    url: "https://padlet.com/ittiponm/material-testing-7o6mqfpy0ps7ndwp"
  },
  {
    courseId: "material-testing",
    type: "Padlet",
    role: "assignment",
    badge: "",
    title: "กระดานส่งงานปฏิบัติการทดสอบวัสดุวิศวกรรม (Material Testing Assignment)",
    description: "สำหรับส่งงาน มอบหมายงาน และติดตามความคืบหน้างานของนักศึกษาวิชา Material Testing",
    note: "",
    url: "https://padlet.com/ittiponm/material-testing-s0261jo21rvzta28su4o"
  }
];

// ============================================================================
// เครื่องมือในห้องเรียน (สำหรับอาจารย์ใช้ระหว่างสอน ไม่ผูกกับรายวิชา) → หน้า tools/index.html (เมนู "เครื่องมือ")
// url ภายในเว็บเขียนจาก root เช่น "tools/claw-picker.html" (ไฟล์เดียว ไม่ใช้ CDN) ; ลิงก์ภายนอกใส่ https://… ; url: "#" = ซ่อน
// ห้ามใส่รายชื่อนักศึกษาจริงในไฟล์ใด ๆ — เครื่องมือเก็บรายชื่อใน localStorage ของเครื่องที่ใช้เท่านั้น
// icon = ชื่อไอคอน Lucide 1.86.0 ; color/lightBg = สีการ์ด
// ============================================================================
const TOOLS_DATA = [
  {
    title: "ตู้คีบสุ่มชื่อ",
    subtitle: "Claw Machine Name Picker",
    description: "สุ่มเรียกชื่อนักศึกษาแบบตู้คีบตุ๊กตา มีแอนิเมชันและเสียง สุ่มไม่ซ้ำคนเดิม ใช้บนจอโปรเจกเตอร์ (โหมดนำเสนอ) หรือมือถือ — วางรายชื่อจาก Excel ได้ และรายชื่อเก็บในเครื่องนี้เท่านั้น",
    icon: "gamepad-2",
    color: "#DB2777",
    lightBg: "#FDF2F8",
    url: "tools/claw-picker.html"
  },
  {
    title: "ระบบเช็คชื่อ (หน้าอาจารย์)",
    subtitle: "Attendance — Teacher",
    description: "เปิดคาบเช็คชื่อ แสดงรหัสบนจอโปรเจกเตอร์ และดูสรุปการเข้าเรียน — เข้าด้วยรหัสผ่านอาจารย์",
    icon: "clipboard-check",
    color: "#15803D",
    lightBg: "#ECFDF3",
    url: "https://script.google.com/macros/s/AKfycbyKNTAULBXDfupG8p019Y1Yrovgb9WN9GzSa1i9vfA_b2HMoyutZw5twHx7MVdVCDsN/exec?page=admin"   // หน้าอาจารย์ (มีรหัสผ่านของแอป) ; /exec เท่านั้น
  }
];

// ============================================================================
// รายการผลงานวิจัยและบทความวิชาการ (Research & Publications)
// อัปเดตจาก Google Scholar เมื่อ 2 ธ.ค. 2569 (12 เรื่อง) — รายการนี้คือเรื่องที่อาจารย์ตรวจแล้ว ชนะข้อมูลอัตโนมัติเสมอ
// เรื่องใหม่ขึ้นเว็บเองจาก publications-auto.js (OpenAlex ผูกกับ ORCID, GitHub Actions เดือนละครั้ง)
//   อยากแก้ชื่อเรื่อง/หมวด/PDF ของเรื่องอัตโนมัติ → คัดลอกมาใส่ในรายการนี้ ; ไม่อยากแสดง → ใส่ใน RESEARCH_HIDE ด้านล่าง
// pdfUrl = ไฟล์ PDF ที่เปิดอ่านได้ฟรี, doiUrl = หน้าบทความบนเว็บวารสาร, citations = จำนวนการอ้างอิง (ใช้ค่าที่มากกว่าระหว่างค่านี้กับ OpenAlex)
// ============================================================================
const RESEARCH_DATA = [
  {
    year: "2026",
    category: "Civil Materials",
    title: "Evaluation of Particle Size and Urea-Formaldehyde Content in Sustainable Particleboard Produced from Mangosteen Peel Waste",
    authors: "Kunyaphat Thanakunwutthirot, Ittipon Meepon, Siriphat Maneekeaw, Sirisak Kongsomsaksakul, Piyarat Paoleng",
    venue: "Revue des Composites et des Matériaux Avancés 36(5), 967",
    pdfUrl: "",
    doiUrl: "https://search.proquest.com/openview/79f4c27d429ab936c260290bdd8f6c5c/1?pq-origsite=gscholar&cbl=2069445",
    citations: 0
  },
  {
    year: "2026",
    category: "Geotechnical Engineering",
    title: "Depth-Dependent Soil Stiffness Framework for Pipe Jacking in Soft Bangkok Clay",
    authors: "Krairoj Mahannopkul, Panich Voottipruex, Piyarat Paoleng, Ittipon Meepon, Wilailak Sramoon, Siriphat Maneekeaw",
    venue: "Transportation Infrastructure Geotechnology 13(6), 188",
    pdfUrl: "",
    doiUrl: "https://link.springer.com/article/10.1007/s40515-026-00958-9",
    citations: 0
  },
  {
    year: "2026",
    category: "Ground Improvement",
    title: "Mechanical and Durability Performance of Cement Stabilized Lateritic Soil with Recycled Tire Steel Fibers",
    authors: "Siriphat Maneekeaw, Panich Voottipruex, Ittipon Meepon, Piyarat Paoleng, Wilailak Sramoon, Krairoj Mahannopkul",
    venue: "Geotechnical and Geological Engineering 44(5), 274",
    pdfUrl: "",
    doiUrl: "https://link.springer.com/article/10.1007/s10706-026-03801-7",
    citations: 0
  },
  {
    year: "2025",
    category: "Civil Materials",
    title: "Application of Biochar as Partial Cement Replacement with Polypropylene Plastic Waste for Sustainable Concrete Paving Blocks",
    authors: "Piyarat Paoleng, Sirisak Kongsomsaksakul, Ittipon Meepon, Siripat Maneekaew",
    venue: "Cuestiones de Fisioterapia 54(5), 4978–4991",
    pdfUrl: "https://cuestionesdefisioterapia.com/index.php/es/article/download/3839/2831",
    doiUrl: "https://cuestionesdefisioterapia.com/index.php/es/article/view/3839",
    citations: 1
  },
  {
    year: "2025",
    category: "Ground Improvement",
    title: "Using Stone Dust as an Improvement Material for Cement Gravel Column",
    authors: "Raksiri Sukkarak, Pornkasem Jongpradist, Panich Voottipruex, Pitthaya Jamsawang, Suraparb Keawsawasvong, Teerawut Pansuwannakun, Ittipon Meepon",
    venue: "Case Studies in Construction Materials 22, e04300",
    pdfUrl: "",
    doiUrl: "https://www.sciencedirect.com/science/article/pii/S2214509525000993",
    citations: 13
  },
  {
    year: "2024",
    category: "Ground Improvement",
    title: "Evaluating the Efficiency of Dust Stone as an Improvement Material for Cement Gravel Column",
    authors: "Teerawut Pansuwannakun, Raksiri Sukkarak, Panich Voottipruex, Siriphat Maneekaew, Ittipon Meepon",
    venue: "Key Engineering Materials 1000, 49–57",
    pdfUrl: "",
    doiUrl: "https://www.scientific.net/KEM.1000.49",
    citations: 1
  },
  {
    year: "2024",
    category: "Ground Improvement",
    title: "Engineering Properties of Treated Clay by Kaolin–Rice Husk Ash Geopolymer Activated with Sodium Hydroxide Solution",
    authors: "Chairat Teerawattanasuk, Panich Voottipruex, Siripat Maneekaew, Raksiri Sukkarak, Wilailak Sramoon, Ittipon Meepon",
    venue: "Transportation Infrastructure Geotechnology 11(5), 3293–3313",
    pdfUrl: "",
    doiUrl: "https://link.springer.com/article/10.1007/s40515-024-00412-8",
    citations: 5
  },
  {
    year: "2023",
    category: "Civil Materials",
    title: "การพัฒนาแผ่นซีเมนต์บอร์ดผสมเส้นใยจากกล่องเครื่องดื่มและเถ้ากากส่าทดแทนซีเมนต์",
    authors: "Piyarat Paoleng, Ittipon Meepon",
    venue: "Engineering Journal of Research and Development (EIT) 34(2), 53–69",
    pdfUrl: "https://ph02.tci-thaijo.org/index.php/eit-researchjournal/article/download/248945/169019",
    doiUrl: "https://ph02.tci-thaijo.org/index.php/eit-researchjournal/article/view/248945",
    citations: 0
  },
  {
    year: "2022",
    category: "Ground Improvement",
    title: "Stabilization of Soft Clay Using Perlite Geopolymer Activated by Sodium Hydroxide",
    authors: "Panich Voottipruex, Chairat Teerawattanasuk, Wilailak Sramoon, Ittipon Meepon",
    venue: "International Journal of Geosynthetics and Ground Engineering 8(1), 5",
    pdfUrl: "",
    doiUrl: "https://link.springer.com/article/10.1007/s40891-022-00350-w",
    citations: 11
  },
  {
    year: "2020",
    category: "Ground Improvement",
    title: "Improvement of Soft Bangkok Clay Using Kaolin–Quick Lime Geopolymer",
    authors: "Suman Manandhar, Panich Voottipruex, Siripat Maneekaew, Chairat Teerawattnasuk, Ittipon Meepon",
    venue: "Lowland Technology International 22(3)",
    pdfUrl: "https://cot.unhas.ac.id/journals/index.php/ialt_lti/article/download/734/716",
    doiUrl: "https://cot.unhas.ac.id/journals/index.php/ialt_lti/article/view/734",
    citations: 0
  },
  {
    year: "2019",
    category: "Pavement Engineering",
    title: "Marginal Lateritic Soil Treated Using Ceramic Waste for Rural Road Application",
    authors: "Ittipon Meepon, Panich Voottipruex, Chairat Teerawattanasuk",
    venue: "International Journal of GEOMATE 16(53), 70–77",
    pdfUrl: "",
    doiUrl: "https://geomatejournal.com/geomate/article/view/2204/2082",
    citations: 15
  },
  {
    year: "2016",
    category: "Geotechnical Engineering",
    title: "Behaviors of Soil Cement Columns and Stiffened Soil Cement Column Wall in Shallow Excavation",
    authors: "Ittipon Meepon, Panich Voottipruex, Pitthaya Jamsawang",
    venue: "Lowland Technology International (IALT)",
    pdfUrl: "https://saga-u.repo.nii.ac.jp/record/22102/files/meepon_201612.pdf",
    doiUrl: "",
    citations: 8
  }
];

// เรื่องจากระบบอัตโนมัติที่ไม่ต้องการแสดง: ใส่ DOI (เช่น "10.1061/jmcee7.mteng-23081"), OpenAlex id (เช่น "W4412345678") หรือชื่อเรื่อง
const RESEARCH_HIDE = [
];

// ----------------------------------------------------------------------------
// รายการเดิมที่ยังไม่อยู่ใน Google Scholar (เก็บไว้ ไม่แสดงบนเว็บ)
// ถ้าต้องการแสดง ให้ย้ายบล็อก { ... } ขึ้นไปไว้ใน RESEARCH_DATA ด้านบน
// ----------------------------------------------------------------------------
//   {
//     year: "2026",
//     category: "Civil Materials",
//     title: "Development of Formaldehyde-Free Particleboards from Macadamia Shells Bound with Sucrose, Citric Acid, and Natural Rubber Latex",
//     authors: "Ittipon Meepon, et al.",
//     venue: "Journal of Sustainable Construction Materials / Conference Proceedings",
//     pdfUrl: "#",
//     doiUrl: ""
//   },
//   {
//     year: "2026",
//     category: "Coastal & Materials",
//     title: "Characterization and Utilization of Calcined Cockle Shells (800–1,000 °C) Blended with Natural Shells for Coastal Wave-Protection Piles",
//     authors: "Ittipon Meepon, et al.",
//     venue: "Materials & Geotechnical Engineering Research",
//     pdfUrl: "#",
//     doiUrl: ""
//   },
//   {
//     year: "2026",
//     category: "Educational Technology",
//     title: "Interactive HTML5 & JavaScript Virtual Laboratories for Geotechnical Engineering Education (ASTM D4318, D698, D1556, and D6913)",
//     authors: "Ittipon Meepon",
//     venue: "Department of Civil Engineering Education, KMUTNB",
//     pdfUrl: "#",
//     doiUrl: ""
//   },
//   {
//     year: "2025",
//     category: "Pavement Engineering",
//     title: "AASHTO 1993 Pavement Structural Design and Life-Cycle Cost Analysis (LCCA) Decision Support Tools",
//     authors: "Ittipon Meepon, et al.",
//     venue: "Civil & Highway Engineering Symposium",
//     pdfUrl: "#",
//     doiUrl: ""
//   }
