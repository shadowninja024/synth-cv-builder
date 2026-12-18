const DRAFT_STORAGE_KEY = "synthcv.draft.v5";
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
const addRectBtn = document.getElementById("addRectBtn");
const addRoundRectBtn = document.getElementById("addRoundRectBtn");
const addCircleBtn = document.getElementById("addCircleBtn");
const photoInput = document.getElementById("photoInput");

const pageBgColor = document.getElementById("pageBgColor");
const snapGridToggle = document.getElementById("snapGridToggle");

const selectionHint = document.getElementById("selectionHint");
const itemControls = document.getElementById("itemControls");

const fontControls = document.getElementById("fontControls");
const fontFamilySelect = document.getElementById("fontFamilySelect");
const fontSizeRange = document.getElementById("fontSizeRange");
const fontSizeVal = document.getElementById("fontSizeVal");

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

// Active pointers tracked on a block for single-finger drag vs two-finger pinch-resize
const activePointers = new Map(); // pointerId -> { x, y }
let pinchState = null; // { initialDist, initialW, initialH, initialFontSize, type }

function updateSheetScale() {
  const availW = Math.max(260, canvasArea.clientWidth - 24);
  currentScale = Math.min(1, availW / SHEET_W);
  cvSheet.style.transform = `scale(${currentScale})`;
  sheetScaleBox.style.width = `${Math.round(SHEET_W * currentScale)}px`;
  sheetScaleBox.style.height = `${Math.round(SHEET_H * currentScale)}px`;
}

window.addEventListener("resize", updateSheetScale);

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
  const isText = type === "heading" || type === "text";
  const isShape = type === "shape";
  const isDivider = type === "divider";
  const isPhoto = type === "photo";

  fontControls.style.display = isText ? "flex" : "none";
  shapeControls.style.display = isShape ? "flex" : "none";
  borderColorRow.style.display = isPhoto ? "none" : "flex";
  borderColorLabel.textContent = isShape ? "Border Color" : "Color";
  photoShapeBtn.style.display = isPhoto ? "inline-block" : "none";

  const size = parseInt(el.dataset.fontSize || "15", 10);
  fontSizeRange.value = size;
  fontSizeVal.textContent = `${size}px`;
  fontFamilySelect.value = el.dataset.fontFamily || "inherit";

  itemColorInput.value = rgbToHex(el.dataset.color || "#111827");

  const thickness = parseInt(el.dataset.thickness || (isDivider ? "2" : "2"), 10);
  thicknessRange.value = thickness;
  thicknessVal.textContent = `${thickness}px`;

  shapeFillInput.value = rgbToHex(el.dataset.fill || "#dbeafe");
  noFillToggle.checked = el.dataset.noFill === "true";
}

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
  const clamped = Math.max(10, Math.min(72, Math.round(size)));
  block.dataset.fontSize = clamped;
  const editable = block.querySelector(".cv-editable");
  if (editable) editable.style.fontSize = `${clamped}px`;
  if (selectedBlockEl === block) {
    fontSizeRange.value = Math.min(48, Math.max(11, clamped));
    fontSizeVal.textContent = `${clamped}px`;
  }
}

fontSizeRange.addEventListener("input", () => {
  if (!selectedBlockEl) return;
  applyFontSizeToBlock(selectedBlockEl, parseInt(fontSizeRange.value, 10));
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

/* Create Draggable + Resizable + Pinch-Scalable Block */
function createBlock({
  type,
  shape = "rect",
  x = 60,
  y = 80,
  width = 320,
  height = 80,
  fontSize = 15,
  fontFamily = "inherit",
  color = "#111827",
  fill = "#dbeafe",
  noFill = false,
  thickness = 2,
  text = "",
  src = ""
}) {
  const safeW = Math.max(40, Math.min(SHEET_W - 20, width));
  const safeH = Math.max(24, height);

  const block = document.createElement("div");
  block.className = "cv-block";
  block.dataset.type = type;
  block.dataset.shape = shape;
  block.dataset.fontSize = fontSize;
  block.dataset.fontFamily = fontFamily;
  block.dataset.color = color;
  block.dataset.fill = fill;
  block.dataset.noFill = String(noFill);
  block.dataset.thickness = thickness;

  block.style.left = `${x}px`;
  block.style.top = `${y}px`;
  block.style.width = `${safeW}px`;

  if (type === "photo") {
    block.classList.add("cv-photo-wrap");
    block.style.height = `${Math.max(70, safeH)}px`;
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
    block.style.height = `${Math.max(40, safeH)}px`;
    const inner = document.createElement("div");
    inner.className = "cv-shape-inner";
    block.appendChild(inner);
    applyShapeStyle(block);
  } else {
    const editable = document.createElement("div");
    editable.className = `cv-editable ${type === "heading" ? "cv-heading" : "cv-text"}`;
    editable.contentEditable = "false"; // Enabled only on double-tap/double-click so single finger drags or pinches cleanly
    editable.style.fontSize = `${fontSize}px`;
    if (fontFamily && fontFamily !== "inherit") {
      editable.style.fontFamily = fontFamily;
    }
    editable.style.color = color;
    editable.textContent = text;

    // Double-tap / double-click to type inside text box or heading
    editable.addEventListener("dblclick", () => {
      editable.contentEditable = "true";
      editable.focus();
    });
    editable.addEventListener("blur", () => {
      editable.contentEditable = "false";
      saveDraft();
    });
    editable.addEventListener("input", saveDraft);
    block.appendChild(editable);
  }

  const handle = document.createElement("div");
  handle.className = "resize-handle";
  handle.title = "Drag to resize";
  block.appendChild(handle);

  // Single-pointer drag + two-finger pinch-resize on selected block
  block.addEventListener("pointerdown", (e) => {
    if (e.target === handle) return;

    const editable = e.target.closest(".cv-editable");
    if (editable && editable.isContentEditable) {
      return; // Currently typing text
    }

    e.preventDefault();
    selectBlock(block);
    block.setPointerCapture(e.pointerId);

    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    // If 2 fingers are down on the block, switch to pinch-resize instead of dragging
    if (activePointers.size === 2) {
      const pts = [...activePointers.values()];
      const dist = Math.max(20, pointerDistance(pts[0], pts[1]));
      recordUndoSnapshot();
      pinchState = {
        initialDist: dist,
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

    function onPointerMove(moveEvent) {
      if (!activePointers.has(moveEvent.pointerId)) return;
      activePointers.set(moveEvent.pointerId, { x: moveEvent.clientX, y: moveEvent.clientY });

      // Two-finger pinch scale on selected text, photo, or shape
      if (activePointers.size >= 2 && pinchState) {
        const pts = [...activePointers.values()];
        const dist = Math.max(20, pointerDistance(pts[0], pts[1]));
        const scaleFactor = Math.max(0.5, Math.min(2.5, dist / pinchState.initialDist));

        const leftPos = parseFloat(block.style.left) || 0;
        const topPos = parseFloat(block.style.top) || 0;
        const minW = pinchState.type === "shape" || pinchState.type === "photo" ? 40 : 120;
        const nextW = Math.max(minW, Math.min(SHEET_W - leftPos, pinchState.initialW * scaleFactor));
        block.style.width = `${Math.round(nextW)}px`;

        if (pinchState.type === "shape" || pinchState.type === "photo") {
          const nextH = Math.max(40, Math.min(SHEET_H - topPos, pinchState.initialH * scaleFactor));
          block.style.height = `${Math.round(nextH)}px`;
        } else if (pinchState.type === "heading" || pinchState.type === "text") {
          applyFontSizeToBlock(block, pinchState.initialFontSize * scaleFactor);
        }
        return;
      }

      if (pinchState) return;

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

    function onPointerUp(upEvent) {
      activePointers.delete(upEvent.pointerId);
      if (activePointers.size < 2) {
        pinchState = null;
      }
      if (activePointers.size === 0) {
        block.classList.remove("dragging");
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerup", onPointerUp);
        window.removeEventListener("pointercancel", onPointerUp);
        saveDraft();
      }
    }

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
  });

  // Corner resize handle (mouse or single-finger touch)
  handle.addEventListener("pointerdown", (e) => {
    e.stopPropagation();
    e.preventDefault();
    selectBlock(block);
    recordUndoSnapshot();
    handle.setPointerCapture(e.pointerId);

    const startX = e.clientX;
    const startY = e.clientY;
    const origW = parseFloat(block.style.width) || block.offsetWidth;
    const origH = parseFloat(block.style.height) || block.offsetHeight;
    const origFontSize = parseInt(block.dataset.fontSize || "15", 10);

    function onResizeMove(moveEvent) {
      const dx = (moveEvent.clientX - startX) / currentScale;
      const dy = (moveEvent.clientY - startY) / currentScale;
      const minW = type === "shape" || type === "photo" ? 40 : 120;
      const leftPos = parseFloat(block.style.left) || 0;
      const newW = snapVal(Math.max(minW, Math.min(SHEET_W - leftPos, origW + dx)));
      block.style.width = `${newW}px`;

      if (type === "shape" || type === "photo") {
        const newH = snapVal(Math.max(40, Math.min(SHEET_H - (parseFloat(block.style.top) || 0), origH + dy)));
        block.style.height = `${newH}px`;
      } else if (type === "heading" || type === "text") {
        const ratio = newW / Math.max(60, origW);
        applyFontSizeToBlock(block, origFontSize * ratio);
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

  cvSheet.appendChild(block);
  return block;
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
    width: 480,
    fontSize: 14,
    color: "#1f2937",
    text: "Double-tap or double-click here to type your text..."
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
