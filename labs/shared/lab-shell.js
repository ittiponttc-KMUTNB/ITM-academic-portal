// ============================================================================
// Lab Shell — โค้ดกลางของ Virtual Lab ทุกตัว (KMUTNB Academic Portal)
//
// วิธีใช้ (วางก่อน </body> ของไฟล์ lab):
//   <script src="shared/lab-shell.js?v=1" data-course="soil-mechanics-lab"></script>
//   data-course = id รายวิชาใน data.js (ใช้ทำปุ่ม "กลับหน้ารายวิชา")
//
// สิ่งที่ได้:
//   1) แถบนำทางด้านบน: กลับหน้ารายวิชา / หน้าหลัก (ใส่ให้อัตโนมัติ)
//   2) ฟังก์ชันช่วยสำหรับ lab ใหม่ (เรียกผ่าน LabShell.xxx):
//      LabShell.rand(min, max, dp)            สุ่มตัวเลขทศนิยม dp ตำแหน่ง
//      LabShell.round(x, dp)                  ปัดเศษ
//      LabShell.checkAnswer(input, expected, tolPct)  ตรวจช่องคำตอบ (ยอมคลาดเคลื่อน tolPct %)
//      LabShell.checkAll(container, scoreEl)  ตรวจทุกช่อง .lab-answer ที่มี data-answer แล้วแสดงคะแนน
//      LabShell.clearAnswers(container)       ล้างสีและคำตอบทั้งหมด
// คะแนนในหน้า lab ใช้เพื่อฝึกเท่านั้น ไม่มีการบันทึกหรือส่งข้อมูลออกนอกเบราว์เซอร์
// ============================================================================
(function () {
  "use strict";

  const script = document.currentScript;
  const courseId = (script && script.dataset.course) || "";
  const portal = (script && script.dataset.portal) || "../";

  const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>';
  const HOME = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/></svg>';

  function addBar() {
    if (document.querySelector(".ls-bar")) return;
    const courseUrl = courseId
      ? `${portal}course.html?id=${encodeURIComponent(courseId)}`
      : `${portal}index.html#courses`;
    const bar = document.createElement("nav");
    bar.className = "ls-bar";
    bar.setAttribute("aria-label", "นำทางกลับเว็บรายวิชา");
    bar.innerHTML = `
      <span class="ls-links">
        <a href="${courseUrl}">${ARROW} กลับหน้ารายวิชา</a>
        <a href="${portal}index.html">${HOME} หน้าหลัก</a>
      </span>
      <span class="ls-label">Virtual Lab • ภาควิชาครุศาสตร์โยธา มจพ.</span>`;
    document.body.insertBefore(bar, document.body.firstChild);
  }

  function round(x, dp = 2) {
    const f = Math.pow(10, dp);
    return Math.round(x * f) / f;
  }

  function rand(min, max, dp = 2) {
    return round(min + Math.random() * (max - min), dp);
  }

  function checkAnswer(input, expected, tolPct = 1) {
    const raw = String(input.value).trim().replace(/,/g, "");
    const val = raw === "" ? NaN : Number(raw);
    const tol = Math.max(Math.abs(expected) * tolPct / 100, 1e-9);
    const ok = Number.isFinite(val) && Math.abs(val - expected) <= tol;
    input.classList.toggle("is-correct", ok);
    input.classList.toggle("is-wrong", !ok);
    input.setAttribute("aria-invalid", ok ? "false" : "true");
    input.title = ok ? "ถูกต้อง" : `ยังไม่ถูกต้อง (คำตอบที่ยอมรับ ±${tolPct}%)`;
    return ok;
  }

  function checkAll(container, scoreEl) {
    const inputs = Array.from(container.querySelectorAll(".lab-answer[data-answer]"));
    let correct = 0;
    inputs.forEach(inp => {
      const tol = inp.dataset.tol ? Number(inp.dataset.tol) : 1;
      if (checkAnswer(inp, Number(inp.dataset.answer), tol)) correct++;
    });
    if (scoreEl) {
      const pct = inputs.length ? Math.round(correct / inputs.length * 100) : 0;
      scoreEl.textContent = `ถูก ${correct} / ${inputs.length} ช่อง (${pct}%)`;
      scoreEl.classList.toggle("all-ok", inputs.length > 0 && correct === inputs.length);
      scoreEl.hidden = false;
    }
    return { correct, total: inputs.length };
  }

  function clearAnswers(container) {
    container.querySelectorAll(".lab-answer").forEach(inp => {
      inp.value = "";
      inp.classList.remove("is-correct", "is-wrong");
      inp.removeAttribute("aria-invalid");
      inp.title = "";
    });
  }

  window.LabShell = { rand, round, checkAnswer, checkAll, clearAnswers, courseId };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", addBar);
  } else {
    addBar();
  }
})();
