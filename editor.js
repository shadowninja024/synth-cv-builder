(function () {
  const STORAGE_KEY = "synth_cv_state_v2";
  const SNAP_PROXIMITY = 48; // px tolerance around a shape for magnetic image snapping

  const state = {
    view: "gallery",
    category: "All",
    search: "",
    selectedTemplateId: CV_TEMPLATES[0].id,
    pageBg: CV_TEMPLATES[0].bg,
    fontFamily: CV_TEMPLATES[0].fontFamily,
    snapToGrid: true,
    zoom: 0.85,
    selectedBlockId: null,
    blocks: [],
    history: [],
    redoStack: []
  };

  const dom = {
    galleryView: document.getElementById("galleryView"),
    editorView: document.getElementById("editorView"),
    templateGrid: document.getElementById("templateGrid"),
    categoryFilter: document.getElementById("categoryFilter"),
    searchInput: document.getElementById("searchInput"),
    cvPage: document.getElementById("cvPage"),
    zoomLabel: document.getElementById("zoomLabel"),
    propsPanel: document.getElementById("propsPanel"),
    pageBgInput: document.getElementById("pageBgInput"),
    snapGridCheck: document.getElementById("snapGridCheck"),
    photoFileInput: document.getElementById("photoFileInput"),
    darkToggleBtn: document.getElementById("darkToggleBtn")
  };

  function cloneBlocks(blocks) {
    return JSON.parse(JSON.stringify(blocks || []));
  }

  function pushHistory() {
    state.history.push({
      pageBg: state.pageBg,
      fontFamily: state.fontFamily,
      blocks: cloneBlocks(state.blocks)
    });
    if (state.history.length > 40) state.history.shift();
    state.redoStack = [];
    saveState();
  }

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          selectedTemplateId: state.selectedTemplateId,
          pageBg: state.pageBg,
          fontFamily: state.fontFamily,
          snapToGrid: state.snapToGrid,
          zoom: state.zoom,
          blocks: state.blocks
        })
      );
    } catch (_) {}
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return false;
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.blocks)) return false;
      state.selectedTemplateId = parsed.selectedTemplateId || CV_TEMPLATES[0].id;
      state.pageBg = parsed.pageBg || "#ffffff";
      state.fontFamily = parsed.fontFamily || FONTS.sans;
      state.snapToGrid = parsed.snapToGrid !== false;
      state.zoom = parsed.zoom || 0.85;
      state.blocks = parsed.blocks;
      return true;
    } catch (_) {
      return false;
    }
  }

  function applyTemplate(tplId, switchToEditor = true) {
    const tpl = CV_TEMPLATES.find((t) => t.id === tplId) || CV_TEMPLATES[0];
    state.selectedTemplateId = tpl.id;
    state.pageBg = tpl.bg;
    state.fontFamily = tpl.fontFamily;
    state.blocks = cloneBlocks(tpl.blocks);
    state.selectedBlockId = null;
    state.history = [];
    state.redoStack = [];
    if (dom.pageBgInput) dom.pageBgInput.value = toHexColor(state.pageBg);
    saveState();
    renderCanvas();
    renderPropsPanel();
    if (switchToEditor) setView("editor");
  }

  function setView(viewName) {
    state.view = viewName;
    dom.galleryView.classList.toggle("active", viewName === "gallery");
    dom.editorView.classList.toggle("active", viewName === "editor");
    document.querySelectorAll(".step-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.view === viewName);
    });
    if (viewName === "editor") {
      applyZoom();
      renderCanvas();
    }
  }

  function toHexColor(color) {
    if (!color || typeof color !== "string") return "#ffffff";
    if (/^#[0-9a-fA-F]{6}$/.test(color)) return color;
    const ctx = document.createElement("canvas").getContext("2d");
    ctx.fillStyle = color;
    return ctx.fillStyle || "#000000";
  }

  function snap(val) {
    if (!state.snapToGrid) return Math.round(val);
    return Math.round(val / 10) * 10;
  }

  function populateCategoryFilter() {
    if (!dom.categoryFilter) return;
    dom.categoryFilter.innerHTML =
      `<option value="All">All Categories (${CV_TEMPLATES.length})</option>` +
      CATEGORIES.map((cat) => {
        const count = CV_TEMPLATES.filter((t) => t.category === cat).length;
        return `<option value="${cat}">${cat} (${count})</option>`;
      }).join("");
  }

  function renderGallery() {
    if (!dom.templateGrid) return;
    const q = (state.search || "").trim().toLowerCase();
    const list = CV_TEMPLATES.filter((t) => {
      const catOk = state.category === "All" || t.category === state.category;
      const qOk =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        String(t.number).includes(q);
      return catOk && qOk;
    });

    dom.templateGrid.innerHTML = list
      .map(
        (tpl) => `
        <div class="tpl-card" data-tpl-id="${tpl.id}">
          <div class="tpl-thumb-box">
            ${tpl.previewHtml || ""}
          </div>
          <div class="tpl-meta">
            <div>
              <div class="tpl-name">#${tpl.number} ${escapeHtml(tpl.name)}</div>
              <div class="tpl-cat">${escapeHtml(tpl.category)}</div>
            </div>
            <button class="btn btn-primary use-tpl-btn" data-tpl-id="${tpl.id}">Use</button>
          </div>
        </div>`
      )
      .join("");

    dom.templateGrid.querySelectorAll(".use-tpl-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        applyTemplate(btn.dataset.tplId, true);
      });
    });

    dom.templateGrid.querySelectorAll(".tpl-card").forEach((card) => {
      card.addEventListener("click", () => {
        applyTemplate(card.dataset.tplId, true);
      });
    });
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function findNearbyShape(imgBlock) {
    const imgCx = imgBlock.x + imgBlock.width / 2;
    const imgCy = imgBlock.y + imgBlock.height / 2;
    let bestShape = null;
    let bestDist = Infinity;

    for (const b of state.blocks) {
      if (b.type !== "shape" || b.id === imgBlock.id) continue;
      const expandedLeft = b.x - SNAP_PROXIMITY;
      const expandedRight = b.x + b.width + SNAP_PROXIMITY;
      const expandedTop = b.y - SNAP_PROXIMITY;
      const expandedBottom = b.y + b.height + SNAP_PROXIMITY;

      if (
        imgCx >= expandedLeft &&
        imgCx <= expandedRight &&
        imgCy >= expandedTop &&
        imgCy <= expandedBottom
      ) {
        const scx = b.x + b.width / 2;
        const scy = b.y + b.height / 2;
        const dist = Math.hypot(imgCx - scx, imgCy - scy);
        if (dist < bestDist) {
          bestDist = dist;
          bestShape = b;
        }
      }
    }
    return bestShape;
  }

  function isOutsideShape(imgBlock, shapeBlock) {
    if (!shapeBlock) return true;
    const imgCx = imgBlock.x + imgBlock.width / 2;
    const imgCy = imgBlock.y + imgBlock.height / 2;
    return (
      imgCx < shapeBlock.x - SNAP_PROXIMITY ||
      imgCx > shapeBlock.x + shapeBlock.width + SNAP_PROXIMITY ||
      imgCy < shapeBlock.y - SNAP_PROXIMITY ||
      imgCy > shapeBlock.y + shapeBlock.height + SNAP_PROXIMITY
    );
  }

  function renderCanvas() {
    if (!dom.cvPage) return;
    dom.cvPage.style.background = state.pageBg;
    dom.cvPage.style.fontFamily = state.fontFamily;
    dom.cvPage.innerHTML = "";

    const selectedBlock = state.blocks.find((b) => b.id === state.selectedBlockId) || null;
    const isSelectedFilledShape =
      selectedBlock && selectedBlock.type === "shape" && !selectedBlock.noFill;

    state.blocks.forEach((block, index) => {
      const el = document.createElement("div");
      el.className = "cv-block";
      el.dataset.id = block.id;
      el.style.left = `${block.x}px`;
      el.style.top = `${block.y}px`;
      el.style.width = `${block.width}px`;
      el.style.height = `${block.height}px`;

      const isSelected = block.id === state.selectedBlockId;
      if (isSelected) el.classList.add("is-selected");

      // Z-order rules:
      // - A selected filled shape drops to z-index 1 so it never visually covers
      //   text/blocks positioned above it on the page.
      // - Text/heading/image blocks sit cleanly above background shapes.
      if (block.type === "shape") {
        el.classList.add("shape-block");
        if (block.noFill && !block.embeddedImage) {
          el.classList.add("shape-hollow");
        }
        if (isSelected && !block.noFill) {
          el.classList.add("pass-through-selected");
          el.style.zIndex = "1";
        } else {
          el.style.zIndex = String(2 + index);
        }
      } else {
        el.style.zIndex = String(isSelectedFilledShape ? 10 + index : 5 + index);
      }

      if (block.type === "heading") {
        const inner = document.createElement("div");
        inner.className = "block-heading";
        inner.style.fontSize = `${block.fontSize || 20}px`;
        inner.style.color = block.color || "#0f172a";
        inner.style.textAlign = block.textAlign || "left";
        inner.textContent = block.text || "";
        el.appendChild(inner);
      } else if (block.type === "text") {
        const inner = document.createElement("div");
        inner.className = "block-text";
        inner.style.fontSize = `${block.fontSize || 13}px`;
        inner.style.color = block.color || "#334155";
        inner.style.textAlign = block.textAlign || "left";
        inner.textContent = block.text || "";
        el.appendChild(inner);
      } else if (block.type === "divider") {
        el.classList.add("block-divider");
        const line = document.createElement("div");
        line.className = "block-divider-line";
        line.style.height = `${block.thickness || 2}px`;
        line.style.background = block.color || "#0f172a";
        el.appendChild(line);
      } else if (block.type === "image") {
        const img = document.createElement("img");
        img.className = "block-image";
        img.src = block.src || "";
        img.alt = "Uploaded photo";
        if (block._snapPreviewActive) {
          img.classList.add("snap-ghost-preview");
        }
        el.appendChild(img);
      } else if (block.type === "shape") {
        const shapeInner = document.createElement("div");
        shapeInner.className = `block-shape-inner shape-${block.shape || "rect"}`;
        const borderW = Number(block.thickness || 0);
        shapeInner.style.border =
          borderW > 0 ? `${borderW}px solid ${block.color || "#0f172a"}` : "none";
        shapeInner.style.background = block.noFill
          ? "transparent"
          : block.fill || block.color || "#e2e8f0";

        if (block.embeddedImage) {
          const embImg = document.createElement("img");
          embImg.className = "shape-embedded-photo";
          embImg.src = block.embeddedImage;
          embImg.alt = "Shape fill photo";
          if (block._snapPreviewActive) {
            embImg.style.opacity = "0.5";
          }
          shapeInner.appendChild(embImg);
        }

        el.appendChild(shapeInner);
      }

      if (isSelected) {
        ["e", "s", "se"].forEach((dir) => {
          const h = document.createElement("div");
          h.className = `resize-handle ${dir}`;
          h.dataset.dir = dir;
          attachResizeListener(h, block);
          el.appendChild(h);
        });
      }

      attachDragListener(el, block);
      dom.cvPage.appendChild(el);
    });
  }

  function attachDragListener(el, block) {
    el.addEventListener("pointerdown", (e) => {
      if (e.target.classList.contains("resize-handle")) return;
      if (e.button !== undefined && e.button !== 0) return;

      e.stopPropagation();
      state.selectedBlockId = block.id;
      renderPropsPanel();

      const startX = e.clientX;
      const startY = e.clientY;
      const origX = block.x;
      const origY = block.y;
      let moved = false;
      let hoverShapeId = null;

      // If dragging an image block that was previously snapped into a shape,
      // allow dragging it out of the shape cleanly.
      const attachedShape =
        block.type === "image" && block.snappedShapeId
          ? state.blocks.find((b) => b.id === block.snappedShapeId) || null
          : null;

      function clearHoverHighlight() {
        dom.cvPage
          .querySelectorAll(".cv-block.snap-target-hover")
          .forEach((n) => n.classList.remove("snap-target-hover"));
      }

      function onMove(ev) {
        const dx = (ev.clientX - startX) / state.zoom;
        const dy = (ev.clientY - startY) / state.zoom;
        if (Math.hypot(dx, dy) > 2) moved = true;

        block.x = snap(origX + dx);
        block.y = snap(origY + dy);

        el.style.left = `${block.x}px`;
        el.style.top = `${block.y}px`;

        if (block.type === "image") {
          const targetShape = findNearbyShape(block);
          clearHoverHighlight();

          if (targetShape) {
            hoverShapeId = targetShape.id;
            const shapeEl = dom.cvPage.querySelector(`.cv-block[data-id="${targetShape.id}"]`);
            if (shapeEl) shapeEl.classList.add("snap-target-hover");

            // Show 50% opacity snap preview sized to the shape while dragging near it
            block._snapPreviewActive = true;
            el.style.left = `${targetShape.x}px`;
            el.style.top = `${targetShape.y}px`;
            el.style.width = `${targetShape.width}px`;
            el.style.height = `${targetShape.height}px`;
            const img = el.querySelector("img");
            if (img) img.style.opacity = "0.5";
          } else {
            hoverShapeId = null;
            block._snapPreviewActive = false;
            el.style.width = `${block.width}px`;
            el.style.height = `${block.height}px`;
            const img = el.querySelector("img");
            if (img) img.style.opacity = "1";
          }
        }
      }

      function onUp() {
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        clearHoverHighlight();

        if (!moved) {
          renderCanvas();
          return;
        }

        if (block.type === "image") {
          const targetShape =
            (hoverShapeId && state.blocks.find((b) => b.id === hoverShapeId)) ||
            findNearbyShape(block);

          block._snapPreviewActive = false;

          if (targetShape) {
            // Commit image into shape fill while preserving shape border & dimensions
            targetShape.embeddedImage = block.src;
            targetShape.noFill = false;
            block.x = targetShape.x;
            block.y = targetShape.y;
            block.width = targetShape.width;
            block.height = targetShape.height;
            block.snappedShapeId = targetShape.id;
            block.hiddenBehindShape = true;
          } else if (attachedShape && isOutsideShape(block, attachedShape)) {
            // Dragged out of the shape: keep image where user released it and detach
            block.snappedShapeId = null;
            block.hiddenBehindShape = false;
          }
        }

        pushHistory();
        renderCanvas();
        renderPropsPanel();
      }

      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
    });

    el.addEventListener("dblclick", (e) => {
      if (block.type === "heading" || block.type === "text") {
        e.stopPropagation();
        const nextText = prompt("Edit text:", block.text || "");
        if (nextText !== null) {
          block.text = nextText;
          pushHistory();
          renderCanvas();
          renderPropsPanel();
        }
      }
    });
  }

  function attachResizeListener(handle, block) {
    handle.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
      const dir = handle.dataset.dir;
      const startX = e.clientX;
      const startY = e.clientY;
      const origW = block.width;
      const origH = block.height;

      function onMove(ev) {
        const dx = (ev.clientX - startX) / state.zoom;
        const dy = (ev.clientY - startY) / state.zoom;
        if (dir.includes("e")) block.width = Math.max(24, snap(origW + dx));
        if (dir.includes("s")) block.height = Math.max(16, snap(origH + dy));
        renderCanvas();
      }

      function onUp() {
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        pushHistory();
        renderPropsPanel();
      }

      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
    });
  }

  function addBlock(type, extra = {}) {
    const id = `${type}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
    const base = {
      id,
      type,
      x: 80,
      y: 120,
      width: 240,
      height: 60,
      color: "#0f172a",
      fill: "#e2e8f0",
      noFill: false,
      thickness: 2,
      fontSize: 14,
      textAlign: "left",
      text: "",
      ...extra
    };
    state.blocks.push(base);
    state.selectedBlockId = id;
    pushHistory();
    renderCanvas();
    renderPropsPanel();
  }

  function renderPropsPanel() {
    if (!dom.propsPanel) return;
    const block = state.blocks.find((b) => b.id === state.selectedBlockId);
    if (!block) {
      dom.propsPanel.innerHTML = `<p style="font-size:12px;color:var(--muted);">Select any block on the resume to edit its style or position.</p>`;
      return;
    }

    let html = "";

    if (block.type === "heading" || block.type === "text") {
      html += `
        <div class="prop-row">
          <label>Text Color</label>
          <input type="color" id="propColor" value="${toHexColor(block.color)}" />
        </div>
        <div class="prop-row">
          <label>Size (${block.fontSize || 14}px)</label>
          <input type="range" id="propSize" min="10" max="48" value="${block.fontSize || 14}" />
        </div>
        <div class="prop-row">
          <label>Content</label>
          <button class="btn" id="propEditTextBtn">Edit Text</button>
        </div>`;
    } else if (block.type === "divider") {
      html += `
        <div class="prop-row">
          <label>Line Color</label>
          <input type="color" id="propColor" value="${toHexColor(block.color)}" />
        </div>
        <div class="prop-row">
          <label>Thickness (${block.thickness || 2}px)</label>
          <input type="range" id="propThick" min="1" max="12" value="${block.thickness || 2}" />
        </div>`;
    } else if (block.type === "shape") {
      html += `
        <div class="prop-row">
          <label>Border Color</label>
          <input type="color" id="propBorderColor" value="${toHexColor(block.color)}" />
        </div>
        <div class="prop-row">
          <label>Thickness (${block.thickness || 0}px)</label>
          <input type="range" id="propThick" min="0" max="12" value="${block.thickness || 0}" />
        </div>
        <div class="prop-row">
          <label>Fill Color</label>
          <input type="color" id="propFillColor" value="${toHexColor(block.fill)}" ${block.noFill ? "disabled" : ""} />
        </div>
        <div class="prop-row">
          <label><input type="checkbox" id="propNoFill" ${block.noFill ? "checked" : ""} /> No Fill (Hollow)</label>
          ${block.embeddedImage ? `<button class="btn" id="propClearPhoto">Remove Photo</button>` : ""}
        </div>`;
    } else if (block.type === "image") {
      html += `
        <div class="prop-row">
          <label>Photo</label>
          <span style="font-size:11px;color:var(--muted);">Drag near a shape to snap</span>
        </div>`;
    }

    html += `
      <div class="tool-grid" style="margin-top:10px;">
        <button class="btn" id="propDupBtn">Duplicate</button>
        <button class="btn btn-danger" id="propDelBtn">Delete</button>
      </div>`;

    dom.propsPanel.innerHTML = html;

    const elColor = document.getElementById("propColor");
    if (elColor) {
      elColor.addEventListener("input", () => {
        block.color = elColor.value;
        renderCanvas();
      });
      elColor.addEventListener("change", pushHistory);
    }

    const elSize = document.getElementById("propSize");
    if (elSize) {
      elSize.addEventListener("input", () => {
        block.fontSize = Number(elSize.value);
        renderCanvas();
      });
      elSize.addEventListener("change", pushHistory);
    }

    const elEditText = document.getElementById("propEditTextBtn");
    if (elEditText) {
      elEditText.addEventListener("click", () => {
        const nextText = prompt("Edit text:", block.text || "");
        if (nextText !== null) {
          block.text = nextText;
          pushHistory();
          renderCanvas();
          renderPropsPanel();
        }
      });
    }

    const elBorder = document.getElementById("propBorderColor");
    if (elBorder) {
      elBorder.addEventListener("input", () => {
        block.color = elBorder.value;
        renderCanvas();
      });
      elBorder.addEventListener("change", pushHistory);
    }

    const elThick = document.getElementById("propThick");
    if (elThick) {
      elThick.addEventListener("input", () => {
        block.thickness = Number(elThick.value);
        renderCanvas();
      });
      elThick.addEventListener("change", pushHistory);
    }

    const elFill = document.getElementById("propFillColor");
    if (elFill) {
      elFill.addEventListener("input", () => {
        block.fill = elFill.value;
        renderCanvas();
      });
      elFill.addEventListener("change", pushHistory);
    }

    const elNoFill = document.getElementById("propNoFill");
    if (elNoFill) {
      elNoFill.addEventListener("change", () => {
        block.noFill = elNoFill.checked;
        pushHistory();
        renderCanvas();
        renderPropsPanel();
      });
    }

    const elClearPhoto = document.getElementById("propClearPhoto");
    if (elClearPhoto) {
      elClearPhoto.addEventListener("click", () => {
        delete block.embeddedImage;
        pushHistory();
        renderCanvas();
        renderPropsPanel();
      });
    }

    const elDup = document.getElementById("propDupBtn");
    if (elDup) {
      elDup.addEventListener("click", () => {
        const copy = JSON.parse(JSON.stringify(block));
        copy.id = `${block.type}-${Date.now().toString(36)}`;
        copy.x += 20;
        copy.y += 20;
        delete copy.embeddedImage;
        state.blocks.push(copy);
        state.selectedBlockId = copy.id;
        pushHistory();
        renderCanvas();
        renderPropsPanel();
      });
    }

    const elDel = document.getElementById("propDelBtn");
    if (elDel) {
      elDel.addEventListener("click", () => {
        state.blocks = state.blocks.filter((b) => b.id !== block.id);
        state.selectedBlockId = null;
        pushHistory();
        renderCanvas();
        renderPropsPanel();
      });
    }
  }

  function applyZoom() {
    if (!dom.cvPage) return;
    dom.cvPage.style.transform = `scale(${state.zoom})`;
    if (dom.zoomLabel) dom.zoomLabel.textContent = `${Math.round(state.zoom * 100)}%`;
    saveState();
  }

  function bindEvents() {
    document.querySelectorAll(".step-tab").forEach((tab) => {
      tab.addEventListener("click", () => setView(tab.dataset.view));
    });

    const openTemplatesBtn = document.getElementById("openTemplatesBtn");
    if (openTemplatesBtn) {
      openTemplatesBtn.addEventListener("click", () => setView("gallery"));
    }

    if (dom.categoryFilter) {
      dom.categoryFilter.addEventListener("change", () => {
        state.category = dom.categoryFilter.value;
        renderGallery();
      });
    }

    if (dom.searchInput) {
      dom.searchInput.addEventListener("input", () => {
        state.search = dom.searchInput.value;
        renderGallery();
      });
    }

    document.getElementById("addHeadingBtn")?.addEventListener("click", () =>
      addBlock("heading", { width: 320, height: 42, fontSize: 22, text: "New Section Heading" })
    );
    document.getElementById("addTextBtn")?.addEventListener("click", () =>
      addBlock("text", { width: 360, height: 80, fontSize: 13, text: "Add your details here..." })
    );
    document.getElementById("addDividerBtn")?.addEventListener("click", () =>
      addBlock("divider", { width: 360, height: 14, thickness: 2 })
    );
    document.getElementById("addRectBtn")?.addEventListener("click", () =>
      addBlock("shape", { shape: "rect", width: 180, height: 120, fill: "#dbeafe", color: "#2563eb", thickness: 2 })
    );
    document.getElementById("addRoundBtn")?.addEventListener("click", () =>
      addBlock("shape", { shape: "round", width: 180, height: 120, fill: "#e0f2fe", color: "#0284c7", thickness: 2 })
    );
    document.getElementById("addCircleBtn")?.addEventListener("click", () =>
      addBlock("shape", { shape: "circle", width: 120, height: 120, fill: "#f1f5f9", color: "#0f172a", thickness: 2 })
    );

    document.getElementById("addPhotoBtn")?.addEventListener("click", () => {
      dom.photoFileInput?.click();
    });

    dom.photoFileInput?.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        addBlock("image", {
          width: 120,
          height: 120,
          src: reader.result
        });
      };
      reader.readAsDataURL(file);
      e.target.value = "";
    });

    dom.pageBgInput?.addEventListener("input", () => {
      state.pageBg = dom.pageBgInput.value;
      renderCanvas();
    });
    dom.pageBgInput?.addEventListener("change", pushHistory);

    document.querySelectorAll(".swatch[data-bg]").forEach((sw) => {
      sw.addEventListener("click", () => {
        state.pageBg = sw.dataset.bg;
        if (dom.pageBgInput) dom.pageBgInput.value = toHexColor(state.pageBg);
        pushHistory();
        renderCanvas();
      });
    });

    dom.snapGridCheck?.addEventListener("change", () => {
      state.snapToGrid = dom.snapGridCheck.checked;
      saveState();
    });

    document.getElementById("undoBtn")?.addEventListener("click", () => {
      const prev = state.history.pop();
      if (!prev) return;
      state.redoStack.push({
        pageBg: state.pageBg,
        fontFamily: state.fontFamily,
        blocks: cloneBlocks(state.blocks)
      });
      state.pageBg = prev.pageBg;
      state.fontFamily = prev.fontFamily;
      state.blocks = prev.blocks;
      state.selectedBlockId = null;
      saveState();
      renderCanvas();
      renderPropsPanel();
    });

    document.getElementById("resetBtn")?.addEventListener("click", () => {
      applyTemplate(state.selectedTemplateId, false);
    });

    document.getElementById("savePdfBtn")?.addEventListener("click", () => {
      window.print();
    });

    document.getElementById("zoomOutBtn")?.addEventListener("click", () => {
      state.zoom = Math.max(0.4, Number((state.zoom - 0.1).toFixed(2)));
      applyZoom();
    });

    document.getElementById("zoomInBtn")?.addEventListener("click", () => {
      state.zoom = Math.min(1.6, Number((state.zoom + 0.1).toFixed(2)));
      applyZoom();
    });

    dom.darkToggleBtn?.addEventListener("click", () => {
      document.body.classList.toggle("dark-mode");
    });

    dom.cvPage?.addEventListener("pointerdown", (e) => {
      if (e.target === dom.cvPage) {
        state.selectedBlockId = null;
        renderCanvas();
        renderPropsPanel();
      }
    });
  }

  function init() {
    const restored = loadState();
    if (!restored) {
      const first = CV_TEMPLATES[0];
      state.selectedTemplateId = first.id;
      state.pageBg = first.bg;
      state.fontFamily = first.fontFamily;
      state.blocks = cloneBlocks(first.blocks);
    }
    if (dom.pageBgInput) dom.pageBgInput.value = toHexColor(state.pageBg);
    if (dom.snapGridCheck) dom.snapGridCheck.checked = state.snapToGrid;
    populateCategoryFilter();
    renderGallery();
    renderCanvas();
    renderPropsPanel();
    applyZoom();
    bindEvents();
  }

  init();
})();
