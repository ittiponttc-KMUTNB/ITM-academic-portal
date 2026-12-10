// ดึงรายการผลงานของอาจารย์จาก OpenAlex (ผูกด้วย ORCID) แล้วเขียน publications-auto.js
// รันโดย GitHub Actions (.github/workflows/update-publications.yml) เดือนละครั้ง หรือกดรันเอง
// รันในเครื่อง: node scripts/update-publications.mjs
// ไฟล์จะถูกเขียนใหม่เฉพาะเมื่อรายการเปลี่ยน (ไม่มีอะไรใหม่ = ไม่มี commit)
// ค่าที่อาจารย์ตรวจเองอยู่ใน data.js (RESEARCH_DATA ชนะเสมอ, RESEARCH_HIDE ใช้ซ่อน) — ไฟล์นี้ไม่แตะ data.js
import { readFileSync, writeFileSync, existsSync } from "node:fs";

const ORCID = "0000-0001-5353-3511";
const OUT = new URL("../publications-auto.js", import.meta.url);
const API = `https://api.openalex.org/works?filter=author.orcid:${ORCID}&per-page=200`;

// ชนิดที่นับเป็นผลงานตีพิมพ์ (ตัด supplementary-materials, dataset, preprint, study-registration ฯลฯ)
const KEEP_TYPES = new Set(["article", "conference-paper", "review", "book-chapter", "book", "letter"]);

// หมวดหมู่จากคำในชื่อเรื่อง (เรียงตามลำดับความสำคัญ) — แก้ทีหลังได้โดยใส่เรื่องนั้นใน RESEARCH_DATA
const CATS = [
  ["Pavement Engineering", /pavement|road|asphalt|toll|traffic|highway|ถนน|ผิวทาง/i],
  ["Geotechnical Engineering", /pipe jacking|excavation|pile|foundation|slope|tunnel|ฐานราก|เสาเข็ม/i],
  ["Ground Improvement", /clay|stabili[sz]|geopolymer|kaolin|lime|soil cement|column|lateritic|ground improvement|ดินเหนียว|ปรับปรุงดิน/i],
  ["Civil Materials", /concrete|cement|mortar|particleboard|board|ash|fiber|fibre|aggregate|คอนกรีต|ซีเมนต์|มอร์ตาร์/i],
  ["Engineering Education", /education|undergraduate|student|teaching|competition|การศึกษา|นักศึกษา/i],
  ["Construction Management", /BIM|quantity take-off|cost estimation|construction management/i]
];
const catOf = t => (CATS.find(([, re]) => re.test(t)) || ["Civil Engineering"])[0];

const titleCase = t => /[A-Z]/.test(t) && t === t.toUpperCase()
  ? t.toLowerCase().replace(/(^|[\s(\-–])([a-z])/g, (m, a, b) => a + b.toUpperCase())
    .replace(/\b(Of|And|In|On|For|With|As|The|A|An|To|By|At|From)\b/g, (w, _x, i) => i === 0 ? w : w.toLowerCase())
  : t;

function venueOf(w) {
  const src = w.primary_location?.source?.display_name || "";
  const b = w.biblio || {};
  let v = src;
  if (b.volume) v += ` ${b.volume}${b.issue ? `(${b.issue})` : ""}`;
  if (b.first_page) v += `${b.volume ? "," : ""} ${b.first_page}${b.last_page && b.last_page !== b.first_page ? `–${b.last_page}` : ""}`;
  return v.trim();
}

// PDF ที่เปิดอ่านฟรี — เอาเฉพาะฉบับตีพิมพ์/ฉบับยอมรับแล้ว ไม่เอาต้นฉบับก่อนตรวจ (preprint)
function pdfOf(w) {
  const locs = [w.best_oa_location, ...(w.locations || [])].filter(Boolean);
  const l = locs.find(x => x.pdf_url && x.version !== "submittedVersion");
  return l ? l.pdf_url : "";
}

const res = await fetch(API, { headers: { "User-Agent": "ITM-academic-portal publications updater" } });
if (!res.ok) throw new Error(`OpenAlex ${res.status}`);
const data = await res.json();

const works = data.results
  .filter(w => KEEP_TYPES.has(w.type) && w.title && w.publication_year)
  .map(w => {
    const title = titleCase(w.title.trim());
    return {
      id: w.id.replace("https://openalex.org/", ""),
      doi: (w.doi || "").replace("https://doi.org/", "").toLowerCase(),
      year: String(w.publication_year),
      type: w.type,
      category: catOf(title),
      title,
      authors: w.authorships.map(a => a.author?.display_name).filter(Boolean).join(", "),
      venue: venueOf(w),
      pdfUrl: pdfOf(w),
      doiUrl: w.doi || w.primary_location?.landing_page_url || "",
      citations: w.cited_by_count || 0
    };
  })
  .sort((a, b) => b.year - a.year || a.title.localeCompare(b.title));

if (works.length === 0) throw new Error("OpenAlex คืนรายการว่าง — ไม่เขียนทับไฟล์เดิม");

// เทียบกับไฟล์เดิม: ถ้ารายการเหมือนเดิมทุกตัว ไม่ต้องเขียน (วันที่อัปเดตจะได้ไม่ทำให้เกิด commit เปล่า)
const PREFIX = "const RESEARCH_AUTO = ";
if (existsSync(OUT)) {
  const old = readFileSync(OUT, "utf8");
  const i = old.indexOf(PREFIX);
  try {
    const prev = JSON.parse(old.slice(i + PREFIX.length).trim().replace(/;\s*$/, ""));
    if (JSON.stringify(prev.works) === JSON.stringify(works)) { console.log(`ไม่มีอะไรเปลี่ยน (${works.length} รายการ)`); process.exit(0); }
  } catch { /* ไฟล์เดิมอ่านไม่ได้ → เขียนใหม่ */ }
}

const out = {
  source: "OpenAlex",
  orcid: ORCID,
  updated: new Date().toISOString().slice(0, 10),
  works
};
writeFileSync(OUT,
  "// สร้างอัตโนมัติโดย scripts/update-publications.mjs (GitHub Actions เดือนละครั้ง) — ห้ามแก้ไฟล์นี้เอง\n" +
  "// แก้ชื่อเรื่อง/หมวด/PDF ให้ใส่เรื่องนั้นใน RESEARCH_DATA (data.js) ; ไม่อยากแสดงเรื่องไหนให้ใส่ใน RESEARCH_HIDE\n" +
  PREFIX + JSON.stringify(out, null, 2) + ";\n");
console.log(`เขียน publications-auto.js แล้ว (${works.length} รายการ)`);
