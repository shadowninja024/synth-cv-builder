const DRAFT_STORAGE_KEY = "synthcv.draft.v8";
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
const zoomOutBtn = document.getElementById("zoomOutBtn");
const zoomResetBtn = document.getElementById("zoomResetBtn");
const zoomInBtn = document.getElementById("zoomInBtn");

const addHeadingBtn = document.getElementById("addHeadingBtn");
const addTextBtn = document.getElementById("addTextBtn");
const addDividerBtn = document.getElementById("addDividerBtn");
const addRectBtn = document.getElementById("addRectBtn");
const addRoundRectBtn = document.getElementById("addRoundRectBtn");
const addCircleBtn = document.getElementById("addCircleBtn");
const photoInput = document.getElementById("photoInput");

const pageBgColor = document.getElementById("pageBgColor");
const snapGridToggle = document.getElementById("snapGridToggle");

const selectionHint = document.getElementById("selectionHint");
const itemControls = document.getElementById("itemControls");

const fontControls = document.getElementById("fontControls");
const editTextModeBtn = document.getElementById("editTextModeBtn");
const fontFamilySelect = document.getElementById("fontFamilySelect");
const fontSizeRange = document.getElementById("fontSizeRange");
const fontSizeVal = document.getElementById("fontSizeVal");

const alignLeftBtn = document.getElementById("alignLeftBtn");
const alignCenterBtn = document.getElementById("alignCenterBtn");
const alignRightBtn = document.getElementById("alignRightBtn");
const alignJustifyBtn = document.getElementById("alignJustifyBtn");
const bulletListBtn = document.getElementById("bulletListBtn");
const numberListBtn = document.getElementById("numberListBtn");

const borderColorRow = document.getElementById("borderColorRow");
const borderColorLabel = document.getElementById("borderColorLabel");
const itemColorInput = document.getElementById("itemColorInput");

const shapeControls = document.getElementById("shapeControls");
const thicknessRange = document.getElementById("thicknessRange");
const thicknessVal = document.getElementById("thicknessVal");
const shapeFillInput = document.getElementById("shapeFillInput");
const noFillToggle = document.getElementById("noFillToggle");

const duplicateItemBtn = document.getElementById("duplicateItemBtn");
const bringFrontBtn = document.getElementById("bringFrontBtn");
const photoShapeBtn = document.getElementById("photoShapeBtn");
const deleteItemBtn = document.getElementById("deleteItemBtn");

let selectedBlockEl = null;
let currentTemplateId = CV_TEMPLATES[0].id;
let undoStack = [];
let zCounter = 5;
let currentScale = 1;
let userZoomBoost = 1;

// Sheet-level two-finger pinch zoom state when pinching empty sheet/canvas
const sheetPointers = new Map();
let sheetPinchStart = null;

function getFitScale() {
  const isMobile = window.innerWidth <= 820;
  const horizontalPad = isMobile ? 16 : 24;
  const availW = Math.max(240, canvasArea.clientWidth - horizontalPad);
  return Math.min(1, availW / SHEET_W);
}

function applySheetScale(scaleVal) {
  const fit = getFitScale();
  const minScale = Math.max(0.28, fit * 0.85);
  const maxScale = 1.65;
  currentScale = Math.max(minScale, Math.min(maxScale, scaleVal));
  userZoomBoost = currentScale / Math.max(0.01, fit);

  cvSheet.style.transform = `scale(${currentScale})`;
  sheetScaleBox.style.width = `${Math.round(SHEET_W * currentScale)}px`;
  sheetScaleBox.style.height = `${Math.round(SHEET_H * currentScale)}px`;

  if (zoomResetBtn) {
    zoomResetBtn.textContent = `${Math.round(currentScale * 100)}%`;
  }
}

function updateSheetScale() {
  const fit = getFitScale();
  applySheetScale(fit * userZoomBoost);
}

window.addEventListener("resize", updateSheetScale);

if (zoomOutBtn) {
  zoomOutBtn.addEventListener("click", () => applySheetScale(currentScale - 0.08));
}
if (zoomInBtn) {
  zoomInBtn.addEventListener("click", () => applySheetScale(currentScale + 0.08));
}
if (zoomResetBtn) {
  zoomResetBtn.addEventListener("click", () => {
    userZoomBoost = 1;
    applySheetScale(getFitScale());
  });
}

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

function rgbToHex(color) {
  if (!color || color === "transparent") return "#dbeafe";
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

/* Two-finger pinch zoom on empty sheet/canvas */
function distBetween(a, b) {
  return Math.hypot(b.x - a.x, b.y - a.y);
}

function handleSheetPinchDown(e) {
  if (e.target.closest(".cv-block")) return;
  sheetPointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (sheetPointers.size === 2) {
    const pts = [...sheetPointers.values()];
    sheetPinchStart = {
      dist: Math.max(20, distBetween(pts[0], pts[1])),
      scale: currentScale
    };
  }
}

function handleSheetPinchMove(e) {
  if (!sheetPointers.has(e.pointerId)) return;
  sheetPointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (sheetPointers.size === 2 && sheetPinchStart) {
    const pts = [...sheetPointers.values()];
    const nextDist = Math.max(20, distBetween(pts[0], pts[1]));
    applySheetScale(sheetPinchStart.scale * (nextDist / sheetPinchStart.dist));
  }
}

function handleSheetPinchUp(e) {
  sheetPointers.delete(e.pointerId);
  if (sheetPointers.size < 2) {
    sheetPinchStart = null;
  }
}

cvSheet.addEventListener("pointerdown", handleSheetPinchDown);
canvasArea.addEventListener("pointerdown", handleSheetPinchDown);
window.addEventListener("pointermove", handleSheetPinchMove);
window.addEventListener("pointerup", handleSheetPinchUp);
window.addEventListener("pointercancel", handleSheetPinchUp);

/* Save & Restore */
function serializeSheet() {
  const blocks = [...cvSheet.querySelectorAll(".cv-block")].map((el) => {
    const editable = el.querySelector(".cv-editable");
    const img = el.querySelector("img");
    return {
      type: el.dataset.type,
      shape: el.dataset.shape || "",
      x: parseFloat(el.style.left) || 0,
      y: parseFloat(el.style.top) || 0,
      width: parseFloat(el.style.width) || el.offsetWidth,
      height: parseFloat(el.style.height) || el.offsetHeight,
      fontSize: parseInt(el.dataset.fontSize || "15", 10),
      fontFamily: el.dataset.fontFamily || "inherit",
      textAlign: el.dataset.textAlign || "left",
      color: el.dataset.color || "#111827",
      fill: el.dataset.fill || "#dbeafe",
      noFill: el.dataset.noFill === "true",
      thickness: parseInt(el.dataset.thickness || "2", 10),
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

/* Template Gallery */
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

/* Selection & Inspector Controls */
function exitBlockTextEdit(block) {
  if (!block) return;
  block.classList.remove("editing-text");
  const editable = block.querySelector(".cv-editable");
  if (editable) {
    editable.contentEditable = "false";
    editable.blur();
  }
  editTextModeBtn.classList.remove("active-mode");
  editTextModeBtn.textContent = "Edit Text (Keyboard)";
}

function enterBlockTextEdit(block) {
  if (!block) return;
  const editable = block.querySelector(".cv-editable");
  if (!editable) return;
  block.classList.add("editing-text");
  editable.contentEditable = "true";
  editTextModeBtn.classList.add("active-mode");
  editTextModeBtn.textContent = "Done Typing";
  requestAnimationFrame(() => editable.focus());
}

function clearSelection() {
  if (selectedBlockEl) {
    selectedBlockEl.classList.remove("selected");
    exitBlockTextEdit(selectedBlockEl);
  }
  selectedBlockEl = null;
  itemControls.style.display = "none";
  selectionHint.style.display = "block";
}

function updateAlignButtons(align) {
  [
    [alignLeftBtn, "left"],
    [alignCenterBtn, "center"],
    [alignRightBtn, "right"],
    [alignJustifyBtn, "justify"]
  ].forEach(([btn, val]) => {
    btn.classList.toggle("active", align === val);
  });
}

function selectBlock(el) {
  if (selectedBlockEl && selectedBlockEl !== el) {
    selectedBlockEl.classList.remove("selected");
    exitBlockTextEdit(selectedBlockEl);
  }
  selectedBlockEl = el;
  el.classList.add("selected");

  selectionHint.style.display = "none";
  itemControls.style.display = "flex";

  const type = el.dataset.type;
  const isText = type === "heading" || type === "text";
  const isShape = type === "shape";
  const isPhoto = type === "photo";

  fontControls.style.display = isText ? "flex" : "none";
  shapeControls.style.display = isShape ? "flex" : "none";
  borderColorRow.style.display = isPhoto ? "none" : "flex";
  borderColorLabel.textContent = isShape ? "Border Color" : "Color";
  photoShapeBtn.style.display = isPhoto ? "inline-block" : "none";

  const size = parseInt(el.dataset.fontSize || "15", 10);
  fontSizeRange.value = Math.min(64, Math.max(11, size));
  fontSizeVal.textContent = `${size}px`;
  fontFamilySelect.value = el.dataset.fontFamily || "inherit";
  updateAlignButtons(el.dataset.textAlign || "left");

  itemColorInput.value = rgbToHex(el.dataset.color || "#111827");

  const thickness = parseInt(el.dataset.thickness || "2", 10);
  thicknessRange.value = thickness;
  thicknessVal.textContent = `${thickness}px`;

  shapeFillInput.value = rgbToHex(el.dataset.fill || "#dbeafe");
  noFillToggle.checked = el.dataset.noFill === "true";
}

editTextModeBtn.addEventListener("click", () => {
  if (!selectedBlockEl) return;
  if (selectedBlockEl.classList.contains("editing-text")) {
    exitBlockTextEdit(selectedBlockEl);
    saveDraft();
  } else {
    enterBlockTextEdit(selectedBlockEl);
  }
});

cvSheet.addEventListener("pointerdown", (e) => {
  if (e.target === cvSheet) {
    clearSelection();
  }
});

fontFamilySelect.addEventListener("change", () => {
  if (!selectedBlockEl) return;
  recordUndoSnapshot();
  const fam = fontFamilySelect.value;
  selectedBlockEl.dataset.fontFamily = fam;
  const editable = selectedBlockEl.querySelector(".cv-editable");
  if (editable) editable.style.fontFamily = fam;
  saveDraft();
});

function applyFontSizeToBlock(block, size) {
  const clamped = Math.max(10, Math.min(64, Math.round(size)));
  block.dataset.fontSize = clamped;
  const editable = block.querySelector(".cv-editable");
  if (editable) editable.style.fontSize = `${clamped}px`;
  if (selectedBlockEl === block) {
    fontSizeRange.value = Math.min(64, Math.max(11, clamped));
    fontSizeVal.textContent = `${clamped}px`;
  }
}

fontSizeRange.addEventListener("input", () => {
  if (!selectedBlockEl) return;
  applyFontSizeToBlock(selectedBlockEl, parseInt(fontSizeRange.value, 10));
  saveDraft();
});

function setBlockAlign(align) {
  if (!selectedBlockEl) return;
  recordUndoSnapshot();
  selectedBlockEl.dataset.textAlign = align;
  const editable = selectedBlockEl.querySelector(".cv-editable");
  if (editable) editable.style.textAlign = align;
  updateAlignButtons(align);
  saveDraft();
}

alignLeftBtn.addEventListener("click", () => setBlockAlign("left"));
alignCenterBtn.addEventListener("click", () => setBlockAlign("center"));
alignRightBtn.addEventListener("click", () => setBlockAlign("right"));
alignJustifyBtn.addEventListener("click", () => setBlockAlign("justify"));

/* Word-style Bullets (•) and Numbered List (1. 2. 3.) */
function toggleListFormat(mode) {
  if (!selectedBlockEl) return;
  const editable = selectedBlockEl.querySelector(".cv-editable");
  if (!editable) return;

  recordUndoSnapshot();
  const lines = (editable.textContent || "").split("\n");
  const allBulleted = lines.filter((l) => l.trim()).every((l) => /^\s*•\s+/.test(l));
  const allNumbered = lines.filter((l) => l.trim()).every((l) => /^\s*\d+\.\s+/.test(l));

  let num = 1;
  const updated = lines.map((line) => {
    if (!line.trim()) return line;
    const stripped = line.replace(/^\s*(•|\d+\.)\s+/, "");
    if (mode === "bullet") {
      return allBulleted ? stripped : `• ${stripped}`;
    }
    if (mode === "number") {
      return allNumbered ? stripped : `${num++}. ${stripped}`;
    }
    return stripped;
  });

  editable.textContent = updated.join("\n");
  saveDraft();
}

bulletListBtn.addEventListener("click", () => toggleListFormat("bullet"));
numberListBtn.addEventListener("click", () => toggleListFormat("number"));

itemColorInput.addEventListener("input", () => {
  if (!selectedBlockEl) return;
  const col = itemColorInput.value;
  selectedBlockEl.dataset.color = col;
  const editable = selectedBlockEl.querySelector(".cv-editable");
  if (editable) editable.style.color = col;
  const line = selectedBlockEl.querySelector(".cv-divider-line");
  if (line) line.style.background = col;
  const shapeInner = selectedBlockEl.querySelector(".cv-shape-inner");
  if (shapeInner) shapeInner.style.borderColor = col;
  saveDraft();
});

function applyShapeStyle(block) {
  const shapeInner = block.querySelector(".cv-shape-inner");
  if (!shapeInner) return;
  const thickness = parseInt(block.dataset.thickness || "2", 10);
  const noFill = block.dataset.noFill === "true";
  const fill = block.dataset.fill || "#dbeafe";
  const stroke = block.dataset.color || "#2563eb";

  shapeInner.style.borderWidth = `${thickness}px`;
  shapeInner.style.borderColor = stroke;
  shapeInner.style.background = noFill ? "transparent" : fill;
}

thicknessRange.addEventListener("input", () => {
  if (!selectedBlockEl) return;
  const t = parseInt(thicknessRange.value, 10);
  thicknessVal.textContent = `${t}px`;
  if (selectedBlockEl.dataset.type === "shape") {
    selectedBlockEl.dataset.thickness = t;
    applyShapeStyle(selectedBlockEl);
  } else if (selectedBlockEl.dataset.type === "divider") {
    selectedBlockEl.dataset.thickness = t;
    const line = selectedBlockEl.querySelector(".cv-divider-line");
    if (line) line.style.height = `${Math.max(1, t)}px`;
  }
  saveDraft();
});

shapeFillInput.addEventListener("input", () => {
  if (!selectedBlockEl || selectedBlockEl.dataset.type !== "shape") return;
  selectedBlockEl.dataset.fill = shapeFillInput.value;
  if (noFillToggle.checked) {
    noFillToggle.checked = false;
    selectedBlockEl.dataset.noFill = "false";
  }
  applyShapeStyle(selectedBlockEl);
  saveDraft();
});

noFillToggle.addEventListener("change", () => {
  if (!selectedBlockEl || selectedBlockEl.dataset.type !== "shape") return;
  selectedBlockEl.dataset.noFill = String(noFillToggle.checked);
  applyShapeStyle(selectedBlockEl);
  saveDraft();
});

duplicateItemBtn.addEventListener("click", () => {
  if (!selectedBlockEl) return;
  recordUndoSnapshot();
  const editable = selectedBlockEl.querySelector(".cv-editable");
  const img = selectedBlockEl.querySelector("img");
  const copy = createBlock({
    type: selectedBlockEl.dataset.type,
    shape: selectedBlockEl.dataset.shape || "rect",
    x: Math.min(SHEET_W - 140, (parseFloat(selectedBlockEl.style.left) || 0) + 18),
    y: Math.min(SHEET_H - 60, (parseFloat(selectedBlockEl.style.top) || 0) + 18),
    width: parseFloat(selectedBlockEl.style.width) || selectedBlockEl.offsetWidth,
    height: parseFloat(selectedBlockEl.style.height) || selectedBlockEl.offsetHeight,
    fontSize: parseInt(selectedBlockEl.dataset.fontSize || "15", 10),
    fontFamily: selectedBlockEl.dataset.fontFamily || "inherit",
    textAlign: selectedBlockEl.dataset.textAlign || "left",
    color: selectedBlockEl.dataset.color || "#111827",
    fill: selectedBlockEl.dataset.fill || "#dbeafe",
    noFill: selectedBlockEl.dataset.noFill === "true",
    thickness: parseInt(selectedBlockEl.dataset.thickness || "2", 10),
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

function pointerDistance(p1, p2) {
  return Math.hypot(p2.x - p1.x, p2.y - p1.y);
}

/* Create Draggable + Horizontally/Vertically/Corner Resizable + Pinch-Scalable Block */
function createBlock({
  type,
  shape = "rect",
  x = 60,
  y = 80,
  width = 320,
  height = 80,
  fontSize = 15,
  fontFamily = "inherit",
  textAlign = "left",
  color = "#111827",
  fill = "#dbeafe",
  noFill = false,
  thickness = 2,
  text = "",
  src = ""
}) {
  const safeW = Math.max(50, Math.min(SHEET_W - 20, width));
  const safeH = Math.max(28, height);

  const block = document.createElement("div");
  block.className = "cv-block";
  block.dataset.type = type;
  block.dataset.shape = shape;
  block.dataset.fontSize = fontSize;
  block.dataset.fontFamily = fontFamily;
  block.dataset.textAlign = textAlign;
  block.dataset.color = color;
  block.dataset.fill = fill;
  block.dataset.noFill = String(noFill);
  block.dataset.thickness = thickness;

  block.style.left = `${x}px`;
  block.style.top = `${y}px`;
  block.style.width = `${safeW}px`;
  if (type === "text" || type === "shape" || type === "photo") {
    block.style.height = `${safeH}px`;
  }

  if (type === "photo") {
    block.classList.add("cv-photo-wrap");
    const img = document.createElement("img");
    img.src = src;
    img.alt = "Resume photo";
    block.appendChild(img);
  } else if (type === "divider") {
    block.classList.add("cv-divider-wrap");
    const line = document.createElement("div");
    line.className = "cv-divider-line";
    line.style.background = color;
    line.style.height = `${Math.max(1, thickness)}px`;
    block.appendChild(line);
  } else if (type === "shape") {
    block.classList.add("cv-shape-box");
    const inner = document.createElement("div");
    inner.className = "cv-shape-inner";
    block.appendChild(inner);
    applyShapeStyle(block);
  } else {
    const editable = document.createElement("div");
    editable.className = `cv-editable ${type === "heading" ? "cv-heading" : "cv-text"}`;
    editable.contentEditable = "false";
    editable.style.fontSize = `${fontSize}px`;
    editable.style.textAlign = textAlign;
    if (fontFamily && fontFamily !== "inherit") {
      editable.style.fontFamily = fontFamily;
    }
    editable.style.color = color;
    editable.textContent = text;

    editable.addEventListener("dblclick", (ev) => {
      ev.stopPropagation();
      selectBlock(block);
      enterBlockTextEdit(block);
    });

    editable.addEventListener("input", () => {
      if (type === "text" && editable.scrollHeight > block.clientHeight - 10) {
        block.style.height = `${Math.min(SHEET_H - (parseFloat(block.style.top) || 0), editable.scrollHeight + 16)}px`;
      }
      saveDraft();
    });

    editable.addEventListener("keydown", (e) => {
      if (e.key !== "Enter") return;
      const currentLine = getCurrentLineText(editable);
      const bulletMatch = currentLine.match(/^(\s*•\s+)/);
      const numMatch = currentLine.match(/^(\s*)(\d+)\.\s+/);

      if (bulletMatch) {
        e.preventDefault();
        insertTextAtCaret(editable, `\n${bulletMatch[1]}`);
        saveDraft();
      } else if (numMatch) {
        e.preventDefault();
        const nextNum = parseInt(numMatch[2], 10) + 1;
        insertTextAtCaret(editable, `\n${numMatch[1]}${nextNum}. `);
        saveDraft();
      }
    });

    block.appendChild(editable);
  }

  const rightEdge = document.createElement("div");
  rightEdge.className = "resize-edge-right";
  rightEdge.title = "Drag horizontally to widen/narrow";
  block.appendChild(rightEdge);

  const bottomEdge = document.createElement("div");
  bottomEdge.className = "resize-edge-bottom";
  bottomEdge.title = "Drag vertically to make taller/shorter";
  block.appendChild(bottomEdge);

  const cornerHandle = document.createElement("div");
  cornerHandle.className = "resize-handle";
  cornerHandle.title = "Drag corner to resize";
  block.appendChild(cornerHandle);

  const localPointers = new Map();
  let localPinch = null;

  block.addEventListener("pointerdown", (e) => {
    if (e.target === cornerHandle || e.target === rightEdge || e.target === bottomEdge) return;

    selectBlock(block);

    if (block.classList.contains("editing-text") && e.target.closest(".cv-editable")) {
      return;
    }

    e.preventDefault();
    try {
      block.setPointerCapture(e.pointerId);
    } catch (_) {}

    localPointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (localPointers.size === 2) {
      const pts = [...localPointers.values()];
      recordUndoSnapshot();
      localPinch = {
        initialDist: Math.max(20, pointerDistance(pts[0], pts[1])),
        initialW: parseFloat(block.style.width) || block.offsetWidth,
        initialH: parseFloat(block.style.height) || block.offsetHeight,
        initialFontSize: parseInt(block.dataset.fontSize || "15", 10),
        type
      };
      block.classList.remove("dragging");
      return;
    }

    const startX = e.clientX;
    const startY = e.clientY;
    const origX = parseFloat(block.style.left) || 0;
    const origY = parseFloat(block.style.top) || 0;
    let moved = false;
    let snapshotTaken = false;

    function onMove(moveEvent) {
      if (!localPointers.has(moveEvent.pointerId)) return;
      localPointers.set(moveEvent.pointerId, { x: moveEvent.clientX, y: moveEvent.clientY });

      if (localPointers.size >= 2 && localPinch) {
        const pts = [...localPointers.values()];
        const dist = Math.max(20, pointerDistance(pts[0], pts[1]));
        const factor = Math.max(0.65, Math.min(2.2, dist / localPinch.initialDist));
        const leftPos = parseFloat(block.style.left) || 0;
        const topPos = parseFloat(block.style.top) || 0;
        const nextW = Math.max(80, Math.min(SHEET_W - leftPos, localPinch.initialW * factor));
        block.style.width = `${Math.round(nextW)}px`;

        if (localPinch.type === "shape" || localPinch.type === "photo" || localPinch.type === "text") {
          const nextH = Math.max(36, Math.min(SHEET_H - topPos, localPinch.initialH * factor));
          block.style.height = `${Math.round(nextH)}px`;
        }
        if (localPinch.type === "heading" || localPinch.type === "text") {
          applyFontSizeToBlock(block, localPinch.initialFontSize * factor);
        }
        return;
      }

      if (localPinch) return;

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
        block.style.left = `${snapVal(Math.max(0, Math.min(maxX, origX + dx)))}px`;
        block.style.top = `${snapVal(Math.max(0, Math.min(maxY, origY + dy)))}px`;
      }
    }

    function onUp(upEvent) {
      localPointers.delete(upEvent.pointerId);
      if (localPointers.size < 2) localPinch = null;
      if (localPointers.size === 0) {
        block.classList.remove("dragging");
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        window.removeEventListener("pointercancel", onUp);
        saveDraft();
      }
    }

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
  });

  function bindResizeHandle(handleEl, mode) {
    handleEl.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
      e.preventDefault();
      selectBlock(block);
      exitBlockTextEdit(block);
      recordUndoSnapshot();
      try {
        handleEl.setPointerCapture(e.pointerId);
      } catch (_) {}

      const startX = e.clientX;
      const startY = e.clientY;
      const origW = parseFloat(block.style.width) || block.offsetWidth;
      const origH = parseFloat(block.style.height) || block.offsetHeight;

      function onResizeMove(moveEvent) {
        const dx = (moveEvent.clientX - startX) / currentScale;
        const dy = (moveEvent.clientY - startY) / currentScale;
        const leftPos = parseFloat(block.style.left) || 0;
        const topPos = parseFloat(block.style.top) || 0;

        if (mode === "x" || mode === "both") {
          const newW = snapVal(Math.max(80, Math.min(SHEET_W - leftPos, origW + dx)));
          block.style.width = `${newW}px`;
        }
        if (mode === "y" || mode === "both") {
          const newH = snapVal(Math.max(32, Math.min(SHEET_H - topPos, origH + dy)));
          block.style.height = `${newH}px`;
        }
      }

      function onResizeUp() {
        window.removeEventListener("pointermove", onResizeMove);
        window.removeEventListener("pointerup", onResizeUp);
        window.removeEventListener("pointercancel", onResizeUp);
        saveDraft();
      }

      window.addEventListener("pointermove", onResizeMove);
      window.addEventListener("pointerup", onResizeUp);
      window.addEventListener("pointercancel", onResizeUp);
    });
  }

  bindResizeHandle(rightEdge, "x");
  bindResizeHandle(bottomEdge, "y");
  bindResizeHandle(cornerHandle, "both");

  cvSheet.appendChild(block);
  return block;
}

function getCurrentLineText(el) {
  const sel = window.getSelection();
  if (!sel || !sel.rangeCount) return "";
  const full = el.textContent || "";
  const range = sel.getRangeAt(0);
  const preRange = range.cloneRange();
  preRange.selectNodeContents(el);
  preRange.setEnd(range.endContainer, range.endOffset);
  const beforeText = preRange.toString();
  const lastNewline = beforeText.lastIndexOf("\n");
  const lineStart = lastNewline === -1 ? 0 : lastNewline + 1;
  const nextNewline = full.indexOf("\n", lineStart);
  return full.slice(lineStart, nextNewline === -1 ? full.length : nextNewline);
}

function insertTextAtCaret(el, insertStr) {
  const sel = window.getSelection();
  if (!sel || !sel.rangeCount) return;
  const range = sel.getRangeAt(0);
  range.deleteContents();
  const textNode = document.createTextNode(insertStr);
  range.insertNode(textNode);
  range.setStartAfter(textNode);
  range.collapse(true);
  sel.removeAllRanges();
  sel.addRange(range);
}

/* Add Buttons */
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
    width: 520,
    height: 90,
    fontSize: 14,
    color: "#1f2937",
    text: "Tap block to drag. Tap 'Edit Text' or double-tap to type."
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
    color: "#334155",
    thickness: 2
  });
  selectBlock(b);
  saveDraft();
});

function addShape(shapeType) {
  recordUndoSnapshot();
  const isCircle = shapeType === "circle";
  const b = createBlock({
    type: "shape",
    shape: shapeType,
    x: 120,
    y: 220,
    width: isCircle ? 120 : 220,
    height: isCircle ? 120 : 110,
    color: "#2563eb",
    fill: "#dbeafe",
    noFill: false,
    thickness: 2
  });
  selectBlock(b);
  saveDraft();
}

addRectBtn.addEventListener("click", () => addShape("rect"));
addRoundRectBtn.addEventListener("click", () => addShape("round"));
addCircleBtn.addEventListener("click", () => addShape("circle"));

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
