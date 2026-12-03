// ============================================================================
// โค้ดส่วนกลางที่ใช้ร่วมกันทั้ง index.html และ course.html
// (ไอคอนรายวิชา, โลโก้หน่วยงาน, ปุ่มกลับขึ้นด้านบน, ฟังก์ชันช่วยเหลือ)
// ปกติไม่ต้องแก้ไฟล์นี้ — ข้อมูลทั้งหมดอยู่ใน data.js
// ============================================================================

/** ป้องกันอักขระพิเศษใน HTML (กันหน้าเว็บพังเมื่อข้อมูลมีเครื่องหมาย < > " &) */
function esc(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** ลิงก์ที่ยังไม่พร้อมใช้งาน ("#" หรือว่าง) จะแสดงเป็น "เร็ว ๆ นี้" แทนปุ่มที่กดไม่ได้ผล */
function isReady(url) {
  return typeof url === "string" && url.trim() !== "" && url.trim() !== "#";
}

/** ฟิลด์แบบรายการที่ไม่บังคับ (objectives, learningPath) — คืน [] ถ้าไม่ได้ใส่หรือรูปแบบไม่ถูก */
function listOf(value) {
  return Array.isArray(value) ? value.filter(v => v !== null && v !== undefined && v !== "") : [];
}

/** ลิงก์ภายในเว็บ (เช่น labs/...) เปิดแท็บเดิม, ลิงก์ภายนอกเปิดแท็บใหม่ */
function linkAttrs(url) {
  const external = /^https?:\/\//i.test(url);
  return external ? `href="${esc(url)}" target="_blank" rel="noopener"` : `href="${esc(url)}"`;
}

function icon(name, size = 18, extra = "") {
  return `<i data-lucide="${name}" style="width:${size}px;height:${size}px;" ${extra}></i>`;
}

function refreshIcons() {
  if (window.lucide) window.lucide.createIcons();
}

// ไอคอนเวกเตอร์เฉพาะทางวิศวกรรมโยธา (อ้างอิงด้วย iconKey ใน data.js)
const COURSE_SVG_PATHS = {
  "soil-strata": `
    <path d="M3 6h18" />
    <path d="M3 11c3 0 3-1.5 6-1.5s3 1.5 6 1.5 3-1.5 6-1.5" />
    <path d="M3 16c4 0 5 2 9 2s5-2 9-2" />
    <path d="M3 20h18" />
    <polygon points="17,3 20,3 18.5,5.5" fill="currentColor" stroke="none" />
    <circle cx="7" cy="14" r="0.8" fill="currentColor" />
    <circle cx="14" cy="14.5" r="0.8" fill="currentColor" />
    <circle cx="10" cy="18.5" r="0.8" fill="currentColor" />`,
  "sieve-lab": `
    <ellipse cx="12" cy="5" rx="8" ry="2.2" />
    <path d="M4 5v4c0 1.2 3.6 2.2 8 2.2s8-1 8-2.2V5" />
    <path d="M4 9v4c0 1.2 3.6 2.2 8 2.2s8-1 8-2.2V9" />
    <path d="M4 13v4c0 1.2 3.6 2.2 8 2.2s8-1 8-2.2V13" />
    <line x1="9" y1="7.2" x2="9" y2="11.2" stroke-dasharray="1.5 1.5" />
    <line x1="15" y1="7.2" x2="15" y2="11.2" stroke-dasharray="1.5 1.5" />`,
  "foundation-pile": `
    <rect x="9.5" y="3" width="5" height="6" rx="0.5" />
    <rect x="4" y="9" width="16" height="3.5" rx="0.8" />
    <line x1="2" y1="12.5" x2="22" y2="12.5" />
    <path d="M7 12.5v7.5l1.2 1.5 1.2-1.5v-7.5" />
    <path d="M14.6 12.5v7.5l1.2 1.5 1.2-1.5v-7.5" />`,
  "pavement-layers": `
    <path d="M3 8l9-3 9 3" />
    <path d="M3 12l9-3 9 3" />
    <path d="M3 16l9-3 9 3" />
    <path d="M3 20h18" />
    <line x1="12" y1="5" x2="12" y2="9" />
    <circle cx="8" cy="13.5" r="0.7" fill="currentColor" />
    <circle cx="16" cy="13.5" r="0.7" fill="currentColor" />`,
  "ground-improvement": `
    <line x1="2" y1="6" x2="22" y2="6" />
    <path d="M12 2v3.5m0 0l-2-2m2 2l2-2" />
    <rect x="5" y="6" width="3" height="14" rx="1" />
    <rect x="10.5" y="6" width="3" height="14" rx="1" />
    <rect x="16" y="6" width="3" height="14" rx="1" />
    <line x1="2" y1="20" x2="22" y2="20" />`,
  "utm-testing": `
    <rect x="4" y="3" width="16" height="2.5" rx="0.5" />
    <line x1="6" y1="5.5" x2="6" y2="18.5" />
    <line x1="18" y1="5.5" x2="18" y2="18.5" />
    <rect x="3" y="18.5" width="18" height="2.5" rx="0.5" />
    <path d="M12 5.5v3.5m0 0l-1.5-1.5m1.5 1.5l1.5-1.5" />
    <rect x="9" y="11" width="6" height="7.5" rx="0.6" />`
};

function courseSvg(iconKey, size = 26) {
  const paths = COURSE_SVG_PATHS[iconKey] || COURSE_SVG_PATHS["soil-strata"];
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
}

const PADLET_SVG = `
  <svg width="22" height="22" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M50 10 L34 46 L50 54 Z" fill="#4ADE80" stroke="#0F172A" stroke-width="4" stroke-linejoin="round"/>
    <path d="M50 10 L66 46 L50 54 Z" fill="#FACC15" stroke="#0F172A" stroke-width="4" stroke-linejoin="round"/>
    <path d="M34 46 L10 30 L24 58 L50 54 Z" fill="#38BDF8" stroke="#0F172A" stroke-width="4" stroke-linejoin="round"/>
    <path d="M66 46 L90 42 L84 52 L92 56 L76 62 L50 54 Z" fill="#FB7185" stroke="#0F172A" stroke-width="4" stroke-linejoin="round"/>
    <path d="M32 56 L50 54 L50 86 L28 74 Z" fill="#A855F7" stroke="#0F172A" stroke-width="4" stroke-linejoin="round"/>
    <path d="M68 56 L50 54 L50 86 L72 74 Z" fill="#FB923C" stroke="#0F172A" stroke-width="4" stroke-linejoin="round"/>
  </svg>`;

const MATERIAL_TYPE_ICONS = {
  "Virtual Lab": "flask-conical",
  "Tool": "calculator",
  "Lecture Notes": "file-text",
  "Video": "circle-play",
  "Padlet": null
};

function materialIcon(item, size = 20) {
  if (item.type === "Padlet") return PADLET_SVG;
  return icon(MATERIAL_TYPE_ICONS[item.type] || "file-text", size);
}

/** สื่อที่แสดงบนเว็บ — Padlet ที่ยังไม่มีลิงก์ ("#") จะถูกซ่อนทั้งหมด (สื่ออื่นขึ้นป้าย "เร็ว ๆ นี้") */
function isVisibleMaterial(m) {
  return !(m.type === "Padlet" && !isReady(m.url));
}

/** ห้องเรียนออนไลน์ (Padlet): role "media" = คลังสื่อ, "assignment" = กระดานส่งงาน */
const PADLET_ROLES = {
  media: { kind: "คลังสื่อและกรณีศึกษา", short: "คลังสื่อ", verbs: "อ่าน • ดู • ค้นคว้า", icon: "book-open", btn: "เข้าดูคลังสื่อ" },
  assignment: { kind: "กระดานส่งงาน", short: "ส่งงาน", verbs: "โพสต์งาน • แนบไฟล์ • ติดตามผล", icon: "upload", btn: "ไปส่งงาน" }
};
function padletRole(m) {
  return m.role === "assignment" ? "assignment" : "media";
}
/** Padlet ที่พร้อมใช้ของรายวิชา เรียงคลังสื่อก่อนกระดานส่งงาน */
function coursePadlets(courseId) {
  return MATERIALS_DATA
    .filter(m => m.courseId === courseId && m.type === "Padlet" && isReady(m.url))
    .sort((a, b) => (padletRole(a) === "assignment") - (padletRole(b) === "assignment"));
}

/** แบบทดสอบก่อน/หลังเรียนของรายวิชา — คืนเฉพาะรายการที่มีลิงก์จริง */
function courseQuizzes(course) {
  return [
    { key: "pre", url: course.preTest, title: "แบบทดสอบก่อนเรียน", en: "Pre-test",
      hint: "ทำก่อนเริ่มเรียน เพื่อประเมินความรู้พื้นฐาน", icon: "clipboard-pen" },
    { key: "post", url: course.postTest, title: "แบบทดสอบหลังเรียน", en: "Post-test",
      hint: "ทำหลังเรียนจบ เพื่อวัดผลสัมฤทธิ์การเรียนรู้", icon: "clipboard-check" }
  ].filter(q => isReady(q.url));
}

/** แอปแบบทดสอบรวม (Pre + Post ในแอปเดียว) — คืน null ถ้ายังไม่ใส่ลิงก์ */
function courseQuizApp(course) {
  const app = course.quizApp;
  if (!app || !isReady(app.url)) return null;
  return {
    url: app.url,
    title: app.title || "แบบทดสอบ Pre-test & Post-test",
    hint: app.hint || "ทำแบบทดสอบก่อนและหลังปฏิบัติการ"
  };
}

/** บอกชื่อแพลตฟอร์มจากลิงก์ (แสดงเป็นป้ายบนการ์ด) */
function quizPlatform(url) {
  const u = String(url).toLowerCase();
  if (u.includes("script.google.com")) return "แอปแบบทดสอบ (Google Apps Script)";
  if (u.includes("forms.gle") || u.includes("docs.google.com/forms")) return "Google Forms";
  if (u.includes("forms.office.com") || u.includes("forms.microsoft.com")) return "Microsoft Forms";
  if (u.includes("kahoot")) return "Kahoot!";
  if (u.includes("quizizz") || u.includes("wayground")) return "Quizizz";
  if (u.includes("classroom.google.com")) return "Google Classroom";
  return "แบบทดสอบออนไลน์";
}

/** โหลดโลโก้ล่วงหน้า แสดงเฉพาะไฟล์ที่มีอยู่จริง (ไฟล์เสีย/ว่างจะถูกซ่อนอัตโนมัติ) */
function renderLogos(containerId) {
  const logoList = (typeof PROFILE_DATA !== "undefined" && PROFILE_DATA.logos) || [];
  const cardEl = document.getElementById(containerId);
  if (!cardEl || logoList.length === 0) return;

  Promise.all(logoList.map(item => new Promise(resolve => {
    const img = new Image();
    img.onload = () => resolve(img.naturalWidth > 1 ? item : null);
    img.onerror = () => resolve(null);
    img.src = item.src;
  }))).then(results => {
    const valid = results.filter(Boolean);
    if (valid.length === 0) return;
    cardEl.innerHTML = valid.map((logo, i) => `
      ${i > 0 ? '<span class="logo-divider" aria-hidden="true"></span>' : ""}
      <img src="${esc(logo.src)}" alt="${esc(logo.name)}" title="${esc(logo.name)}" />
    `).join("");
    cardEl.classList.add("visible");
  });
}

function initBackToTop() {
  const btn = document.getElementById("back-to-top");
  if (!btn) return;
  const toggle = () => btn.classList.toggle("show", window.scrollY > 320);
  window.addEventListener("scroll", toggle, { passive: true });
  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  toggle();
}

function setYear() {
  document.querySelectorAll("[data-year]").forEach(el => (el.textContent = new Date().getFullYear() + 543));
}
