/* ============================================================
   HCI Mastery · Exam Lab — application logic
   ============================================================ */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const LETTERS = "ABCDEFGHIJ";
  const hasGSAP = typeof window.gsap !== "undefined";

  function shuffle(a) {
    const arr = a.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  /* -------------------- Screen navigation -------------------- */
  const homeBtn = $("#homeBtn");
  const modePill = $("#modePill");
  function show(id, pillText) {
    $$(".screen").forEach(s => s.classList.remove("active"));
    const scr = document.getElementById("screen-" + id);
    scr.classList.add("active");
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
    homeBtn.hidden = (id === "home");
    if (pillText) { modePill.hidden = false; modePill.textContent = pillText; }
    else modePill.hidden = true;
    if (hasGSAP) {
      gsap.fromTo(scr, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: .6, ease: "power3.out" });
    }
  }
  homeBtn.addEventListener("click", () => show("home"));
  $$("[data-home]").forEach(b => b.addEventListener("click", () => show("home")));
  $$("[data-figs]").forEach(b => b.addEventListener("click", () => openFigSelect()));
  $("[data-go='setup']").addEventListener("click", () => show("setup"));
  $("[data-go='figs']").addEventListener("click", () => openFigSelect());

  /* -------------------- Ambient particles -------------------- */
  (function particles() {
    const cv = $("#particles"), ctx = cv.getContext("2d");
    let w, h, dots;
    function resize() {
      w = cv.width = innerWidth; h = cv.height = innerHeight;
      const n = Math.min(60, Math.floor(w * h / 32000));
      dots = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        r: Math.random() * 1.6 + .4,
        vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25,
        a: Math.random() * .5 + .15
      }));
    }
    function tick() {
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        d.x += d.vx; d.y += d.vy;
        if (d.x < 0 || d.x > w) d.vx *= -1;
        if (d.y < 0 || d.y > h) d.vy *= -1;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, 7);
        ctx.fillStyle = `rgba(227,193,120,${d.a})`;
        ctx.fill();
      }
      requestAnimationFrame(tick);
    }
    resize(); tick();
    addEventListener("resize", resize);
  })();

  /* -------------------- Intro animation -------------------- */
  function intro() {
    if (!hasGSAP) { $$(".reveal-up").forEach(e => { e.style.opacity = 1; e.style.transform = "none"; }); animateCounts(); return; }
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.from(".eyebrow", { y: 20, autoAlpha: 0, duration: .7 })
      .from(".hero-title .word", { yPercent: 120, autoAlpha: 0, duration: .9, stagger: .08 }, "-=.3")
      .from(".hero-sub", { y: 20, autoAlpha: 0, duration: .7 }, "-=.5")
      .from(".mode-card", { y: 40, autoAlpha: 0, duration: .8, stagger: .12 }, "-=.4")
      .from(".hero-stats .stat", { y: 20, autoAlpha: 0, duration: .6, stagger: .1, onStart: animateCounts }, "-=.5");
    // gentle aurora drift
    gsap.to(".a1", { x: 60, y: 40, duration: 18, yoyo: true, repeat: -1, ease: "sine.inOut" });
    gsap.to(".a2", { x: -50, y: 30, duration: 22, yoyo: true, repeat: -1, ease: "sine.inOut" });
    gsap.to(".a3", { x: 40, y: -30, duration: 26, yoyo: true, repeat: -1, ease: "sine.inOut" });
  }
  let countsDone = false;
  function animateCounts() {
    if (countsDone) return; countsDone = true;
    $$(".stat-num").forEach(node => {
      const target = +node.dataset.count;
      if (!hasGSAP) { node.textContent = target; return; }
      const o = { v: 0 };
      gsap.to(o, { v: target, duration: 1.6, ease: "power2.out", onUpdate: () => node.textContent = Math.round(o.v) });
    });
  }

  // mode-card sheen follows cursor
  $$(".mode-card").forEach(card => {
    card.addEventListener("pointermove", e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 100) + "%");
      card.style.setProperty("--my", ((e.clientY - r.top) / r.height * 100) + "%");
    });
  });

  /* ============================================================
     MCQ ENGINE
     ============================================================ */
  const cfg = { count: "all", order: "seq", sa: 1 };
  function bindChipGroup(sel, key, cast) {
    $$(sel + " .chip").forEach(ch => ch.addEventListener("click", () => {
      $$(sel + " .chip").forEach(c => c.classList.remove("active"));
      ch.classList.add("active");
      cfg[key] = cast ? cast(ch.dataset) : ch.dataset[key];
    }));
  }
  bindChipGroup("#countGroup", "count", d => d.count);
  bindChipGroup("#orderGroup", "order", d => d.order);
  bindChipGroup("#shuffleAnsGroup", "sa", d => +d.sa);

  const mcq = { pool: [], idx: 0, score: 0, answers: [], locked: false };

  $("#startQuizBtn").addEventListener("click", startQuiz);
  function startQuiz() {
    let list = QUESTIONS.slice();
    if (cfg.order === "shuffle") list = shuffle(list);
    if (cfg.count !== "all") list = list.slice(0, +cfg.count);
    mcq.pool = list.map(q => {
      let order = q.opts.map((_, i) => i);
      if (cfg.sa) order = shuffle(order);
      return {
        n: q.n, q: q.q,
        opts: order.map(i => q.opts[i]),
        correct: order.map(i => q.correct.includes(i)),
        multi: q.correct.length > 1
      };
    });
    mcq.idx = 0; mcq.score = 0; mcq.answers = [];
    show("quiz", "Question Bank");
    renderQuestion();
  }

  const qcard = $("#qcard"), optionsBox = $("#options");
  function renderQuestion() {
    const q = mcq.pool[mcq.idx];
    mcq.locked = false;
    qcard.classList.remove("ok", "bad");
    $("#qIndex").textContent = "Q" + q.n;
    $("#qText").textContent = q.q;
    $("#qMultiBadge").hidden = !q.multi;
    $("#verdict").className = "verdict"; $("#verdict").textContent = "";
    $("#checkBtn").hidden = true; $("#nextBtn").hidden = true;

    // progress
    const total = mcq.pool.length;
    $("#qCounter").textContent = `Question ${mcq.idx + 1} / ${total}`;
    $("#scoreCounter").textContent = `Score ${mcq.score}`;
    const pct = (mcq.idx) / total * 100;
    if (hasGSAP) gsap.to("#progressFill", { width: pct + "%", duration: .5, ease: "power2.out" });
    else $("#progressFill").style.width = pct + "%";

    // options
    optionsBox.innerHTML = "";
    q.sel = q.opts.map(() => false);
    q.opts.forEach((text, i) => {
      const b = document.createElement("button");
      b.className = "option";
      b.innerHTML = `<span class="marker">${LETTERS[i]}</span><span class="opt-body">${escapeHtml(text)}</span><span class="tick">${q.multi ? "" : ""}</span>`;
      b.addEventListener("click", () => onPick(i, b, q));
      optionsBox.appendChild(b);
    });

    if (q.multi) $("#checkBtn").hidden = false;

    if (hasGSAP) {
      gsap.fromTo(qcard, { y: 26, autoAlpha: 0, rotateX: 4 }, { y: 0, autoAlpha: 1, rotateX: 0, duration: .55, ease: "power3.out" });
      gsap.fromTo(".option", { x: 20, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: .45, stagger: .06, ease: "power2.out", delay: .12 });
    }
  }

  function onPick(i, btn, q) {
    if (mcq.locked) return;
    if (q.multi) {
      q.sel[i] = !q.sel[i];
      btn.classList.toggle("selected", q.sel[i]);
    } else {
      // single -> immediate lock + grade
      q.sel = q.opts.map((_, k) => k === i);
      grade(q);
    }
  }

  $("#checkBtn").addEventListener("click", () => {
    const q = mcq.pool[mcq.idx];
    if (!q.sel.some(Boolean)) { nudge($("#checkBtn")); return; }
    grade(q);
  });

  function grade(q) {
    mcq.locked = true;
    $("#checkBtn").hidden = true;
    const optEls = $$(".option", optionsBox);
    const correctSet = q.correct;
    const isRight = q.sel.every((s, i) => s === correctSet[i]);

    optEls.forEach((elm, i) => {
      elm.classList.add("locked");
      const t = elm.querySelector(".tick");
      if (correctSet[i]) { elm.classList.add("correct"); t.textContent = "✓"; }
      if (q.sel[i] && !correctSet[i]) { elm.classList.add("wrong"); t.textContent = "✕"; }
      if (!correctSet[i] && !q.sel[i]) elm.classList.add("dim");
    });

    qcard.classList.add(isRight ? "ok" : "bad");
    const v = $("#verdict");
    v.textContent = isRight ? "✓ Correct" : "✕ " + (q.multi ? "Not quite" : "Incorrect");
    v.className = "verdict show " + (isRight ? "ok" : "bad");
    if (isRight) mcq.score++;
    $("#scoreCounter").textContent = `Score ${mcq.score}`;

    mcq.answers.push({
      n: q.n, q: q.q, multi: q.multi, right: isRight,
      you: q.opts.filter((_, i) => q.sel[i]),
      ans: q.opts.filter((_, i) => correctSet[i])
    });

    $("#nextBtn").hidden = false;
    if (hasGSAP) {
      gsap.fromTo("#nextBtn", { scale: .85, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: .4, ease: "back.out(2)" });
      if (isRight) {
        gsap.fromTo(qcard, { scale: 1 }, { scale: 1.012, duration: .18, yoyo: true, repeat: 1, ease: "power1.inOut" });
        burst(window.innerWidth / 2, window.innerHeight * .35, 26);
      } else {
        gsap.fromTo(qcard, { x: 0 }, { x: 8, duration: .07, yoyo: true, repeat: 5, ease: "power1.inOut" });
      }
    }
  }

  $("#nextBtn").addEventListener("click", () => {
    mcq.idx++;
    if (mcq.idx >= mcq.pool.length) finishQuiz();
    else renderQuestion();
  });

  function finishQuiz() {
    const total = mcq.pool.length, score = mcq.score;
    const pct = Math.round(score / total * 100);
    show("results", "Question Bank");
    $("#progressFill").style.width = "100%";
    $("#ringFrac").textContent = `${score} / ${total}`;
    const grade = pct >= 90 ? "Outstanding — you've mastered it." :
      pct >= 75 ? "Great work. Almost there." :
        pct >= 60 ? "Solid. Review the misses and go again." :
          pct >= 40 ? "Getting there — another pass will help." :
            "Keep practising — repetition wins.";
    $("#resultGrade").textContent = grade;

    const circ = 2 * Math.PI * 96;
    const ring = $("#ringFg");
    ring.style.strokeDasharray = circ;
    ring.style.strokeDashoffset = circ;
    requestAnimationFrame(() => { ring.style.strokeDashoffset = circ * (1 - pct / 100); });

    if (hasGSAP) {
      const o = { v: 0 };
      gsap.to(o, { v: pct, duration: 1.4, ease: "power2.out", onUpdate: () => $("#ringPct").textContent = Math.round(o.v) + "%" });
    } else $("#ringPct").textContent = pct + "%";
    if (pct >= 70) setTimeout(() => bigConfetti(), 500);

    // build review (hidden until requested)
    const rl = $("#reviewList"); rl.hidden = true; rl.innerHTML = "";
    mcq.answers.forEach(a => {
      const item = document.createElement("div");
      item.className = "rev-item";
      const youCls = a.right ? "ok" : "bad";
      item.innerHTML =
        `<div class="rev-q"><span class="rev-n">Q${a.n}</span>${escapeHtml(a.q)}</div>` +
        `<div class="rev-line you ${youCls}"><span class="lbl">Your answer</span><span class="val">${a.you.length ? a.you.map(escapeHtml).join(", ") : "—"} ${a.right ? "✓" : "✕"}</span></div>` +
        (a.right ? "" : `<div class="rev-line ans"><span class="lbl">Correct</span><span class="val">${a.ans.map(escapeHtml).join(", ")}</span></div>`);
      rl.appendChild(item);
    });
  }
  $("#retryBtn").addEventListener("click", () => show("setup"));
  $("#reviewBtn").addEventListener("click", () => {
    const rl = $("#reviewList");
    rl.hidden = !rl.hidden;
    $("#reviewBtn").textContent = rl.hidden ? "Review answers" : "Hide review";
    if (!rl.hidden && hasGSAP) gsap.fromTo(".rev-item", { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .4, stagger: .04 });
  });

  /* ============================================================
     FIGURE ENGINE
     ============================================================ */
  const figState = { i: 0, fig: null, dg: null, sels: [] };

  function openFigSelect() {
    const grid = $("#figGrid"); grid.innerHTML = "";
    FIGURES.forEach((f, i) => {
      const count = f.nodes.filter(n => !n.decorative).length;
      const tile = document.createElement("button");
      tile.className = "fig-tile";
      tile.innerHTML =
        `<div class="fig-no">Figure ${String(i + 1).padStart(2, "0")}</div>` +
        `<h3>${escapeHtml(f.title)}</h3>` +
        `<p>${escapeHtml(f.subtitle)}</p>` +
        `<div class="fig-count">◆ ${count} elements to identify</div>` +
        `<span class="fig-arrow">→</span>`;
      tile.addEventListener("click", () => startFig(i));
      grid.appendChild(tile);
    });
    show("figs", "Figure Lab");
    if (hasGSAP) gsap.fromTo(".fig-tile", { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .55, stagger: .07, ease: "power3.out" });
  }

  function startFig(i) {
    figState.i = i;
    const fig = FIGURES[i];
    figState.fig = fig;
    show("figquiz", "Figure Lab");
    $("#fqTitle").textContent = fig.title;
    $("#fqSub").textContent = fig.subtitle;
    $("#fqProgress").textContent = `Figure ${i + 1} of ${FIGURES.length}`;
    $("#revealWrap").hidden = true;
    $("#fqCheckBtn").style.display = "";
    const res = $("#fqResult"); res.className = "fq-result"; res.textContent = "";
    $("#diagramHint").textContent = "Tap a number on the diagram to find its row — then choose the element it points to.";

    // render diagram in EXAM mode
    const host = $("#diagramHost"); host.innerHTML = "";
    const dg = renderDiagram(fig, "exam");
    figState.dg = dg;
    const card = host.closest(".diagram-card"); if (card) card.style.background = dg.bg || "#fff";
    host.appendChild(dg.svg);

    // build match rows
    const labels = shuffle(dg.quizNodes.map(n => n.label));
    const list = $("#matchList"); list.innerHTML = "";
    figState.sels = dg.quizNodes.map(() => "");
    dg.quizNodes.forEach((node, idx) => {
      const num = idx + 1;
      const row = document.createElement("div");
      row.className = "match-row"; row.dataset.id = node.id; row.dataset.num = num;
      const opts = `<option value="">— choose element —</option>` +
        labels.map(l => `<option value="${escapeAttr(l)}">${escapeHtml(l)}</option>`).join("");
      row.innerHTML =
        `<span class="mr-num">${num}</span>` +
        `<span class="mr-select"><select aria-label="Element ${num}">${opts}</select></span>` +
        `<span class="mr-verdict"></span>`;
      const sel = row.querySelector("select");
      sel.addEventListener("change", () => { figState.sels[idx] = sel.value; pulseNode(node.id); });
      row.addEventListener("click", (e) => { if (e.target.tagName !== "SELECT") highlightRow(idx); });
      list.appendChild(row);

      // clicking the diagram node highlights its row
      const g = dg.nodeEls[node.id];
      if (g) { g.style.cursor = "pointer"; g.addEventListener("click", () => highlightRow(idx)); }
    });

    if (hasGSAP) {
      gsap.fromTo(dg.svg, { autoAlpha: 0, scale: .96 }, { autoAlpha: 1, scale: 1, duration: .7, ease: "power3.out", transformOrigin: "50% 50%" });
      gsap.fromTo(".dg-node", { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: .5, stagger: .05, delay: .15 });
      gsap.fromTo(".match-row", { x: 22, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: .45, stagger: .05, ease: "power2.out" });
    }
  }

  function highlightRow(idx) {
    const rows = $$(".match-row");
    rows.forEach(r => r.classList.remove("active"));
    const row = rows[idx];
    if (!row) return;
    row.classList.add("active");
    row.scrollIntoView({ behavior: "smooth", block: "center" });
    pulseNode(row.dataset.id);
    const sel = row.querySelector("select");
    if (sel) try { sel.focus(); } catch (e) {}
  }
  function pulseNode(id) {
    const g = figState.dg && figState.dg.nodeEls[id];
    if (!g) return;
    g.classList.add("pulse");
    if (hasGSAP) gsap.fromTo(g, { scale: 1 }, { scale: 1.06, duration: .22, yoyo: true, repeat: 1, transformOrigin: "50% 50%", ease: "power1.inOut" });
    setTimeout(() => g.classList.remove("pulse"), 700);
  }

  $("#fqCheckBtn").addEventListener("click", checkFig);
  function checkFig() {
    const fig = figState.fig, dg = figState.dg;
    if (figState.sels.some(s => s === "")) {
      const empty = figState.sels.findIndex(s => s === "");
      highlightRow(empty);
      nudge($("#fqCheckBtn"));
      $("#diagramHint").textContent = "Answer every element before checking.";
      return;
    }
    let correct = 0;
    const rows = $$(".match-row");
    dg.quizNodes.forEach((node, idx) => {
      const ok = figState.sels[idx] === node.label;
      if (ok) correct++;
      const row = rows[idx];
      row.classList.remove("active");
      row.classList.add(ok ? "ok" : "bad");
      row.querySelector(".mr-verdict").textContent = ok ? "✓" : "✕";
      row.querySelector("select").disabled = true;
      const g = dg.nodeEls[node.id];
      if (g) g.classList.add(ok ? "ok" : "bad");
    });

    const total = dg.quizNodes.length;
    const res = $("#fqResult");
    const allRight = correct === total;
    res.className = "fq-result show " + (allRight ? "ok" : correct >= total / 2 ? "mid" : "bad");
    res.textContent = `${correct} / ${total} correct${allRight ? " — flawless!" : ""}`;
    $("#fqCheckBtn").style.display = "none";
    $("#diagramHint").textContent = "Diagram revealed below with the correct labels.";

    // swap diagram to review (labels) keeping the ok/bad colours
    const host = $("#diagramHost");
    const verdicts = {};
    dg.quizNodes.forEach((node, idx) => verdicts[node.id] = figState.sels[idx] === node.label);
    host.innerHTML = "";
    const rev = renderDiagram(fig, "review");
    Object.keys(verdicts).forEach(id => {
      const g = rev.nodeEls[id];
      if (g) g.classList.add(verdicts[id] ? "ok" : "bad");
    });
    const card2 = host.closest(".diagram-card"); if (card2) card2.style.background = rev.bg || "#fff";
    host.appendChild(rev.svg);
    if (hasGSAP) gsap.fromTo(rev.svg, { autoAlpha: 0 }, { autoAlpha: 1, duration: .6 });

    buildReveal(fig, verdicts);
    if (allRight) bigConfetti();
  }

  function buildReveal(fig, verdicts) {
    const wrap = $("#revealWrap"); wrap.hidden = false;
    const grid = $("#revealGrid"); grid.innerHTML = "";
    fig.nodes.filter(n => !n.decorative).forEach((n, idx) => {
      const item = document.createElement("div");
      item.className = "reveal-item";
      const mark = verdicts[n.id] ? `<span style="color:var(--emerald)">✓</span>` : `<span style="color:var(--rose)">✕</span>`;
      item.innerHTML =
        `<div class="ri-head"><span class="ri-num">${idx + 1}</span><span class="ri-name">${escapeHtml(n.label)}</span><span style="margin-left:auto">${mark}</span></div>` +
        (n.role ? `<div class="ri-role">${escapeHtml(n.role)}</div>` : "") +
        `<div class="ri-desc">${escapeHtml(n.desc || "")}</div>`;
      grid.appendChild(item);
    });
    if (hasGSAP) {
      gsap.fromTo(wrap, { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .6, ease: "power3.out" });
      gsap.fromTo(".reveal-item", { y: 22, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .5, stagger: .06, ease: "power2.out", delay: .1 });
    }
    wrap.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  $("#fqAgainBtn").addEventListener("click", () => startFig(figState.i));
  $("#fqNextFigBtn").addEventListener("click", () => {
    const next = (figState.i + 1) % FIGURES.length;
    startFig(next);
  });

  /* -------------------- helpers -------------------- */
  function nudge(elm) {
    if (hasGSAP) gsap.fromTo(elm, { x: 0 }, { x: 6, duration: .06, yoyo: true, repeat: 5, ease: "power1.inOut" });
  }
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function escapeAttr(s) { return escapeHtml(s); }

  /* -------------------- confetti -------------------- */
  const confettiCv = $("#confetti"), cctx = confettiCv.getContext("2d");
  let confParts = [], confRAF = null;
  function sizeConf() { confettiCv.width = innerWidth; confettiCv.height = innerHeight; }
  sizeConf(); addEventListener("resize", sizeConf);
  const COLORS = ["#e3c178", "#fff3d0", "#5fd6ff", "#9b8cff", "#41e0a3"];
  function burst(x, y, n) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, sp = Math.random() * 7 + 3;
      confParts.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 3,
        g: .18 + Math.random() * .1, r: Math.random() * 5 + 3, rot: Math.random() * 6,
        vr: (Math.random() - .5) * .4, c: COLORS[i % COLORS.length], life: 1 });
    }
    if (!confRAF) confRAF = requestAnimationFrame(confTick);
  }
  function bigConfetti() {
    const cx = innerWidth / 2;
    burst(cx - 120, innerHeight * .3, 50);
    burst(cx + 120, innerHeight * .3, 50);
    burst(cx, innerHeight * .25, 60);
  }
  function confTick() {
    cctx.clearRect(0, 0, confettiCv.width, confettiCv.height);
    confParts = confParts.filter(p => p.life > 0 && p.y < confettiCv.height + 40);
    for (const p of confParts) {
      p.x += p.vx; p.y += p.vy; p.vy += p.g; p.rot += p.vr; p.life -= .006;
      cctx.save(); cctx.translate(p.x, p.y); cctx.rotate(p.rot);
      cctx.globalAlpha = Math.max(0, Math.min(1, p.life * 1.4));
      cctx.fillStyle = p.c; cctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * .6);
      cctx.restore();
    }
    if (confParts.length) confRAF = requestAnimationFrame(confTick);
    else { cctx.clearRect(0, 0, confettiCv.width, confettiCv.height); confRAF = null; }
  }

  /* -------------------- boot -------------------- */
  window.addEventListener("load", intro);
})();
