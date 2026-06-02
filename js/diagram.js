/* SVG diagram renderer for the Figure Lab.
   renderDiagram(fig, mode) -> { svg, nodeEls } where mode is "exam" | "review".
   exam  -> quiz nodes show their number.
   review-> quiz nodes show their label. */
(function () {
  const SVGNS = "http://www.w3.org/2000/svg";
  const el = (n, attrs) => {
    const e = document.createElementNS(SVGNS, n);
    if (attrs) for (const k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  };

  function nodeById(fig, id) { return fig.nodes.find(n => n.id === id); }

  // intersection of ray (from center toward target) with node's rounded-rect border
  function edgePoint(node, tx, ty) {
    const cx = node.x, cy = node.y, hw = node.w / 2 + 4, hh = node.h / 2 + 4;
    let dx = tx - cx, dy = ty - cy;
    if (dx === 0 && dy === 0) return { x: cx, y: cy };
    const sx = dx !== 0 ? hw / Math.abs(dx) : Infinity;
    const sy = dy !== 0 ? hh / Math.abs(dy) : Infinity;
    const t = Math.min(sx, sy);
    return { x: cx + dx * t, y: cy + dy * t };
  }

  function wrap(text, maxChars) {
    const words = String(text).split(/\s+/);
    const lines = []; let cur = "";
    for (const w of words) {
      const cand = cur ? cur + " " + w : w;
      if (cand.length > maxChars && cur) { lines.push(cur); cur = w; }
      else cur = cand;
    }
    if (cur) lines.push(cur);
    return lines;
  }

  function renderDiagram(fig, mode) {
    const svg = el("svg", { viewBox: fig.viewBox, role: "img" });
    svg.setAttribute("aria-label", fig.title);

    // ---- defs: arrow markers ----
    const defs = el("defs");
    const marker = (id, color, reverse) => {
      const m = el("marker", {
        id, viewBox: "0 0 10 10", refX: "8", refY: "5",
        markerWidth: "7", markerHeight: "7",
        orient: reverse ? "auto-start-reverse" : "auto"
      });
      m.appendChild(el("path", { d: "M0,0 L10,5 L0,10 z", fill: color }));
      defs.appendChild(m);
    };
    marker("arrowFlow", "rgba(150,170,210,.75)");
    marker("arrowCtrl", "rgba(227,193,120,.8)");
    marker("arrowArc", "rgba(155,140,255,.85)");
    marker("arrowFlowR", "rgba(150,170,210,.75)", true);
    marker("arrowCtrlR", "rgba(227,193,120,.8)", true);
    svg.appendChild(defs);

    const gEdges = el("g"); svg.appendChild(gEdges);
    const gDeco = el("g"); svg.appendChild(gDeco);
    const gNodes = el("g"); svg.appendChild(gNodes);

    // ---- decorative containers (e.g. cloud) drawn behind everything ----
    fig.nodes.filter(n => n.decorative).forEach(n => {
      const shape = el("rect", {
        x: n.x - n.w / 2, y: n.y - n.h / 2, width: n.w, height: n.h,
        rx: Math.min(n.h / 2, 70), class: n.id === "cloud" ? "dg-cloud" : "dg-container-bg"
      });
      gDeco.appendChild(shape);
    });

    // ---- headers ----
    (fig.headers || []).forEach(h => {
      const t = el("text", { x: h.x, y: h.y, class: "dg-header", "font-size": "15" });
      t.textContent = h.text;
      gDeco.appendChild(t);
    });

    // ---- edges ----
    (fig.edges || []).forEach(e => {
      const a = nodeById(fig, e.from), b = nodeById(fig, e.to);
      if (!a || !b) return;
      if (e.kind === "arc-top" || e.kind === "arc-bottom") {
        const dir = e.kind === "arc-top" ? -1 : 1;
        const p1 = { x: a.x, y: a.y + dir * (a.h / 2 - 6) };
        const p2 = { x: b.x, y: b.y + dir * (b.h / 2 - 6) };
        const midY = (p1.y + p2.y) / 2 + dir * 92;
        const path = el("path", {
          d: `M${p1.x},${p1.y} Q${(p1.x + p2.x) / 2},${midY} ${p2.x},${p2.y}`,
          class: "dg-edge", "marker-end": "url(#arrowArc)",
          stroke: "rgba(155,140,255,.55)", "stroke-width": "2.4"
        });
        gEdges.appendChild(path);
        return;
      }
      const pa = edgePoint(a, b.x, b.y);
      const pb = edgePoint(b, a.x, a.y);
      const cls = "dg-edge" + (e.kind === "ctrl" ? " ctrl" : e.kind === "thin" ? " thin" : "");
      const line = el("line", { x1: pa.x, y1: pa.y, x2: pb.x, y2: pb.y, class: cls });
      if (e.kind !== "thin") {
        line.setAttribute("marker-end", e.kind === "ctrl" ? "url(#arrowCtrl)" : "url(#arrowFlow)");
        if (e.both) line.setAttribute("marker-start", e.kind === "ctrl" ? "url(#arrowCtrlR)" : "url(#arrowFlowR)");
      }
      gEdges.appendChild(line);
    });

    // ---- quiz nodes ----
    const quizNodes = fig.nodes.filter(n => !n.decorative);
    const nodeEls = {};
    quizNodes.forEach((n, i) => {
      const num = i + 1;
      const g = el("g", { class: "dg-node", "data-id": n.id, "data-num": num });
      const isContainer = !!n.container;
      const rect = el("rect", {
        x: n.x - n.w / 2, y: n.y - n.h / 2, width: n.w, height: n.h,
        rx: n.shape === "ellipse" ? n.h / 2 : (isContainer ? 18 : 13),
        class: isContainer ? "dg-container-bg" : "dg-node-bg"
      });
      g.appendChild(rect);

      if (mode === "exam") {
        if (isContainer) {
          // number badge in the corner so children stay readable
          const bx = n.x - n.w / 2 + 22, by = n.y - n.h / 2 + 22;
          const badge = el("circle", { cx: bx, cy: by, r: 16, fill: "rgba(95,214,255,.14)", stroke: "rgba(95,214,255,.4)" });
          const bt = el("text", { x: bx, y: by, class: "dg-num", "font-size": "18" });
          bt.textContent = num; g.appendChild(badge); g.appendChild(bt);
        } else {
          const t = el("text", { x: n.x, y: n.y, class: "dg-num", "font-size": "32" });
          t.textContent = num; g.appendChild(t);
        }
      } else {
        // review -> labels
        const fs = n.h <= 52 ? 15 : (isContainer ? 17 : 17.5);
        const maxChars = Math.max(8, Math.floor((n.w - 18) / (fs * 0.55)));
        const lines = wrap(n.label, maxChars);
        const lh = fs * 1.16;
        let topY;
        if (isContainer) {
          topY = n.y - n.h / 2 + 20; // title near top of container
        } else {
          topY = n.y - ((lines.length - 1) * lh) / 2;
        }
        lines.forEach((ln, li) => {
          const t = el("text", { x: n.x, y: topY + li * lh, class: "dg-label", "font-size": fs });
          t.textContent = ln; g.appendChild(t);
        });
      }
      gNodes.appendChild(g);
      nodeEls[n.id] = g;
    });

    return { svg, nodeEls, quizNodes };
  }

  window.renderDiagram = renderDiagram;
})();
