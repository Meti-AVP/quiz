/* Faithful SVG diagram renderer for the Figure Lab.
   Reproduces the original figures' colours, shapes and layout.
   renderDiagram(fig, mode) -> { svg, nodeEls, quizNodes, bg }
   mode "exam"  -> quiz nodes show a numbered badge (no label)
   mode "review"-> quiz nodes show their label text. */
(function () {
  const SVGNS = "http://www.w3.org/2000/svg";
  const SANS = "Arial, Helvetica, 'Plus Jakarta Sans', sans-serif";
  const SERIF = "Georgia, 'Times New Roman', 'Playfair Display', serif";

  const PAL = {
    cream:  { fill: "#f4ecae", stroke: "#cbb45f", text: "#1d1c10", shadow: true },
    gold:   { fill: "#f2d24c", stroke: "#b8932c", text: "#241c05", shadow: true },
    blue:   { fill: "#79c4e2", stroke: "#4ea7cd", text: "#0f2230", shadow: true },
    bubble: { fill: "#bccde6", stroke: "#93a9cc", text: "#13233a", shadow: false },
    white:  { fill: "#ffffff", stroke: "#3a3a3a", text: "#161616", shadow: false },
    plain:  { fill: "none",    stroke: "none",    text: "#161616", shadow: false }
  };
  const LAV = "#a99ed3", PURPLE = "#b29cd0", BLACK = "#2b2b2b";

  const el = (n, a) => { const e = document.createElementNS(SVGNS, n); if (a) for (const k in a) e.setAttribute(k, a[k]); return e; };
  const nodeById = (fig, id) => fig.nodes.find(n => n.id === id) || (fig.decor || []).find(d => d.id === id);

  function edgePoint(node, tx, ty, pad) {
    const cx = node.x, cy = node.y, hw = node.w / 2 + (pad || 4), hh = node.h / 2 + (pad || 4);
    let dx = tx - cx, dy = ty - cy;
    if (!dx && !dy) return { x: cx, y: cy };
    const t = Math.min(dx ? hw / Math.abs(dx) : Infinity, dy ? hh / Math.abs(dy) : Infinity);
    return { x: cx + dx * t, y: cy + dy * t };
  }
  function wrap(text, maxChars) {
    const words = String(text).split(/\s+/), lines = []; let cur = "";
    for (const w of words) { const c = cur ? cur + " " + w : w; if (c.length > maxChars && cur) { lines.push(cur); cur = w; } else cur = c; }
    if (cur) lines.push(cur); return lines;
  }
  function multiText(parent, lines, cx, cy, fs, fill, weight, anchor) {
    const lh = fs * 1.18, top = cy - ((lines.length - 1) * lh) / 2;
    lines.forEach((ln, i) => {
      const t = el("text", { x: cx, y: top + i * lh, "font-family": SANS, "font-size": fs,
        "font-weight": weight || 600, fill, "text-anchor": anchor || "middle", "dominant-baseline": "central" });
      t.textContent = ln; parent.appendChild(t);
    });
  }

  function renderDiagram(fig, mode) {
    const t = fig.theme || {};
    const bg = t.bg || "#ffffff";
    const svg = el("svg", { viewBox: fig.viewBox, role: "img" });
    svg.setAttribute("aria-label", fig.title);

    const defs = el("defs");
    // soft drop shadow for boxes
    const fil = el("filter", { id: "softsh", x: "-20%", y: "-20%", width: "140%", height: "140%" });
    fil.appendChild(el("feDropShadow", { dx: "0", dy: "2.5", stdDeviation: "2.5", "flood-color": "#000000", "flood-opacity": "0.28" }));
    defs.appendChild(fil);
    const mk = (id, color, w) => {
      const m = el("marker", { id, viewBox: "0 0 10 10", refX: "8.5", refY: "5", markerWidth: w || 7, markerHeight: w || 7, orient: "auto" });
      m.appendChild(el("path", { d: "M0,0 L10,5 L0,10 z", fill: color })); defs.appendChild(m);
      const mr = el("marker", { id: id + "R", viewBox: "0 0 10 10", refX: "1.5", refY: "5", markerWidth: w || 7, markerHeight: w || 7, orient: "auto-start-reverse" });
      mr.appendChild(el("path", { d: "M0,0 L10,5 L0,10 z", fill: color })); defs.appendChild(mr);
    };
    mk("mkBlack", BLACK, 7); mk("mkLav", LAV, 8); mk("mkPurple", PURPLE, 9);
    svg.appendChild(defs);

    const gBack = el("g"); const gEdge = el("g"); const gNode = el("g"); const gFront = el("g");
    svg.appendChild(gBack); svg.appendChild(gEdge); svg.appendChild(gNode); svg.appendChild(gFront);

    /* ---------- decor ---------- */
    (fig.decor || []).forEach(d => {
      const layer = d.z === "front" ? gFront : gBack;
      drawDecor(layer, d);
    });
    (fig.headers || []).forEach(h => {
      const tx = el("text", { x: h.x, y: h.y, "font-family": SANS, "font-size": h.size || 16, "font-weight": 700, fill: "#222", "text-anchor": "middle" });
      tx.textContent = h.text; gFront.appendChild(tx);
    });

    /* ---------- edges ---------- */
    (fig.edges || []).forEach(e => drawEdge(gEdge, fig, e));

    /* ---------- nodes ---------- */
    const quiz = fig.nodes;
    const nodeEls = {};
    quiz.forEach((n, i) => {
      const g = el("g", { class: "dg-node", "data-id": n.id });
      const p = PAL[n.style] || PAL.plain;
      // shape
      if (n.type === "box" || n.type === "blue" || n.type === "cream" || n.type === "gold") {
        const r = el("rect", { x: n.x - n.w / 2, y: n.y - n.h / 2, width: n.w, height: n.h,
          rx: n.rx != null ? n.rx : (n.style === "blue" ? 14 : 6), class: "dg-shape",
          fill: p.fill, stroke: p.stroke, "stroke-width": 1.4 });
        if (p.shadow) r.setAttribute("filter", "url(#softsh)");
        g.appendChild(r);
      } else if (n.type === "ellipse") {
        g.appendChild(el("ellipse", { cx: n.x, cy: n.y, rx: n.w / 2, ry: n.h / 2, class: "dg-shape",
          fill: p.fill, stroke: p.stroke, "stroke-width": 1.6 }));
      } else if (n.type === "bubble") {
        const e2 = el("ellipse", { cx: n.x, cy: n.y, rx: n.w / 2, ry: n.h / 2, class: "dg-shape",
          fill: p.fill, stroke: p.stroke, "stroke-width": 1.2 });
        g.appendChild(e2);
      } else { // textlabel / textline -> invisible hit area for outline highlight
        g.appendChild(el("rect", { x: n.x - n.w / 2, y: n.y - n.h / 2, width: n.w, height: n.h, rx: 8,
          class: "dg-shape", fill: "transparent", stroke: "transparent", "stroke-width": 2 }));
      }

      if (mode === "exam") {
        const rad = n.h <= 42 ? 12.5 : 16;
        g.appendChild(el("circle", { cx: n.x, cy: n.y, r: rad, fill: "#ffffff", stroke: "#22324d", "stroke-width": 2, class: "dg-badge" }));
        const num = el("text", { x: n.x, y: n.y + 0.5, "font-family": "'Space Grotesk', " + SANS, "font-size": rad * 1.05,
          "font-weight": 700, fill: "#16233b", "text-anchor": "middle", "dominant-baseline": "central" });
        num.textContent = i + 1; g.appendChild(num);
      } else {
        const fs = n.fs || (n.type === "ellipse" ? 13 : n.h <= 44 ? 12.5 : 14);
        const maxChars = Math.max(7, Math.floor((n.w - 14) / (fs * 0.54)));
        const label = n.type === "ellipse" ? n.label.toUpperCase() : n.label;
        multiText(g, wrap(label, maxChars), n.x, n.y, fs, p.text, n.bold ? 700 : (n.type === "textlabel" ? 600 : 600));
      }
      gNode.appendChild(g);
      nodeEls[n.id] = g;
    });

    return { svg, nodeEls, quizNodes: quiz, bg };
  }

  /* ---------- decor drawing ---------- */
  function drawDecor(layer, d) {
    if (d.kind === "rrect") {
      layer.appendChild(el("rect", { x: d.x - d.w / 2, y: d.y - d.h / 2, width: d.w, height: d.h, rx: d.rx || 16,
        fill: d.fill || PAL.blue.fill, stroke: d.stroke || PAL.blue.stroke, "stroke-width": 1.4,
        filter: d.shadow ? "url(#softsh)" : null }));
    } else if (d.kind === "cloud") {
      const g = el("g");
      const cx = d.x, cy = d.y, w = d.w, h = d.h;
      const blobs = [
        [cx - w * 0.30, cy + h * 0.05, w * 0.30, h * 0.42],
        [cx - w * 0.05, cy - h * 0.18, w * 0.30, h * 0.46],
        [cx + w * 0.22, cy - h * 0.05, w * 0.28, h * 0.42],
        [cx + w * 0.36, cy + h * 0.12, w * 0.22, h * 0.34],
        [cx - w * 0.42, cy + h * 0.16, w * 0.20, h * 0.30],
        [cx, cy + h * 0.20, w * 0.42, h * 0.34]
      ];
      blobs.forEach(b => g.appendChild(el("ellipse", { cx: b[0], cy: b[1], rx: b[2], ry: b[3],
        fill: "#cdd9ea", stroke: "#b3c2da", "stroke-width": 1 })));
      layer.appendChild(g);
    } else if (d.kind === "fatArrow") {
      drawFat(layer, d.x1, d.y1, d.x2, d.y2);
    } else if (d.kind === "smallArrow") {
      const ln = el("line", { x1: d.x1, y1: d.y1, x2: d.x2, y2: d.y2, stroke: d.color || BLACK,
        "stroke-width": d.w || 1.6, "marker-end": "url(#" + (d.color === "#d8473f" ? "mkBlack" : "mkBlack") + ")" });
      // use coloured marker by recolouring via separate markers if needed; black default
      if (d.color === "#d8473f") { ln.setAttribute("marker-end", "url(#mkRed)"); ensureRed(layer.ownerSVGElement || layer); }
      layer.appendChild(ln);
    } else if (d.kind === "eye") {
      drawEye(layer, d.x, d.y, d.s || 1);
    } else if (d.kind === "hand") {
      drawHand(layer, d.x, d.y, d.s || 1);
    } else if (d.kind === "title") {
      const m = el("text", { x: d.x, y: d.y, "font-family": SERIF, "font-size": d.size || 28, "font-weight": 700,
        fill: "#1a1a1a", "text-anchor": "middle" });
      m.textContent = d.main; layer.appendChild(m);
      if (d.sub) { const s = el("text", { x: d.x, y: d.y + (d.gap || 30), "font-family": SERIF, "font-size": d.subSize || 17,
        "font-weight": 700, fill: "#1a1a1a", "text-anchor": "middle" }); s.textContent = d.sub; layer.appendChild(s); }
      if (d.underline) layer.appendChild(el("line", { x1: d.x - d.underline / 2, y1: d.y + 8, x2: d.x + d.underline / 2, y2: d.y + 8, stroke: "#1a1a1a", "stroke-width": 1.5 }));
    } else if (d.kind === "text") {
      const tx = el("text", { x: d.x, y: d.y, "font-family": d.serif ? SERIF : SANS, "font-size": d.size || 14,
        "font-weight": d.weight || 600, fill: d.color || "#333", "text-anchor": "middle", "dominant-baseline": "central",
        "font-style": d.italic ? "italic" : "normal" });
      tx.textContent = d.t; layer.appendChild(tx);
    }
  }
  function ensureRed(svg) {
    if (!svg || svg.querySelector("#mkRed")) return;
    const defs = svg.querySelector("defs"); if (!defs) return;
    const m = el("marker", { id: "mkRed", viewBox: "0 0 10 10", refX: "8.5", refY: "5", markerWidth: 6, markerHeight: 6, orient: "auto" });
    m.appendChild(el("path", { d: "M0,0 L10,5 L0,10 z", fill: "#d8473f" })); defs.appendChild(m);
  }
  function drawFat(layer, x1, y1, x2, y2) {
    layer.appendChild(el("line", { x1, y1, x2, y2, stroke: LAV, "stroke-width": 13, "stroke-linecap": "round",
      opacity: .85, "marker-end": "url(#mkLav)" }));
  }
  function drawEye(layer, cx, cy, s) {
    const g = el("g", { stroke: "#555", "stroke-width": 1.6, fill: "none" });
    g.appendChild(el("path", { d: `M${cx - 26 * s},${cy} Q${cx},${cy - 16 * s} ${cx + 26 * s},${cy} Q${cx},${cy + 16 * s} ${cx - 26 * s},${cy} Z` }));
    g.appendChild(el("circle", { cx: cx - 6 * s, cy, r: 6 * s, fill: "#555" }));
    g.appendChild(el("line", { x1: cx - 26 * s, y1: cy, x2: cx - 44 * s, y2: cy }));
    layer.appendChild(g);
  }
  function drawHand(layer, cx, cy, s) {
    // simple hand silhouette (palm + 4 fingers + thumb), outline only
    const d = `M${cx - 14 * s},${cy + 26 * s}
      L${cx - 16 * s},${cy - 2 * s} Q${cx - 16 * s},${cy - 10 * s} ${cx - 11 * s},${cy - 10 * s} Q${cx - 6 * s},${cy - 10 * s} ${cx - 6 * s},${cy - 2 * s}
      L${cx - 6 * s},${cy - 22 * s} Q${cx - 6 * s},${cy - 28 * s} ${cx - 1 * s},${cy - 28 * s} Q${cx + 4 * s},${cy - 28 * s} ${cx + 4 * s},${cy - 22 * s}
      L${cx + 4 * s},${cy - 26 * s} Q${cx + 4 * s},${cy - 32 * s} ${cx + 9 * s},${cy - 32 * s} Q${cx + 14 * s},${cy - 32 * s} ${cx + 14 * s},${cy - 26 * s}
      L${cx + 14 * s},${cy - 20 * s} Q${cx + 14 * s},${cy - 26 * s} ${cx + 19 * s},${cy - 26 * s} Q${cx + 24 * s},${cy - 26 * s} ${cx + 24 * s},${cy - 18 * s}
      L${cx + 24 * s},${cy + 4 * s} Q${cx + 24 * s},${cy + 26 * s} ${cx + 6 * s},${cy + 28 * s} Z`;
    layer.appendChild(el("path", { d, fill: "none", stroke: "#555", "stroke-width": 1.6, "stroke-linejoin": "round" }));
  }

  /* ---------- edges ---------- */
  function drawEdge(layer, fig, e) {
    const a = nodeById(fig, e.from), b = nodeById(fig, e.to);
    if (!a || !b) return;
    const type = e.type || "black";
    if (type === "arcTop" || type === "arcBottom") {
      const dir = type === "arcTop" ? -1 : 1;
      const p1 = { x: a.x + (e.dx1 || 0), y: a.y + dir * (a.h / 2 - 4) };
      const p2 = { x: b.x + (e.dx2 || 0), y: b.y + dir * (b.h / 2 - 4) };
      const midY = (p1.y + p2.y) / 2 + dir * (e.bow || 95);
      layer.appendChild(el("path", { d: `M${p1.x},${p1.y} Q${(p1.x + p2.x) / 2},${midY} ${p2.x},${p2.y}`,
        fill: "none", stroke: PURPLE, "stroke-width": 13, "stroke-linecap": "round", opacity: .8, "marker-end": "url(#mkPurple)" }));
      return;
    }
    const pad = a.type === "ellipse" ? 2 : 4;
    const pa = edgePoint(a, b.x, b.y, pad), pb = edgePoint(b, a.x, a.y, pad);
    if (type === "fat") {
      drawFat(layer, pa.x, pa.y, pb.x, pb.y);
      return;
    }
    if (type === "black") {
      if (e.curve) {
        const mx = (pa.x + pb.x) / 2, my = (pa.y + pb.y) / 2;
        const dx = pb.x - pa.x, dy = pb.y - pa.y, len = Math.hypot(dx, dy) || 1;
        const ox = -dy / len * e.curve, oy = dx / len * e.curve;
        const ln = el("path", { d: `M${pa.x},${pa.y} Q${mx + ox},${my + oy} ${pb.x},${pb.y}`, fill: "none",
          stroke: BLACK, "stroke-width": 1.8, "marker-end": "url(#mkBlack)" });
        if (e.both) ln.setAttribute("marker-start", "url(#mkBlackR)");
        layer.appendChild(ln);
      } else if (e.both) {
        // two parallel one-way arrows
        const dx = pb.x - pa.x, dy = pb.y - pa.y, len = Math.hypot(dx, dy) || 1;
        const ox = -dy / len * 5, oy = dx / len * 5;
        layer.appendChild(el("line", { x1: pa.x + ox, y1: pa.y + oy, x2: pb.x + ox, y2: pb.y + oy, stroke: BLACK, "stroke-width": 1.7, "marker-end": "url(#mkBlack)" }));
        layer.appendChild(el("line", { x1: pb.x - ox, y1: pb.y - oy, x2: pa.x - ox, y2: pa.y - oy, stroke: BLACK, "stroke-width": 1.7, "marker-end": "url(#mkBlack)" }));
      } else {
        layer.appendChild(el("line", { x1: pa.x, y1: pa.y, x2: pb.x, y2: pb.y, stroke: BLACK, "stroke-width": 1.8, "marker-end": "url(#mkBlack)" }));
      }
    }
  }

  window.renderDiagram = renderDiagram;
})();
