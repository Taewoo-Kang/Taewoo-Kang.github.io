(() => {
  const DATA = window.BLOG_DATA;
  const I18N = DATA.I18N;
  const POSTS = DATA.POSTS;
  const CONCEPTS = DATA.CONCEPTS;
  const SHORT = DATA.SHORT;
  const EDGES = DATA.EDGES;
  const FORMULA_TIPS = DATA.FORMULA_TIPS;
  const THEME_KEY = "blog-theme";
  const LANG_KEY = "blog-lang";

  const $ = (id) => document.getElementById(id);
  const postById = (id) => POSTS.find((p) => p.id === id);

  function pathLang() {
    const path = location.pathname.replace(/\/+$/, "") || "/";
    if (path === "/en" || path.startsWith("/en/")) return "en";
    if (path === "/ko" || path.startsWith("/ko/")) return "ko";
    return null;
  }

  function pathFilter() {
    const path = location.pathname.replace(/\/+$/, "") || "/";
    if (path.endsWith("/physical-ai")) return "physical";
    if (path.endsWith("/agentic-systems")) return "agents";
    return "all";
  }

  function filterPath(nextLang, nextFilter) {
    if (nextFilter === "physical") return `/${nextLang}/physical-ai/`;
    if (nextFilter === "agents") return `/${nextLang}/agentic-systems/`;
    return `/${nextLang}/`;
  }

  function pageSlug() {
    const path = location.pathname.replace(/\/+$/, "") || "/";
    if (path.endsWith("/physical-ai")) return "physical-ai";
    if (path.endsWith("/agentic-systems")) return "agentic-systems";
    if (path.endsWith("/about")) return "about";
    return "";
  }

  function pageHref(nextLang, slug = pageSlug(), hash = "") {
    return slug ? `/${nextLang}/${slug}/${hash}` : `/${nextLang}/${hash}`;
  }

  function locationTrail() {
    return `${location.search || ""}${location.hash || ""}`;
  }

  function conceptSlug(id) {
    if (id === "physical") return "physical-ai";
    if (id === "agents") return "agentic-systems";
    return "";
  }

  function storedTheme() {
    try {
      const value = localStorage.getItem(THEME_KEY);
      return value === "light" || value === "dark" ? value : "dark";
    } catch {
      return "dark";
    }
  }

  function storedLang() {
    try {
      const value = localStorage.getItem(LANG_KEY);
      return value === "en" || value === "ko" ? value : "ko";
    } catch {
      return "ko";
    }
  }

  let lang = pathLang() || document.documentElement.dataset.lang || storedLang();
  let theme = storedTheme();
  let filter = pathFilter();
  let activePost = null;
  let hoverId = null;
  let drag = null;
  const graphs = [];

  const t = (key) => I18N[lang][key];
  const labelOf = (id) => {
    const post = postById(id);
    if (post) return post[lang].title;
    return CONCEPTS[id] ? CONCEPTS[id][lang] : id;
  };
  const shortLabelOf = (id, mode) => {
    const compact = mode !== "full" || window.innerWidth < 720;
    if (!compact) return labelOf(id);
    if (SHORT[id]) return SHORT[id][lang];
    if (CONCEPTS[id]) return lang === "ko" ? CONCEPTS[id].shortKo : CONCEPTS[id].shortEn;
    return labelOf(id);
  };

  function persistLang(next) {
    try { localStorage.setItem(LANG_KEY, next); } catch { /* ignore quota */ }
  }

  function persistTheme(next) {
    try { localStorage.setItem(THEME_KEY, next); } catch { /* ignore quota */ }
  }

  function langHref(next, hash = "") {
    return pageHref(next, pageSlug(), hash);
  }

  function applyDocumentLang() {
    document.documentElement.lang = lang;
    document.documentElement.dataset.lang = lang;
    persistLang(lang);
  }

  function applyI18n() {
    applyDocumentLang();
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    const brandEl = document.querySelector(".brand-name");
    if (brandEl) {
      brandEl.textContent = window.innerWidth <= 430 ? (I18N[lang].brandShort || t("brand")) : t("brand");
    }
    if ($("paletteInput")) $("paletteInput").placeholder = t("search");
    $("themeBtn").textContent = theme === "dark" ? "🌙" : "☀️";
    $("langBtn").textContent = lang === "ko" ? "KO / EN" : "EN / KO";
    $("brandLink").setAttribute("href", `/${lang}/`);
    const slug = pageSlug();
    const pageTitle = slug === "physical-ai" ? "Physical AI" : slug === "agentic-systems" ? "Agentic Systems" : slug === "about" ? "About" : t("title");
    document.title = `${pageTitle} · Taewoo Kang`;
    markNav();
    const desc = t("description");
    document.querySelector('meta[name="description"]')?.setAttribute("content", desc);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", desc);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute("content", desc);
    if ($("bento")) renderBento();
    if ($("about")) renderAbout();
    if (activePost) openReader(activePost, false);
    graphs.forEach((g) => g.rebuildLabels());
  }

  function markNav() {
    const slug = pageSlug();
    document.querySelectorAll(".nav-links a[data-page]").forEach((link) => {
      const active = link.dataset.page === slug;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  function setTheme(next) {
    theme = next === "light" ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    persistTheme(theme);
    $("themeBtn").textContent = theme === "dark" ? "🌙" : "☀️";
  }

  function setLang(next, { navigate = true } = {}) {
    const value = next === "en" ? "en" : "ko";
    lang = value;
    persistLang(lang);
    if (navigate && pathLang() !== lang) {
      location.assign(`${pageHref(lang)}${locationTrail()}`);
      return;
    }
    applyI18n();
  }

  function formulaHTML() {
    const tips = FORMULA_TIPS[lang];
    return `<span class="sym" tabindex="0">π*(s)<span class="tip">${tips.pi}</span></span> = arg max<sub>a</sub> 𝔼[r + <span class="sym" tabindex="0">γ<span class="tip">${tips.gamma}</span></span> <span class="sym" tabindex="0">V*(s′)<span class="tip">${tips.v}</span></span>]`;
  }

  const MARKS = {
    naver: `<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 13V3h2.2L11 9.4V3H13v10h-2.2L5 6.6V13H3Z" fill="currentColor"/></svg>`,
    lg: `<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="5.2" stroke="currentColor" stroke-width="1.4"/><path d="M8 4.6v3.6h3.2" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>`,
    tmax: `<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 4.2h10M8 4.2V13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,
    snu: `<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2.5 6.2 8 3.4l5.5 2.8L8 9 2.5 6.2Z" stroke="currentColor" stroke-width="1.3"/><path d="M4.4 7.4v3.1c0 .8 1.6 1.6 3.6 1.6s3.6-.8 3.6-1.6V7.4" stroke="currentColor" stroke-width="1.3"/></svg>`,
    hyu: `<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 3.5v9M12 3.5v9M4 8h8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`
  };

  function renderAbout() {
    const ko = lang === "ko";
    const rows = ko ? [
      ["naver", "네이버랩스", "로봇 소프트웨어 엔지니어", "2025.10 – 현재", "로봇 전용 OS 및 소프트웨어 개발"],
      ["lg", "LG전자", "소프트웨어 엔지니어", "2024.09 – 2025.10", "멀티플랫폼 협업 화이트보드 소프트웨어 개발"],
      ["tmax", "티맥스클라우드", "시스템 소프트웨어 엔지니어", "2020.02 – 2024.09", "데스크톱·크로스플랫폼 오피스, 원격데스크톱 뷰어, 실시간 화상회의 서버 엔진 개발"],
      ["snu", "서울대학교", "전기·정보공학부 석사", "2020", `<a href="https://lds-lab.github.io/People/" target="_blank" rel="noreferrer">학습 및 의사결정 시스템 연구실</a> (지도교수 양인순)`],
      ["hyu", "한양대학교", "전기공학과 학사", "2018", ""]
    ] : [
      ["naver", "NAVER LABS", "Robotics Software Engineer", "2025.10 – Present", "Robot OS and software"],
      ["lg", "LG Electronics", "Software Engineer", "2024.09 – 2025.10", "Multi-platform collaboration whiteboard software"],
      ["tmax", "TmaxCloud", "System Software Engineer", "2020.02 – 2024.09", "Desktop and cross-platform office, remote desktop viewer, real-time video meeting server engine"],
      ["snu", "Seoul National University", "M.S., Electrical and Computer Engineering", "2020", `<a href="https://lds-lab.github.io/People/" target="_blank" rel="noreferrer">Learning and Decision Systems Lab</a> (Advisor: Insoon Yang)`],
      ["hyu", "Hanyang University", "B.S., Electrical Engineering", "2018", ""]
    ];
    const career = rows.slice(0, 3);
    const edu = rows.slice(3);
    const item = ([mark, org, role, when, sub]) => `
      <article class="cv-item">
        <div class="logo-badge">${MARKS[mark]}</div>
        <div>
          <div class="cv-top">
            <div class="cv-title">${org} <span>· ${role}</span></div>
            <div class="cv-when">${when}</div>
          </div>
          ${sub ? `<p class="cv-sub">${sub}</p>` : ""}
        </div>
      </article>`;
    $("about").innerHTML = `
      <div class="section-kicker">About</div>
      <h2 class="about-name">${ko ? "강태우" : "Taewoo Kang"}</h2>
      <p class="about-lead">${t("lede")}</p>
      <div class="about-body">
        ${ko ? `
          <p>전기공학을 전공하던 중 알파고를 계기로 의사결정과 제어에 흥미를 느껴, <a href="https://lds-lab.github.io" target="_blank" rel="noreferrer">서울대학교 학습 및 의사결정 시스템 연구실</a>에서 딥러닝과 강화학습을 공부하며 석사 학위를 받았습니다.</p>
          <p>졸업 후에는 티맥스클라우드와 LG전자에서 오피스, 원격데스크톱, 실시간 화상회의 서버와 멀티플랫폼 협업 소프트웨어를 개발하며 바닥부터 시스템을 다루는 경험을 쌓았습니다. 업무 밖에서는 통신 분야 연구자와 멀티에이전트 강화학습 논문을 함께 썼습니다. 그때 따로 찍어 둔 점들이 지금은 네이버랩스에서 로봇 OS와 소프트웨어를 개발하는 일로 이어졌습니다.</p>
          <p>이 블로그에서는 학회와 공개 논문, 오픈소스 생태계에서 나오는 피지컬 AI와 에이전틱 시스템의 흐름을 엔지니어의 시선으로 비평하고, 시뮬레이션과 개인 실험 환경에서 직접 재현·검증한 과정을 기록합니다. 특히 학습된 정책과 에이전트가 실제 시스템의 실행·검증 경계에서 어떻게 실패하고 신뢰를 확보하는지에 관심을 두고 있습니다.</p>
        ` : `
          <p>While studying electrical engineering, AlphaGo drew me toward decision-making and control. I earned a master's degree at the <a href="https://lds-lab.github.io" target="_blank" rel="noreferrer">Learning and Decision Systems Lab at Seoul National University</a>, studying deep learning and reinforcement learning.</p>
          <p>After graduation I built office software, remote desktop tools, real-time video meeting servers, and multi-platform collaboration software at TmaxCloud and LG Electronics. Outside work, I co-authored a multi-agent reinforcement learning paper with communications researchers. Those separate points now continue in robot OS and software work at NAVER LABS.</p>
          <p>This blog reviews, from an engineer's point of view, the flow of Physical AI and Agentic Systems coming from conferences, public papers, and the open-source ecosystem, and records how I reproduce and verify that work in simulation and personal experiment setups. I am especially interested in how learned policies and agents fail at the execution and verification boundary of real systems, and how they earn trust.</p>
        `}
      </div>
      <div class="about-block">
        <h3>${ko ? "경력" : "Experience"}</h3>
        <div class="cv">${career.map(item).join("")}</div>
      </div>
      <div class="about-block">
        <h3>${ko ? "학력" : "Education"}</h3>
        <div class="cv">${edu.map(item).join("")}</div>
      </div>
      <div class="about-block paper">
        <h3>${ko ? "논문" : "Paper"}</h3>
        <a href="https://ieeexplore.ieee.org/document/11193702/" target="_blank" rel="noreferrer">SHIFT: Multi-Agent Reinforcement Learning for Spatiotemporal Mobile Traffic Shaping via Dynamic Pricing</a>
        <p>Sihyun Choi, <span class="me">Taewoo Kang</span>, Subin Huh, Sung-Guk Yoon · IEEE Transactions on Network and Service Management, Vol. 22, No. 6, Dec. 2025</p>
      </div>
      <div class="links">
        <a href="https://github.com/Taewoo-Kang" target="_blank" rel="noreferrer">GitHub</a>
        <a href="https://www.linkedin.com/in/taewoo-kang" target="_blank" rel="noreferrer">LinkedIn</a>
        <a href="mailto:xodn0304@gmail.com">Email</a>
      </div>
      <p class="disclaimer">${t("disclaimer")}</p>
    `;
  }

  function renderBento() {
    const root = $("bento");
    if (!root) return;
    const visible = POSTS.filter((post) => filter === "all" || post.cat === filter);
    if (!visible.length) {
      root.innerHTML = `<div class="empty-notes">${t("emptyNotes")}</div>`;
      return;
    }
    root.innerHTML = POSTS.map((post) => {
      const hidden = filter !== "all" && post.cat !== filter ? " hidden" : "";
      const cat = post.cat === "physical" ? "Physical AI" : "Agentic Systems";
      const tags = post.tags[lang].map((tag) => `<span class="tag">${tag}</span>`).join("");
      const formula = post.featured ? `<div class="formula">${formulaHTML()}</div>` : "";
      return `<article class="card${hidden}" data-area="${post.area}" data-id="${post.id}" data-cat="${post.cat}">
        <div class="meta-row"><span class="pill">${cat}</span><span class="pill amber">${t("planned")}</span></div>
        <h3>${post[lang].title}</h3>
        <p>${post[lang].excerpt}</p>
        <div class="tag-row">${tags}</div>
        ${formula}
      </article>`;
    }).join("");
    root.querySelectorAll(".card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
      card.addEventListener("click", (e) => {
        if (e.target.closest(".sym")) return;
        openReader(card.dataset.id);
      });
    });
    bindFormulaTips(root);
  }

  function placeTip(sym) {
    const tip = sym.querySelector(".tip");
    if (!tip) return;
    tip.classList.remove("above");
    const inReader = !!sym.closest(".reader");
    const host = sym.closest(".reader") || sym.closest(".card") || document.documentElement;
    const hostRect = host.getBoundingClientRect();
    const symRect = sym.getBoundingClientRect();
    const tipH = Math.max(tip.scrollHeight, 36);
    const spaceBelow = hostRect.bottom - symRect.bottom;
    const spaceAbove = symRect.top - hostRect.top;
    if (inReader) {
      if (spaceBelow < tipH + 12 && spaceAbove >= tipH + 12) tip.classList.add("above");
      return;
    }
    if (spaceAbove >= tipH + 8) tip.classList.add("above");
    else if (spaceBelow < tipH + 12 && spaceAbove > spaceBelow) tip.classList.add("above");
  }

  function bindFormulaTips(root = document) {
    root.querySelectorAll(".formula .sym").forEach((sym) => {
      const refresh = () => placeTip(sym);
      sym.addEventListener("pointerenter", refresh);
      sym.addEventListener("focus", refresh);
      sym.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        document.querySelectorAll(".formula .sym.open").forEach((el) => {
          if (el !== sym) el.classList.remove("open");
        });
        sym.classList.toggle("open");
        refresh();
      });
    });
  }

  function neighbors(id) {
    const set = new Set([id]);
    EDGES.forEach(([a, b]) => { if (a === id) set.add(b); if (b === id) set.add(a); });
    return set;
  }

  class GraphView {
    constructor(stage, canvas, labels) {
      this.stage = stage; this.canvas = canvas; this.labels = labels;
      this.ctx = canvas.getContext("2d");
      this.nodes = []; this.mode = stage.dataset.graph;
      this.running = true;
      this.resize();
      this.bind();
    }
    nodeSet() {
      if (this.mode === "local" && activePost) {
        const post = postById(activePost);
        const ids = post ? [activePost, ...(post.links || [])] : ["physical", "agents", "verify"];
        return ids.filter((id) => postById(id) || CONCEPTS[id]).map((id) => this.makeNode(id));
      }
      const ids = [...POSTS.map((p) => p.id), "physical", "agents", "verify", "rl", "sim", "sys", "ros", "tool", "always"];
      return ids.filter((id) => postById(id) || CONCEPTS[id]).map((id) => this.makeNode(id));
    }
    makeNode(id) {
      const post = postById(id);
      const concept = CONCEPTS[id];
      const kind = post ? "post" : (concept ? concept.kind : "bg");
      return { id, kind, x: 0, y: 0, vx: 0, vy: 0, r: kind === "bg" ? 4.5 : kind === "concept" ? 8 : 7 };
    }
    seed() {
      const w = this.w, h = this.h, pad = this.mode === "full" ? 110 : 64;
      const spots = this.mode === "full" ? {
        physical: [0.30, 0.38], agents: [0.70, 0.38], verify: [0.50, 0.58],
        rl: [0.14, 0.22], sim: [0.18, 0.72], sys: [0.50, 0.82], ros: [0.12, 0.50],
        tool: [0.82, 0.68], always: [0.86, 0.24]
      } : {
        physical: [0.32, 0.36], agents: [0.70, 0.40], verify: [0.50, 0.62],
        rl: [0.16, 0.20], sim: [0.20, 0.78], sys: [0.48, 0.84], ros: [0.12, 0.54],
        tool: [0.78, 0.74], always: [0.86, 0.22]
      };
      if (this.mode === "local") {
        const n = this.nodes.length;
        this.nodes.forEach((node, i) => {
          if (i === 0) { node.x = w * 0.5; node.y = h * 0.46; }
          else {
            const a = ((i - 1) / Math.max(1, n - 1)) * Math.PI * 2 - Math.PI / 2;
            node.x = w * 0.5 + Math.cos(a) * Math.min(w * 0.34, 150);
            node.y = h * 0.46 + Math.sin(a) * Math.min(h * 0.30, 78);
          }
        });
        return;
      }
      this.nodes.forEach((node) => {
        const s = spots[node.id] || [0.5, 0.5];
        node.x = pad + s[0] * (w - pad * 2);
        node.y = pad + s[1] * (h - pad * 2);
      });
    }
    resize() {
      const rect = this.stage.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.w = Math.max(1, rect.width); this.h = Math.max(1, rect.height);
      this.canvas.width = this.w * dpr; this.canvas.height = this.h * dpr;
      this.canvas.style.width = this.w + "px"; this.canvas.style.height = this.h + "px";
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      this.nodes = this.nodeSet();
      this.seed();
      this.rebuildLabels();
    }
    rebuildLabels() {
      this.labels.innerHTML = this.nodes.map((n) => `<button class="g-label ${n.kind === "bg" ? "bg" : ""}" data-id="${n.id}" type="button">${shortLabelOf(n.id, this.mode)}</button>`).join("");
      this.labels.querySelectorAll(".g-label").forEach((el) => {
        el.addEventListener("click", (e) => { e.stopPropagation(); this.activate(el.dataset.id); });
        el.addEventListener("pointerenter", () => { hoverId = el.dataset.id; });
        el.addEventListener("pointerleave", () => { hoverId = null; });
      });
    }
    bind() {
      const pos = (e) => {
        const r = this.canvas.getBoundingClientRect();
        return { x: e.clientX - r.left, y: e.clientY - r.top };
      };
      this.canvas.addEventListener("pointerdown", (e) => {
        const p = pos(e); const n = this.hit(p.x, p.y);
        if (!n) return;
        drag = { graph: this, id: n.id, dx: n.x - p.x, dy: n.y - p.y, startX: p.x, startY: p.y };
        this.canvas.setPointerCapture(e.pointerId);
      });
      this.canvas.addEventListener("pointermove", (e) => {
        const p = pos(e);
        if (drag && drag.graph === this) {
          const n = this.nodes.find((x) => x.id === drag.id);
          n.x = p.x + drag.dx; n.y = p.y + drag.dy; n.vx = 0; n.vy = 0;
          return;
        }
        const n = this.hit(p.x, p.y);
        hoverId = n ? n.id : hoverId && this.labels.matches(":hover") ? hoverId : (n ? n.id : null);
        if (!n && !this.labels.matches(":hover")) hoverId = null;
        this.canvas.style.cursor = n ? "grab" : "default";
      });
      this.canvas.addEventListener("pointerup", (e) => {
        if (drag && drag.graph === this) {
          const p = pos(e); const n = this.nodes.find((x) => x.id === drag.id);
          const moved = Math.hypot(p.x - drag.startX, p.y - drag.startY);
          if (moved < 3) this.activate(n.id);
        }
        drag = null;
      });
      this.canvas.addEventListener("pointercancel", () => { drag = null; });
      this.canvas.addEventListener("pointerleave", () => { if (!this.labels.matches(":hover")) hoverId = null; });
    }
    hit(x, y) {
      return this.nodes.find((n) => Math.hypot(n.x - x, n.y - y) < n.r + 12);
    }
    activate(id) {
      const post = postById(id);
      if (this.mode === "hero" && post) {
        $("miniPreview").classList.add("show");
        $("miniTitle").textContent = post[lang].title;
        $("miniBody").textContent = post[lang].excerpt;
        $("miniCat").textContent = post.cat === "physical" ? "Physical AI" : "Agentic Systems";
        $("miniOpen").onclick = () => openReader(post.id);
        return;
      }
      if (post) openReader(post.id);
      else if (id === "physical" || id === "agents") openConcept(id);
    }
    step() {
      const pad = this.mode === "full" ? 96 : this.mode === "local" ? 52 : 58;
      const centerPull = this.mode === "local" ? 0.002 : 0.0012;
      for (let i = 0; i < this.nodes.length; i++) {
        const a = this.nodes[i];
        if (drag && drag.graph === this && drag.id === a.id) continue;
        a.vx += (this.w / 2 - a.x) * centerPull;
        a.vy += (this.h / 2 - a.y) * centerPull;
        for (let j = i + 1; j < this.nodes.length; j++) {
          const b = this.nodes[j];
          let dx = a.x - b.x, dy = a.y - b.y;
          let d2 = dx * dx + dy * dy || 0.01;
          let d = Math.sqrt(d2);
          const min = this.mode === "local" ? 92 : (a.kind === "bg" || b.kind === "bg" ? 70 : 108);
          if (d < min) {
            const f = (min - d) / d * 0.06;
            a.vx += dx * f; a.vy += dy * f; b.vx -= dx * f; b.vy -= dy * f;
          }
        }
      }
      EDGES.forEach(([ida, idb]) => {
        const a = this.nodes.find((n) => n.id === ida);
        const b = this.nodes.find((n) => n.id === idb);
        if (!a || !b) return;
        const dx = b.x - a.x, dy = b.y - a.y;
        const d = Math.hypot(dx, dy) || 0.01;
        const rest = this.mode === "local" ? 108 : (a.kind === "bg" || b.kind === "bg" ? 108 : 138);
        const f = (d - rest) * 0.004;
        a.vx += dx / d * f; a.vy += dy / d * f;
        b.vx -= dx / d * f; b.vy -= dy / d * f;
      });
      this.nodes.forEach((n) => {
        if (drag && drag.graph === this && drag.id === n.id) return;
        n.vx *= 0.86; n.vy *= 0.86;
        n.x += n.vx; n.y += n.vy;
        n.x = Math.max(pad, Math.min(this.w - pad, n.x));
        n.y = Math.max(pad, Math.min(this.h - pad - 18, n.y));
      });
    }
    draw() {
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.w, this.h);
      const hot = hoverId ? neighbors(hoverId) : null;
      const dark = theme === "dark";
      EDGES.forEach(([ida, idb], idx) => {
        const a = this.nodes.find((n) => n.id === ida);
        const b = this.nodes.find((n) => n.id === idb);
        if (!a || !b) return;
        const on = !hot || (hot.has(ida) && hot.has(idb) && (ida === hoverId || idb === hoverId));
        ctx.beginPath();
        const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2 - 12;
        ctx.moveTo(a.x, a.y); ctx.quadraticCurveTo(mx, my, b.x, b.y);
        ctx.strokeStyle = on ? (dark ? "rgba(45,212,191,0.55)" : "rgba(15,118,110,0.5)") : (dark ? "rgba(255,255,255,0.08)" : "rgba(26,28,34,0.1)");
        ctx.lineWidth = on ? 1.6 : 1;
        ctx.stroke();
        if (on && hoverId) {
          const tNow = ((performance.now() / 1400) + idx * 0.13) % 1;
          const px = (1 - tNow) * (1 - tNow) * a.x + 2 * (1 - tNow) * tNow * mx + tNow * tNow * b.x;
          const py = (1 - tNow) * (1 - tNow) * a.y + 2 * (1 - tNow) * tNow * my + tNow * tNow * b.y;
          ctx.beginPath(); ctx.arc(px, py, 2.4, 0, Math.PI * 2);
          ctx.fillStyle = dark ? "#F59E0B" : "#B45309"; ctx.fill();
        }
      });
      this.nodes.forEach((n) => {
        const on = !hot || hot.has(n.id);
        const glow = n.kind !== "bg";
        if (glow) {
          ctx.beginPath(); ctx.arc(n.x, n.y, n.r + 8, 0, Math.PI * 2);
          ctx.fillStyle = n.kind === "concept" ? "rgba(245,158,11,0.12)" : "rgba(45,212,191,0.12)";
          ctx.fill();
        }
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = n.kind === "concept" ? (dark ? "#F59E0B" : "#B45309") : n.kind === "bg" ? (dark ? "rgba(244,245,247,0.35)" : "rgba(26,28,34,0.28)") : (dark ? "#2DD4BF" : "#0F766E");
        ctx.globalAlpha = on ? 1 : 0.22;
        ctx.fill();
        ctx.globalAlpha = 1;
      });
      this.placeLabels(hot);
    }
    placeLabels(hot) {
      const pad = 12;
      const items = [...this.labels.querySelectorAll(".g-label")].map((el) => {
        const n = this.nodes.find((x) => x.id === el.dataset.id);
        return { el, n, w: el.offsetWidth || 40, h: el.offsetHeight || 18 };
      }).filter((x) => x.n);
      const clamp = (item) => {
        item.x = Math.max(pad + item.w / 2, Math.min(this.w - pad - item.w / 2, item.x));
        item.y = Math.max(pad, Math.min(this.h - pad - item.h, item.y));
      };
      const overlaps = (a, b) => {
        const ax1 = a.x - a.w / 2 - 3, ay1 = a.y - 2, ax2 = ax1 + a.w + 6, ay2 = ay1 + a.h + 4;
        const bx1 = b.x - b.w / 2 - 3, by1 = b.y - 2, bx2 = bx1 + b.w + 6, by2 = by1 + b.h + 4;
        return ax1 < bx2 && ax2 > bx1 && ay1 < by2 && ay2 > by1;
      };
      const hitsNode = (item, node) => {
        const left = item.x - item.w / 2, right = item.x + item.w / 2;
        const top = item.y, bottom = item.y + item.h;
        const cx = Math.max(left, Math.min(node.x, right));
        const cy = Math.max(top, Math.min(node.y, bottom));
        return Math.hypot(node.x - cx, node.y - cy) < node.r + 5;
      };
      items.forEach((item) => {
        const dirs = [
          [0, item.n.r + 10],
          [0, -(item.n.r + item.h + 10)],
          [item.n.r + item.w / 2 + 10, -item.h / 2],
          [-(item.n.r + item.w / 2 + 10), -item.h / 2],
          [item.w * 0.42, item.n.r + 10],
          [-item.w * 0.42, item.n.r + 10],
          [item.w * 0.42, -(item.n.r + item.h + 8)],
          [-item.w * 0.42, -(item.n.r + item.h + 8)]
        ];
        let best = null, bestScore = Infinity;
        dirs.forEach(([dx, dy]) => {
          const cand = { ...item, x: item.n.x + dx, y: item.n.y + dy };
          clamp(cand);
          let score = Math.hypot(cand.x - item.n.x, cand.y - (item.n.y + item.n.r));
          items.forEach((other) => {
            if (other !== item && other.x != null && overlaps(cand, other)) score += 90;
          });
          this.nodes.forEach((node) => { if (hitsNode(cand, node)) score += 70; });
          if (score < bestScore) { bestScore = score; best = cand; }
        });
        item.x = best.x; item.y = best.y;
      });
      for (let k = 0; k < 18; k++) {
        for (let i = 0; i < items.length; i++) {
          for (let j = i + 1; j < items.length; j++) {
            const a = items[i], b = items[j];
            if (!overlaps(a, b)) continue;
            const dx = (a.x - b.x) || 0.1;
            const dy = (a.y - b.y) || 0.1;
            const pushX = dx > 0 ? 5 : -5;
            const pushY = dy > 0 ? 4 : -4;
            a.x += pushX; b.x -= pushX;
            a.y += pushY; b.y -= pushY;
            clamp(a); clamp(b);
            this.nodes.forEach((node) => {
              if (hitsNode(a, node)) a.y += node.y > a.y ? -8 : 8;
              if (hitsNode(b, node)) b.y += node.y > b.y ? -8 : 8;
              clamp(a); clamp(b);
            });
          }
        }
      }
      items.forEach((item) => {
        item.el.style.left = item.x + "px";
        item.el.style.top = item.y + "px";
        item.el.classList.toggle("dim", !!(hot && !hot.has(item.n.id)));
        item.el.classList.toggle("hot", !!(hot && hot.has(item.n.id)));
      });
    }
  }

  function mountGraphs() {
    const next = [];
    if ($("heroGraph") && $("heroCanvas") && $("heroLabels")) next.push(new GraphView($("heroGraph"), $("heroCanvas"), $("heroLabels")));
    if ($("fullGraph") && $("fullCanvas") && $("fullLabels")) next.push(new GraphView($("fullGraph"), $("fullCanvas"), $("fullLabels")));
    if ($("localGraph") && $("localCanvas") && $("localLabels")) next.push(new GraphView($("localGraph"), $("localCanvas"), $("localLabels")));
    graphs.splice(0, graphs.length, ...next);
  }

  function tick() {
    graphs.forEach((g) => {
      const visible = g.stage.offsetParent !== null || g.mode === "hero" || (g.mode === "full" && $("graphFull")?.classList.contains("show")) || (g.mode === "local" && $("reader")?.classList.contains("show"));
      if (!visible) return;
      g.step(); g.draw();
    });
    requestAnimationFrame(tick);
  }

  function openReader(id, animate = true) {
    const post = postById(id); if (!post) return;
    activePost = id;
    $("readerTitle").textContent = post[lang].title;
    $("readerMeta").innerHTML = `<span class="pill">${post.cat === "physical" ? "Physical AI" : "Agentic Systems"}</span><span class="pill amber">${t("planned")}</span>`;
    $("readerBody").textContent = post[lang].body;
    const formula = $("readerFormula");
    formula.hidden = false;
    formula.innerHTML = formulaHTML();
    bindFormulaTips(formula);
    $("linkedNotes").innerHTML = post.links.map((lid) => `<button type="button" data-id="${lid}">${labelOf(lid)}</button>`).join("");
    $("linkedNotes").querySelectorAll("button").forEach((btn) => btn.addEventListener("click", () => {
      if (postById(btn.dataset.id)) openReader(btn.dataset.id);
    }));
    $("reader").classList.add("show");
    $("reader").setAttribute("aria-hidden", "false");
    $("scrim").classList.add("show");
    graphs.find((g) => g.mode === "local")?.resize();
    if (animate) history.replaceState({}, "", `${langHref(lang, `#note/${id}`)}`);
  }

  function closeReader() {
    $("reader").classList.remove("show");
    $("reader").setAttribute("aria-hidden", "true");
    activePost = null;
    if (!$("paletteModal").classList.contains("show") && !$("graphFull").classList.contains("show")) $("scrim").classList.remove("show");
    if (location.hash.startsWith("#note/")) history.replaceState({}, "", langHref(lang, ""));
  }

  function openFullGraph() {
    if (!$("graphFull")) return;
    $("graphFull").classList.add("show");
    graphs.find((g) => g.mode === "full")?.resize();
  }
  function closeFullGraph() { $("graphFull")?.classList.remove("show"); }

  const COMMANDS = () => ([
    ...POSTS.map((p) => ({ id: p.id, label: p[lang].title, hint: p.cat === "physical" ? "Physical AI" : "Agentic Systems", run: () => openReader(p.id) })),
    { id: "home", label: lang === "ko" ? "홈" : "Home", hint: "Home", run: () => location.assign(`/${lang}/`) },
    { id: "physical", label: "Physical AI", hint: "Page", run: () => location.assign(`/${lang}/physical-ai/`) },
    { id: "agents", label: "Agentic Systems", hint: "Page", run: () => location.assign(`/${lang}/agentic-systems/`) },
    { id: "about", label: "About", hint: "Page", run: () => location.assign(`/${lang}/about/`) },
    { id: "graph", label: lang === "ko" ? "지식 그래프 열기" : "Open knowledge graph", hint: "Graph", run: openFullGraph },
    { id: "lang", label: lang === "ko" ? "Switch to English" : "한국어로 전환", hint: "KO / EN", run: () => setLang(lang === "ko" ? "en" : "ko") },
    { id: "theme", label: theme === "dark" ? (lang === "ko" ? "라이트 모드" : "Light mode") : (lang === "ko" ? "다크 모드" : "Dark mode"), hint: "Theme", run: () => setTheme(theme === "dark" ? "light" : "dark") }
  ]);

  function renderPalette(q = "") {
    const items = COMMANDS().filter((c) => c.label.toLowerCase().includes(q.toLowerCase()));
    $("paletteList").innerHTML = items.length
      ? items.map((c, i) => `<button class="palette-item${i === 0 ? " active" : ""}" data-id="${c.id}" type="button"><span>${c.label}</span><span style="color:var(--ink-mute)">${c.hint}</span></button>`).join("")
      : `<div class="palette-empty">${t("emptySearch")}</div>`;
    $("paletteList").querySelectorAll(".palette-item").forEach((btn) => btn.addEventListener("click", () => {
      const cmd = COMMANDS().find((c) => c.id === btn.dataset.id);
      closePalette(); cmd?.run();
    }));
  }
  function openPalette() { $("paletteModal").classList.add("show"); $("scrim").classList.add("show"); $("paletteInput").value = ""; renderPalette(); $("paletteInput").focus(); }
  function closePalette() { $("paletteModal").classList.remove("show"); if (!$("reader").classList.contains("show")) $("scrim").classList.remove("show"); }

  function applyFilter(next) {
    filter = next === "physical" || next === "agents" ? next : "all";
    document.querySelectorAll(".filter").forEach((b) => b.classList.toggle("active", b.dataset.filter === filter));
    renderBento();
  }

  function openConcept(id) {
    const slug = conceptSlug(id);
    if (!slug) return;
    if (pageSlug() === slug) {
      closeFullGraph();
      $("notes")?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    location.assign(`/${lang}/${slug}/`);
  }

  function handleHash() {
    const hash = location.hash;
    if (hash.startsWith("#note/")) {
      openReader(hash.slice(6), false);
      return;
    }
    if (hash === "#graph") openFullGraph();
    if (hash === "#about" || hash === "#notes") {
      document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
    }
  }

  function bind() {
    $("themeBtn").addEventListener("click", () => setTheme(theme === "dark" ? "light" : "dark"));
    $("langBtn").addEventListener("click", () => setLang(lang === "ko" ? "en" : "ko"));
    $("cmdBtn").addEventListener("click", openPalette);
    $("browseBtn")?.addEventListener("click", () => $("notes")?.scrollIntoView({ behavior: "smooth" }));
    $("openGraphBtn")?.addEventListener("click", openFullGraph);
    $("expandGraphBtn")?.addEventListener("click", openFullGraph);
    $("navGraph")?.addEventListener("click", (e) => { e.preventDefault(); openFullGraph(); });
    $("closeReader").addEventListener("click", closeReader);
    $("closeFullGraph").addEventListener("click", closeFullGraph);
    $("scrim").addEventListener("click", () => { closeReader(); closePalette(); });
    $("paletteModal").addEventListener("click", (e) => { if (e.target.id === "paletteModal") closePalette(); });
    $("paletteInput").addEventListener("input", (e) => renderPalette(e.target.value));
    document.querySelectorAll(".filter").forEach((btn) => btn.addEventListener("click", () => {
      location.assign(filterPath(lang, btn.dataset.filter));
    }));
    window.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openPalette(); }
      if (e.key === "Escape") { closePalette(); closeReader(); closeFullGraph(); }
    });
    window.addEventListener("resize", () => {
      graphs.forEach((g) => g.resize());
      const brandEl = document.querySelector(".brand-name");
      if (brandEl) brandEl.textContent = window.innerWidth <= 430 ? (I18N[lang].brandShort || t("brand")) : t("brand");
    });
    window.addEventListener("hashchange", handleHash);
  }

  window.__blog = {
    setLang(next) { setLang(next, { navigate: false }); },
    setTheme, openReader, openFullGraph, closeReader, closeFullGraph, closePalette,
    scrollBento() {
      const navBottom = document.querySelector(".nav").getBoundingClientRect().bottom;
      const top = $("notes").getBoundingClientRect().top + window.scrollY - navBottom - 18;
      window.scrollTo(0, Math.max(0, top));
    },
    heroNodePoint(id) {
      const graph = graphs.find((g) => g.mode === "hero");
      const node = graph?.nodes.find((n) => n.id === id);
      if (!graph || !node) return null;
      const rect = graph.canvas.getBoundingClientRect();
      return { x: rect.left + node.x, y: rect.top + node.y };
    }
  };

  setTheme(theme);
  applyDocumentLang();
  bind();
  applyI18n();
  if ($("bento")) applyFilter(filter);
  mountGraphs();
  tick();
  handleHash();
})();
