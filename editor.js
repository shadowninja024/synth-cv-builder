const DRAFT_STORAGE_KEY = "synthcv.draft.v3";
const SHEET_W = 794;
const SHEET_H = 1123;

const templatesView = document.getElementById("templatesView");
const editorView = document.getElementById("editorView");
const stepTemplatesBtn = document.getElementById("stepTemplatesBtn");
const stepEditorBtn = document.getElementById("stepEditorBtn");
const editorTopActions = document.getElementById("editorTopActions");
const undoBtn = document.getElementById("undoBtn");
const resetTemplateBtn = document.getElementById("resetTemplateBtn");
const backToTemplatesBtn = document.getElementById("backToTemplatesBtn");
const printResumeBtn = document.getElementById("printResumeBtn");

const templateGrid = document.getElementById("templateGrid");
const templateSearch = document.getElementById("templateSearch");
const categoryFilter = document.getElementById("categoryFilter");

const canvasArea = document.getElementById("canvasArea");
const sheetScaleBox = document.getElementById("sheetScaleBox");
const cvSheet = document.getElementById("cvSheet");

const addHeadingBtn = document.getElementById("addHeadingBtn");
const addTextBtn = document.getElementById("addTextBtn");
const addDividerBtn = document.getElementById("addDividerBtn");
const photoInput = document.getElementById("photoInput");
const pageBgColor = document.getElementById("pageBgColor");
const snapGridToggle = document.getElementById("snapGridToggle");

const selectionHint = document.getElementById("selectionHint");
const itemControls = document.getElementById("itemControls");
const sizeControlRow = document.getElementById("sizeControlRow");
const fontSizeRange = document.getElementById("fontSizeRange");
const itemColorInput = document.getElementById("itemColorInput");
const duplicateItemBtn = document.getElementById("duplicateItemBtn");
const bringFrontBtn = document.getElementById("bringFrontBtn");
const photoShapeBtn = document.getElementById("photoShapeBtn");
const deleteItemBtn = document.getElementById("deleteItemBtn");

let selectedBlockEl = null;
let currentTemplateId = CV_TEMPLATES[0].id;
let undoStack = [];
let zCounter = 5;
let currentScale = 1;

/* Fit A4 sheet cleanly to desktop & mobile screens */
function updateSheetScale() {
  const availW = Math.max(260, canvasArea.clientWidth - 24);
  currentScale = Math.min(1, availW / SHEET_W);
  cvSheet.style.transform = `scale(${currentScale})`;
  sheetScaleBox.style.width = `${Math.round(SHEET_W * currentScale)}px`;
  sheetScaleBox.style.height = `${Math.round(SHEET_H * currentScale)}px`;
}

window.addEventListener("resize", updateSheetScale);

/* Navigation */
function showPage(page) {
  if (page === "templates") {
    templatesView.classList.remove("hidden");
    editorView.classList.add("hidden");
    stepTemplatesBtn.classList.add("active");
    stepEditorBtn.classList.remove("active");
    editorTopActions.style.display = "none";
  } else {
    templatesView.classList.add("hidden");
    editorView.classList.remove("hidden");
    stepTemplatesBtn.classList.remove("active");
    stepEditorBtn.classList.add("active");
    editorTopActions.style.display = "flex";
    requestAnimationFrame(updateSheetScale);
  }
}

stepTemplatesBtn.addEventListener("click", () => showPage("templates"));
stepEditorBtn.addEventListener("click", () => showPage("editor"));
backToTemplatesBtn.addEventListener("click", () => showPage("templates"));
printResumeBtn.addEventListener("click", () => {
  clearSelection();
  window.print();
});

/* Serialize & Restore */
function serializeSheet() {
  const blocks = [...cvSheet.querySelectorAll(".cv-block")].map((el) => {
    const editable = el.querySelector(".cv-editable");
    const img = el.querySelector("img");
    return {
      type: el.dataset.type,
      x: parseFloat(el.style.left) || 0,
      y: parseFloat(el.style.top) || 0,
      width: parseFloat(el.style.width) || el.offsetWidth,
      height: parseFloat(el.style.height) || el.offsetHeight,
      fontSize: parseInt(el.dataset.fontSize || "15", 10),
      color: el.dataset.color || "#111827",
      text: editable ? editable.textContent : "",
      src: img ? img.src : "",
      circle: el.classList.contains("circle"),
      zIndex: parseInt(el.style.zIndex || "1", 10)
    };
  });

  return {
    templateId: currentTemplateId,
    bg: cvSheet.style.backgroundColor || "#ffffff",
    ink: cvSheet.style.color || "#111827",
    fontFamily: cvSheet.style.fontFamily || "",
    blocks
  };
}

function recordUndoSnapshot() {
  undoStack.push(JSON.stringify(serializeSheet()));
  if (undoStack.length > 25) undoStack.shift();
}

function saveDraft() {
  try {
    localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(serializeSheet()));
  } catch (_) {}
}

function restoreState(state, pushUndo = false) {
  if (pushUndo) recordUndoSnapshot();
  currentTemplateId = state.templateId || currentTemplateId;
  cvSheet.innerHTML = "";
  cvSheet.style.backgroundColor = state.bg || "#ffffff";
  cvSheet.style.color = state.ink || "#111827";
  if (state.fontFamily) cvSheet.style.fontFamily = state.fontFamily;
  pageBgColor.value = rgbToHex(state.bg || "#ffffff");
  clearSelection();

  (state.blocks || []).forEach((b) => {
    const block = createBlock(b);
    if (b.zIndex) block.style.zIndex = b.zIndex;
    if (b.circle) block.classList.add("circle");
  });
  saveDraft();
}

undoBtn.addEventListener("click", () => {
  const prev = undoStack.pop();
  if (!prev) return;
  restoreState(JSON.parse(prev), false);
});

resetTemplateBtn.addEventListener("click", () => {
  const tpl = CV_TEMPLATES.find((t) => t.id === currentTemplateId) || CV_TEMPLATES[0];
  recordUndoSnapshot();
  loadTemplateIntoEditor(tpl);
});

/* Render 100 Templates */
function renderTemplates() {
  const query = templateSearch.value.trim().toLowerCase();
  const cat = categoryFilter.value;

  const filtered = CV_TEMPLATES.filter((tpl) => {
    const matchesCat = cat === "all" || tpl.category === cat;
    const matchesQuery =
      !query ||
      tpl.name.toLowerCase().includes(query) ||
      tpl.category.toLowerCase().includes(query) ||
      `#${tpl.number}`.includes(query);
    return matchesCat && matchesQuery;
  });

  templateGrid.innerHTML = filtered
    .map(
      (tpl) => `
      <div class="template-card">
        <div class="mini-preview" style="background:${tpl.bg}; color:${tpl.ink}; font-family:${tpl.fontFamily};">
          <div class="mini-accent-bar" style="background:${tpl.accent};"></div>
          <div class="mini-name">Your Full Name</div>
          <div class="mini-role" style="color:${tpl.accent};">Role • Experience • Skills</div>
          <div class="mini-line"></div>
          <div class="mini-line short"></div>
          <div class="mini-line"></div>
          <div class="mini-line short"></div>
        </div>
        <div class="template-meta">
          <div>
            <div class="template-title">#${tpl.number} ${tpl.name}</div>
            <div class="template-cat">${tpl.category}</div>
          </div>
          <button class="btn btn-primary small-btn use-tpl-btn" data-id="${tpl.id}" type="button">Use</button>
        </div>
      </div>
    `
    )
    .join("");

  document.querySelectorAll(".use-tpl-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tpl = CV_TEMPLATES.find((item) => item.id === btn.dataset.id);
      if (tpl) {
        recordUndoSnapshot();
        loadTemplateIntoEditor(tpl);
        showPage("editor");
      }
    });
  });
}

templateSearch.addEventListener("input", renderTemplates);
categoryFilter.addEventListener("change", renderTemplates);

function loadTemplateIntoEditor(tpl) {
  currentTemplateId = tpl.id;
  restoreState(
    {
      templateId: tpl.id,
      bg: tpl.bg,
      ink: tpl.ink,
      fontFamily: tpl.fontFamily,
      blocks: tpl.blocks
    },
    false
  );
}

/* Selection & Item Controls */
function clearSelection() {
  if (selectedBlockEl) {
    selectedBlockEl.classList.remove("selected");
  }
  selectedBlockEl = null;
  itemControls.style.display = "none";
  selectionHint.style.display = "block";
}

function selectBlock(el) {
  if (selectedBlockEl && selectedBlockEl !== el) {
    selectedBlockEl.classList.remove("selected");
  }
  selectedBlockEl = el;
  el.classList.add("selected");

  selectionHint.style.display = "none";
  itemControls.style.display = "flex";

  const type = el.dataset.type;
  sizeControlRow.style.display = type === "heading" || type === "text" ? "flex" : "none";
  photoShapeBtn.style.display = type === "photo" ? "inline-block" : "none";

  fontSizeRange.value = parseInt(el.dataset.fontSize || "15", 10);
  itemColorInput.value = rgbToHex(el.dataset.color || "#111827");
}

function rgbToHex(color) {
  if (/^#[0-9a-f]{6}$/i.test(color)) return color;
  const match = color.match(/\d+/g);
  if (!match || match.length < 3) return "#111827";
  return (
    "#" +
    match
      .slice(0, 3)
      .map((n) => parseInt(n, 10).toString(16).padStart(2, "0"))
      .join("")
  );
}

cvSheet.addEventListener("pointerdown", (e) => {
  if (e.target === cvSheet) {
    clearSelection();
  }
});

fontSizeRange.addEventListener("input", () => {
  if (!selectedBlockEl) return;
  const size = parseInt(fontSizeRange.value, 10);
  selectedBlockEl.dataset.fontSize = size;
  const editable = selectedBlockEl.querySelector(".cv-editable");
  if (editable) editable.style.fontSize = `${size}px`;
  saveDraft();
});

itemColorInput.addEventListener("input", () => {
  if (!selectedBlockEl) return;
  const col = itemColorInput.value;
  selectedBlockEl.dataset.color = col;
  const editable = selectedBlockEl.querySelector(".cv-editable");
  if (editable) editable.style.color = col;
  const line = selectedBlockEl.querySelector(".cv-divider-line");
  if (line) line.style.background = col;
  saveDraft();
});

duplicateItemBtn.addEventListener("click", () => {
  if (!selectedBlockEl) return;
  recordUndoSnapshot();
  const editable = selectedBlockEl.querySelector(".cv-editable");
  const img = selectedBlockEl.querySelector("img");
  const copy = createBlock({
    type: selectedBlockEl.dataset.type,
    x: Math.min(SHEET_W - 140, (parseFloat(selectedBlockEl.style.left) || 0) + 18),
    y: Math.min(SHEET_H - 60, (parseFloat(selectedBlockEl.style.top) || 0) + 18),
    width: parseFloat(selectedBlockEl.style.width) || selectedBlockEl.offsetWidth,
    height: parseFloat(selectedBlockEl.style.height) || selectedBlockEl.offsetHeight,
    fontSize: parseInt(selectedBlockEl.dataset.fontSize || "15", 10),
    color: selectedBlockEl.dataset.color || "#111827",
    text: editable ? editable.textContent : "",
    src: img ? img.src : ""
  });
  if (selectedBlockEl.classList.contains("circle")) copy.classList.add("circle");
  selectBlock(copy);
  saveDraft();
});

bringFrontBtn.addEventListener("click", () => {
  if (!selectedBlockEl) return;
  zCounter += 1;
  selectedBlockEl.style.zIndex = zCounter;
  saveDraft();
});

photoShapeBtn.addEventListener("click", () => {
  if (!selectedBlockEl || selectedBlockEl.dataset.type !== "photo") return;
  recordUndoSnapshot();
  selectedBlockEl.classList.toggle("circle");
  saveDraft();
});

deleteItemBtn.addEventListener("click", () => {
  if (!selectedBlockEl) return;
  recordUndoSnapshot();
  selectedBlockEl.remove();
  clearSelection();
  saveDraft();
});

function snapVal(val) {
  if (!snapGridToggle.checked) return val;
  return Math.round(val / 10) * 10;
}

/* Pointer Drag + Resize (Works on both Touch & Mouse, accounting for sheet scale) */
function createBlock({ type, x = 60, y = 80, width = 320, height = 60, fontSize = 15, color = "#111827", text = "", src = "" }) {
  const safeW = Math.max(120, Math.min(SHEET_W - 20, width));
  const block = document.createElement("div");
  block.className = "cv-block";
  block.dataset.type = type;
  block.dataset.fontSize = fontSize;
  block.dataset.color = color;

  block.style.left = `${x}px`;
  block.style.top = `${y}px`;
  block.style.width = `${safeW}px`;

  if (type === "photo") {
    block.classList.add("cv-photo-wrap");
    block.style.height = `${Math.max(70, height)}px`;
    const img = document.createElement("img");
    img.src = src;
    img.alt = "Resume photo";
    block.appendChild(img);
  } else if (type === "divider") {
    block.classList.add("cv-divider-wrap");
    const line = document.createElement("div");
    line.className = "cv-divider-line";
    line.style.background = color;
    block.appendChild(line);
  } else {
    const editable = document.createElement("div");
    editable.className = `cv-editable ${type === "heading" ? "cv-heading" : "cv-text"}`;
    editable.contentEditable = "true";
    editable.style.fontSize = `${fontSize}px`;
    editable.style.color = color;
    editable.textContent = text;
    editable.addEventListener("input", saveDraft);
    block.appendChild(editable);
  }

  const handle = document.createElement("div");
  handle.className = "resize-handle";
  handle.title = "Drag to resize";
  block.appendChild(handle);

  block.addEventListener("pointerdown", (e) => {
    if (e.target === handle) return;
    selectBlock(block);

    // If tapping/clicking inside already-focused text, let user type without dragging
    if (e.target.classList.contains("cv-editable") && document.activeElement === e.target) {
      return;
    }

    const startX = e.clientX;
    const startY = e.clientY;
    const origX = parseFloat(block.style.left) || 0;
    const origY = parseFloat(block.style.top) || 0;
    let moved = false;
    let snapshotTaken = false;

    function onPointerMove(moveEvent) {
      const dx = (moveEvent.clientX - startX) / currentScale;
      const dy = (moveEvent.clientY - startY) / currentScale;

      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
        if (!snapshotTaken) {
          recordUndoSnapshot();
          snapshotTaken = true;
        }
        moved = true;
        block.classList.add("dragging");
      }

      if (moved) {
        const maxX = Math.max(0, SHEET_W - block.offsetWidth);
        const maxY = Math.max(0, SHEET_H - block.offsetHeight);
        const nextX = snapVal(Math.max(0, Math.min(maxX, origX + dx)));
        const nextY = snapVal(Math.max(0, Math.min(maxY, origY + dy)));
        block.style.left = `${nextX}px`;
        block.style.top = `${nextY}px`;
      }
    }

    function onPointerUp() {
      block.classList.remove("dragging");
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      if (moved) saveDraft();
    }

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
  });

  handle.addEventListener("pointerdown", (e) => {
    e.stopPropagation();
    selectBlock(block);
    recordUndoSnapshot();

    const startX = e.clientX;
    const startY = e.clientY;
    const origW = parseFloat(block.style.width) || block.offsetWidth;
    const origH = parseFloat(block.style.height) || block.offsetHeight;

    function onResizeMove(moveEvent) {
      const dx = (moveEvent.clientX - startX) / currentScale;
      const dy = (moveEvent.clientY - startY) / currentScale;
      const newW = snapVal(Math.max(120, Math.min(SHEET_W - (parseFloat(block.style.left) || 0), origW + dx)));
      block.style.width = `${newW}px`;
      if (type === "photo") {
        const newH = snapVal(Math.max(70, origH + dy));
        block.style.height = `${newH}px`;
      }
    }

    function onResizeUp() {
      window.removeEventListener("pointermove", onResizeMove);
      window.removeEventListener("pointerup", onResizeUp);
      saveDraft();
    }

    window.addEventListener("pointermove", onResizeMove);
    window.addEventListener("pointerup", onResizeUp);
  });

  cvSheet.appendChild(block);
  return block;
}

/* Add Blocks & Page Color */
addHeadingBtn.addEventListener("click", () => {
  recordUndoSnapshot();
  const b = createBlock({
    type: "heading",
    x: 50,
    y: 150,
    width: 360,
    fontSize: 20,
    color: "#111827",
    text: "New Section Heading"
  });
  selectBlock(b);
  saveDraft();
});

addTextBtn.addEventListener("click", () => {
  recordUndoSnapshot();
  const b = createBlock({
    type: "text",
    x: 50,
    y: 200,
    width: 480,
    fontSize: 14,
    color: "#1f2937",
    text: "Tap or click here to type your text or bullet points..."
  });
  selectBlock(b);
  saveDraft();
});

addDividerBtn.addEventListener("click", () => {
  recordUndoSnapshot();
  const b = createBlock({
    type: "divider",
    x: 48,
    y: 270,
    width: 696,
    color: "#334155"
  });
  selectBlock(b);
  saveDraft();
});

photoInput.addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    recordUndoSnapshot();
    const photoBlock = createBlock({
      type: "photo",
      x: 620,
      y: 44,
      width: 115,
      height: 115,
      src: reader.result
    });
    selectBlock(photoBlock);
    saveDraft();
  };
  reader.readAsDataURL(file);
  photoInput.value = "";
});

function setPageBackground(hex) {
  recordUndoSnapshot();
  cvSheet.style.backgroundColor = hex;
  pageBgColor.value = hex;
  saveDraft();
}

pageBgColor.addEventListener("change", () => setPageBackground(pageBgColor.value));

document.querySelectorAll(".swatch").forEach((btn) => {
  btn.addEventListener("click", () => setPageBackground(btn.dataset.bg));
});

/* Initialize */
renderTemplates();
const savedDraft = localStorage.getItem(DRAFT_STORAGE_KEY);
if (savedDraft) {
  try {
    restoreState(JSON.parse(savedDraft), false);
  } catch (_) {
    loadTemplateIntoEditor(CV_TEMPLATES[0]);
  }
} else {
  loadTemplateIntoEditor(CV_TEMPLATES[0]);
}
updateSheetScale();
