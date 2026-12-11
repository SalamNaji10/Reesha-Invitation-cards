/**
 * REESHA — Stage 4: Dual-Responsive & Namespace-Isolated Feather Journey
 * ----------------------------------------------------------------------
 * Namespace: .rsh-fj-* / rshFj*
 * Dependencies: GSAP 3.12+ & ScrollTrigger
 *
 * Profiles (via gsap.matchMedia):
 *  - Mobile  (<= 767px, tuned for 360x800): Feather 82px–96px, S-Curve ±31vw
 *    clamped safely inside viewport bounds, copy cleanly beneath envelope.
 *  - Desktop (>= 768px): Feather 165px–195px, S-Curve ±23vw across the empty
 *    column opposite editorial copy in a balanced 3-column grid.
 */
(() => {
  "use strict";

  const rshFjRoot = document.getElementById("rsh-fj-root");
  if (!rshFjRoot) return;

  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") {
    console.warn("[rsh-fj] GSAP 3.12+ and ScrollTrigger are required.");
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  /* =========================================================================
     CONFIGURATION & ISOLATED DATA CATALOG
  ========================================================================= */
  const rshFjConfig = {
    spriteImgSrc: "feather-sprite.png",
    spriteMetaSrc: "feather-sprite.json",
    envelopeImgSrc: "envelope-clean.png",
    fallbackCols: 10,
    fallbackRows: 6,
    fallbackFrames: 60,

    // Motion tuning (حركة بطيئة وهادئة متناغمة مع التمرير الخفيف)
    scrubAmount: 1.65,             // نعومة انسياب المسار يميناً ويساراً (كان 1.1)
    scrollFrameSensitivity: 0.024, // إبطاء سرعة شقلبة الريشة 3.5 أضعاف (كان 0.085)
    frameFollowSpeed: 6.5,         // نعومة انتقال الإطارات أثناء السحب (كان 16)
    idleReturnSpeed: 2.8,          // هدوء عودة الريشة لوضع السكون عند التوقف (كان 6.5)
    idleDelayMs: 180,
    idleHoverPx: 6,
    idleHoverSpeed: 0.0020,
    maxBankDeg: 13,                // زاوية ميلان ألطف أثناء العبور (كان 22)
    restingTiltDeg: 5,
    bankFollowSpeed: 4.5,          // تباطؤ نعومة الميلان (كان 8)
    swoopScaleBoost: 0.10
  };

  const rshFjCatalog = {
    wedding: {
      label: "قوالب الزفاف",
      items: [
        { id: "rsh-wed-1", title: "زفاف ملكي", desc: "دعوة زفاف فاخرة بختم شمعي مذهب وتفاصيل كلاسيكية راقية.", file: "d1/index.html" },
        { id: "rsh-wed-2", title: "زفاف مخملي", desc: "تدرجات عميقة وإطارات مزدوجة تنسج حكاية ليلة العمر بأناقة.", file: "d2/index.html" },
        { id: "rsh-wed-3", title: "زفاف راقٍ", desc: "تصميم زفاف عصري بتفاصيل ذهبية ناعمة وحركة تفاعلية مميزة.", file: "d3/index.html" }
      ]
    },
    engagement: {
      label: "قوالب الخطوبة",
      items: [
        { id: "rsh-eng-1", title: "خطوبة فاخرة", desc: "تصميم أنيق يجمع بين البساطة والزخارف الذهبية لإعلان الخطوبة.", file: "e1/index.html" },
        { id: "rsh-eng-2", title: "عقد قران أنيق", desc: "تفاصيل شرقية معاصرة تبرز قدسية المناسبة وبهجة اللقاء.", file: "e2/index.html" },
        { id: "rsh-eng-3", title: "دعوة خطوبة ملكية — ليان وكريم", desc: "بوابة ستارة حريرية ليلكية مع باقة ورد جوري بنفسجي تفاعلية، تقويم بخاتم ألماس، بطاقة دخول شخصية مع رمز QR وختم تأكيد الحضور.", file: "e3/index.html" }
      ]
    },
    graduation: {
      label: "قوالب التخرج",
      items: [
        { id: "rsh-grad-1", title: "تخرج مميز", desc: "إطلالة احتفالية مشرقة لتخليد لحظة التخرج والنجاح الأكاديمي.", file: "g1/index.html" },
        { id: "rsh-grad-2", title: "حفل تخرج ذهبي", desc: "تنسيق متقن لعرض تفاصيل حفل التخرج وتأكيد حضور الضيوف.", file: "g2/index.html" },
        { id: "rsh-grad-3", title: "تخرج مميز", desc: "دعوة تخرج أنيقة بتفاصيل احتفالية وتصميم عصري.", file: "g3/index.html" }
      ]
    },
    birthday: {
      label: "أعياد الميلاد",
      items: [
        { id: "rsh-bday-1", title: "عيد ميلاد احتفالي", desc: "دعوة مبهجة بلمسات ذهبية متألقة للاحتفال بأجمل أعياد الميلاد.", file: "b1/index.html" },
        { id: "rsh-bday-2", title: "دعوة لحضور عيد ميلاد", desc: "دعوة أنيقة لحضور حفل عيد ميلاد ومشاركة أجمل اللحظات", file: "b2/index.html" },
        { id: "rsh-bday-3", title: "تهنئة بعيد الميلاد", desc: "مجموعة من اللحظات الجميلة التي جمعتنا معاً، معلّقة على خيوط المحبة والامتنان في ليلة ميلادك.", file: "b3/index.html" }
      ]
    },
    newborn: {
      label: "بشائر المولود",
      items: [
        { id: "rsh-new-1", title: "بشارة مولود", desc: "بشارة ولادة ناعمة مع سحابات ورقية، دباديب محببة، وختم شمعي تفاعلي للترحيب بالمولود الجديد.", file: "n1/index.html" },
        { id: "rsh-new-2", title: "حفل استقبال مولودة — طابع الإوزة والروز", desc: "دعوة تفاعلية بطبقات الورق القطني وتدرجات الزهري اللؤلؤي، تفتح بتلاشي ريش الإوزة وتضم تقويم المناسبة التفاعلي.", file: "n2/index.html" }
      ]
    },
    bachelorette: {
      label: "توديع العزوبية",
      items: [
        { id: "rsh-bach-1", title: "توديع عزوبية", desc: "بطاقة دعوة تفاعلية فاخرة مصممة خصيصاً لحفلات توديع العزوبية بأسلوب عصري وأنيق.", file: "c1/index.html" }
      ]
    }
  };

  /* =========================================================================
     INTERNAL RUNTIME STATE
  ========================================================================= */
  let rshFjActiveTab = rshFjRoot.dataset.rshFjTab || "wedding";
  let rshFjShowNav = rshFjRoot.dataset.rshFjShowNav !== "false";

  let rshFjFeatherCanvas = null;
  let rshFjFeatherCtx = null;
  let rshFjDustCanvas = null;
  let rshFjDustCtx = null;
  let rshFjStageContainer = null;
  let rshFjModalEl = null;

  let rshFjVw = window.innerWidth;
  let rshFjVh = window.innerHeight;
  let rshFjDpr = Math.min(window.devicePixelRatio || 1, 2);

  // Sprite assets
  let rshFjSpriteImg = null;
  let rshFjSpriteReady = false;
  let rshFjFrames = [];
  let rshFjAspect = 1;

  // Responsive GSAP MatchMedia & Physics State
  let rshFjMm = null;
  let rshFjProfile = { isMobile: rshFjVw <= 767, featherWidth: 180, arcRatio: 0.23 };
  let rshFjWaypoints = [];
  let rshFjActiveStages = [];
  let rshFjEnabled = true;

  const rshFjScrubProxy = { progress: 0 };
  let rshFjPrevScrollY = window.scrollY;
  let rshFjPrevProgress = 0;
  let rshFjLastScrollTs = 0;
  let rshFjAccumFrames = 0;
  let rshFjFrameFloat = 0;
  let rshFjX = 0;
  let rshFjY = 0;
  let rshFjBankRad = 0;
  let rshFjScale = 1;
  let rshFjTickerBound = false;

  // Dust particle state
  let rshFjDustParticles = [];
  let rshFjDustBoost = 0;

  /* =========================================================================
     1. ASSET PRELOADING & GRACEFUL DECODE FADE-IN
  ========================================================================= */
  function rshFjDecodeImage(img) {
    if (typeof img.decode === "function") {
      return img.decode().catch(() => undefined);
    }
    return Promise.resolve();
  }

  function rshFjPreloadEnvelopeAsset() {
    const pre = new Image();
    pre.decoding = "async";
    pre.src = rshFjConfig.envelopeImgSrc;
    if (pre.complete) {
      rshFjDecodeImage(pre);
    } else {
      pre.addEventListener("load", () => rshFjDecodeImage(pre), { once: true });
    }
  }

  function rshFjRevealEnvelopeImages(scopeEl) {
    const imgs = scopeEl.querySelectorAll(".rsh-fj-envelope-img");
    imgs.forEach(img => {
      const reveal = () => {
        rshFjDecodeImage(img).then(() => {
          img.classList.add("rsh-fj-decoded");
        });
      };
      if (img.complete && img.naturalWidth > 0) {
        reveal();
      } else {
        img.addEventListener("load", reveal, { once: true });
      }
    });
  }

  async function rshFjLoadSpriteAssets() {
    let meta = null;
    try {
      const res = await fetch(rshFjConfig.spriteMetaSrc);
      if (res.ok) meta = await res.json();
    } catch (_) {
      // Fallback safely to 10x6 grid from sprite dimensions
    }

    const img = new Image();
    img.decoding = "async";
    img.src = (meta && meta.meta && meta.meta.image) || rshFjConfig.spriteImgSrc;

    await new Promise((resolve, reject) => {
      if (img.complete && img.naturalWidth > 0) return resolve();
      img.addEventListener("load", resolve, { once: true });
      img.addEventListener("error", () => reject(new Error("Sprite load failed")), { once: true });
    });

    await rshFjDecodeImage(img);
    rshFjSpriteImg = img;

    if (meta && Array.isArray(meta.frames) && meta.frames.length > 0) {
      rshFjFrames = meta.frames.map(f => ({ x: f.x, y: f.y, w: f.w, h: f.h }));
    } else {
      const fw = Math.floor(img.naturalWidth / rshFjConfig.fallbackCols);
      const fh = Math.floor(img.naturalHeight / rshFjConfig.fallbackRows);
      rshFjFrames = [];
      for (let i = 0; i < rshFjConfig.fallbackFrames; i++) {
        const col = i % rshFjConfig.fallbackCols;
        const row = Math.floor(i / rshFjConfig.fallbackCols);
        rshFjFrames.push({ x: col * fw, y: row * fh, w: fw, h: fh });
      }
    }

    rshFjAspect = rshFjFrames[0].h / rshFjFrames[0].w;
    rshFjSpriteReady = true;

    if (rshFjFeatherCanvas && rshFjEnabled) {
      rshFjFeatherCanvas.classList.add("rsh-fj-is-ready");
    }
  }

  /* =========================================================================
     2. ISOLATED DOM MOUNTING (SAFE FOR EXISTING CODEBASES)
  ========================================================================= */
  function rshFjBuildShell() {
    rshFjRoot.innerHTML = "";

    rshFjDustCanvas = document.createElement("canvas");
    rshFjDustCanvas.className = "rsh-fj-dust-canvas";
    rshFjDustCanvas.setAttribute("aria-hidden", "true");
    rshFjDustCtx = rshFjDustCanvas.getContext("2d");

    rshFjFeatherCanvas = document.createElement("canvas");
    rshFjFeatherCanvas.id = "rsh-fj-canvas";
    rshFjFeatherCanvas.className = "rsh-fj-feather-canvas";
    rshFjFeatherCanvas.setAttribute("aria-hidden", "true");
    rshFjFeatherCtx = rshFjFeatherCanvas.getContext("2d");

    rshFjRoot.appendChild(rshFjDustCanvas);
    rshFjRoot.appendChild(rshFjFeatherCanvas);

    if (rshFjShowNav) {
      const nav = document.createElement("nav");
      nav.className = "rsh-fj-nav";
      nav.setAttribute("aria-label", "تصنيفات الدعوات");

      const tabs = [
        { key: "all", label: "الكل" },
        { key: "wedding", label: "قوالب الزفاف" },
        { key: "engagement", label: "قوالب الخطوبة" },
        { key: "graduation", label: "قوالب التخرج" },
        { key: "birthday", label: "أعياد الميلاد" },
        { key: "newborn", label: "بشائر المولود" },
        { key: "bachelorette", label: "توديع العزوبية" }
      ];

      tabs.forEach(t => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "rsh-fj-tab" + (t.key === rshFjActiveTab ? " rsh-fj-is-active" : "");
        btn.dataset.rshFjTab = t.key;
        btn.textContent = t.label;
        btn.addEventListener("click", () => {
          if (rshFjActiveTab !== t.key) rshFjSetTab(t.key);
        });
        nav.appendChild(btn);
      });

      rshFjRoot.appendChild(nav);
    }

    rshFjStageContainer = document.createElement("div");
    rshFjStageContainer.className = "rsh-fj-stage-host";
    rshFjRoot.appendChild(rshFjStageContainer);

    rshFjBuildModal();
  }

  function rshFjBuildModal() {
    const modal = document.createElement("div");
    modal.className = "rsh-fj-modal";
    modal.setAttribute("aria-hidden", "true");
    modal.setAttribute("role", "dialog");

    modal.innerHTML = `
      <div class="rsh-fj-modal-backdrop" data-rsh-fj-close></div>
      <div class="rsh-fj-modal-shell">
        <div class="rsh-fj-modal-bar">
          <h2 class="rsh-fj-modal-title"></h2>
          <div class="rsh-fj-modal-controls">
            <button type="button" class="rsh-fj-icon-btn rsh-fj-is-active" data-rsh-fj-device="desktop" aria-label="سطح المكتب">
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
                <rect x="2.5" y="4" width="19" height="13" rx="1.5"></rect>
                <path d="M8.5 20h7"></path><path d="M12 17v3"></path>
              </svg>
              <span class="rsh-fj-icon-dot" aria-hidden="true"></span>
            </button>
            <button type="button" class="rsh-fj-icon-btn" data-rsh-fj-device="mobile" aria-label="الجوال">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
                <rect x="6.5" y="2.5" width="11" height="19" rx="2"></rect>
                <path d="M11 18.5h2"></path>
              </svg>
              <span class="rsh-fj-icon-dot" aria-hidden="true"></span>
            </button>
            <button type="button" class="rsh-fj-icon-btn" data-rsh-fj-close aria-label="إغلاق">
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round">
                <path d="M5 5l14 14"></path><path d="M19 5L5 19"></path>
              </svg>
            </button>
          </div>
        </div>
        <div class="rsh-fj-modal-stage">
          <div class="rsh-fj-modal-frame rsh-fj-desktop">
            <iframe class="rsh-fj-modal-iframe" src="" width="100%" height="100%" style="position:absolute;inset:0;width:100%;height:100%;border:none;display:block" allow="autoplay" referrerpolicy="no-referrer" aria-label="معاينة الدعوة"></iframe>
          </div>
        </div>
      </div>
    `;

    modal.querySelectorAll("[data-rsh-fj-close]").forEach(el => {
      el.addEventListener("click", () => {
        const iframe = frame.querySelector("iframe");
        if (iframe) iframe.src = ""; // stop any background music immediately
        modal.classList.remove("rsh-fj-is-open");
        modal.setAttribute("aria-hidden", "true");
      });
    });

    const frame = modal.querySelector(".rsh-fj-modal-frame");
    const devBtns = modal.querySelectorAll("[data-rsh-fj-device]");
    devBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        devBtns.forEach(b => b.classList.remove("rsh-fj-is-active"));
        btn.classList.add("rsh-fj-is-active");
        const isMob = btn.dataset.rshFjDevice === "mobile";
        frame.classList.toggle("rsh-fj-mobile", isMob);
        frame.classList.toggle("rsh-fj-desktop", !isMob);
      });
    });

    rshFjRoot.appendChild(modal);
    rshFjModalEl = modal;

    rshFjRoot.addEventListener("click", e => {
      const cta = e.target.closest("[data-rsh-fj-preview]");
      if (!cta) return;
      modal.querySelector(".rsh-fj-modal-title").textContent = cta.dataset.rshFjTitle;
      const iframe = frame.querySelector("iframe");
      iframe.src = cta.dataset.rshFjFile || "";
      modal.classList.add("rsh-fj-is-open");
      modal.setAttribute("aria-hidden", "false");
    });
  }

  function rshFjRenderTab(tabKey) {
    rshFjActiveTab = tabKey;

    rshFjRoot.querySelectorAll(".rsh-fj-tab").forEach(btn => {
      btn.classList.toggle("rsh-fj-is-active", btn.dataset.rshFjTab === tabKey);
    });

    if (tabKey === "all") {
      const grid = document.createElement("div");
      grid.className = "rsh-fj-all-grid";

      Object.values(rshFjCatalog).forEach(cat => {
        cat.items.forEach(item => {
          const card = document.createElement("article");
          card.className = "rsh-fj-static-card";
          card.innerHTML = `
            <div class="rsh-fj-static-wrap">
              <img src="${rshFjConfig.envelopeImgSrc}" alt="${item.title}" class="rsh-fj-envelope-img" loading="lazy" decoding="async" />
            </div>
            <div class="rsh-fj-static-body">
              <span class="rsh-fj-cat-tag">${cat.label}</span>
              <h2 class="rsh-fj-title">${item.title}</h2>
              <p class="rsh-fj-desc">${item.desc}</p>
              <button type="button" class="rsh-fj-cta" data-rsh-fj-preview data-rsh-fj-file="${item.file}" data-rsh-fj-title="${item.title}" data-rsh-fj-desc="${item.desc}">
                معاينة حية ↗
              </button>
            </div>
          `;
          grid.appendChild(card);
        });
      });

      rshFjStageContainer.innerHTML = "";
      rshFjStageContainer.appendChild(grid);
      rshFjRevealEnvelopeImages(grid);
      rshFjTeardownJourney();
      return;
    }

    const cat = rshFjCatalog[tabKey] || rshFjCatalog.wedding;
    const flow = document.createElement("div");
    flow.className = "rsh-fj-flow";

    cat.items.forEach((item, idx) => {
      // Alternate resting side: stage 0 feather right -> stage 1 feather left -> ...
      const featherSide = idx % 2 === 0 ? "right" : "left";
      const copySide = featherSide === "right" ? "left" : "right";

      const stage = document.createElement("article");
      stage.className = `rsh-fj-stage rsh-fj-copy-${copySide}`;
      stage.dataset.rshFjSide = featherSide;

      stage.innerHTML = `
        <div class="rsh-fj-copy-col">
          <h2 class="rsh-fj-title">${item.title}</h2>
          <p class="rsh-fj-desc">${item.desc}</p>
          <button type="button" class="rsh-fj-cta" data-rsh-fj-preview data-rsh-fj-file="${item.file}" data-rsh-fj-title="${item.title}" data-rsh-fj-desc="${item.desc}">
            معاينة حية ↗
          </button>
        </div>
        <div class="rsh-fj-envelope-col">
          <div class="rsh-fj-float-wrap" style="--rsh-fj-delay: ${(idx * -1.35).toFixed(2)}s;">
            <img src="${rshFjConfig.envelopeImgSrc}" alt="${item.title}" class="rsh-fj-envelope-img" loading="${idx === 0 ? "eager" : "lazy"}" decoding="async" />
          </div>
        </div>
        <div class="rsh-fj-feather-spacer" aria-hidden="true"></div>
      `;
      flow.appendChild(stage);
    });

    rshFjStageContainer.innerHTML = "";
    rshFjStageContainer.appendChild(flow);
    rshFjRevealEnvelopeImages(flow);
    rshFjBuildJourney(Array.from(flow.querySelectorAll(".rsh-fj-stage")));
  }

  function rshFjSetTab(tabKey) {
    rshFjRenderTab(tabKey);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* =========================================================================
     3. CANVAS SIZING & RESPONSIVE WAYPOINTS (±31vw MOBILE / ±23vw DESKTOP)
  ========================================================================= */
  function rshFjResizeCanvases() {
    rshFjVw = window.innerWidth;
    rshFjVh = window.innerHeight;
    // Cap DPR to 1.75 on mobile GPUs for rock-solid 60fps smoothness
    const maxDpr = rshFjVw <= 767 ? 1.75 : 2;
    rshFjDpr = Math.min(window.devicePixelRatio || 1, maxDpr);

    [
      [rshFjFeatherCanvas, rshFjFeatherCtx],
      [rshFjDustCanvas, rshFjDustCtx]
    ].forEach(([cvs, c2d]) => {
      if (!cvs || !c2d) return;
      cvs.width = Math.floor(rshFjVw * rshFjDpr);
      cvs.height = Math.floor(rshFjVh * rshFjDpr);
      cvs.style.width = `${rshFjVw}px`;
      cvs.style.height = `${rshFjVh}px`;
      c2d.setTransform(rshFjDpr, 0, 0, rshFjDpr, 0, 0);
    });

    rshFjInitDustParticles();
  }

  function rshFjGetFeatherWidth(isMobile) {
    if (isMobile) {
      // Strictly clamped 82px–96px for narrow mobile screens (e.g. 360x800)
      return Math.min(96, Math.max(82, rshFjVw * 0.24));
    }
    // Strictly clamped 165px–195px for desktop monitors
    return Math.min(195, Math.max(165, rshFjVw * 0.14));
  }

  function rshFjMeasureWaypoints(stages, profile) {
    const scrollY = window.scrollY;
    const halfFeather = profile.featherWidth * 0.5;
    const edgePad = profile.isMobile ? 10 : 20;
    const centerX = rshFjVw * 0.5;
    const offsetPx = rshFjVw * profile.arcRatio; // ±31vw mobile, ±23vw desktop

    return stages.map((stageEl, idx) => {
      const side = stageEl.dataset.rshFjSide || (idx % 2 === 0 ? "right" : "left");
      const envCol = stageEl.querySelector(".rsh-fj-envelope-col");
      const envRect = envCol ? envCol.getBoundingClientRect() : stageEl.getBoundingClientRect();

      const rawX = side === "left" ? centerX - offsetPx : centerX + offsetPx;
      // Clamp safely inside viewport bounds so feather never clips off-screen
      const clampedX = Math.max(
        halfFeather + edgePad,
        Math.min(rshFjVw - halfFeather - edgePad, rawX)
      );

      const docY = envRect.top + scrollY + envRect.height * 0.48;

      return {
        x: clampedX,
        y: docY,
        side,
        envImg: stageEl.querySelector(".rsh-fj-envelope-img")
      };
    });
  }

  function rshFjSampleSCurve(p) {
    const count = rshFjWaypoints.length;
    if (count === 0) return { x: rshFjVw * 0.5, y: rshFjVh * 0.5, dx: 0, midArc: 0 };
    if (count === 1) return { x: rshFjWaypoints[0].x, y: rshFjWaypoints[0].y, dx: 0, midArc: 0 };

    const clamped = Math.max(0, Math.min(1, p));
    const scaled = clamped * (count - 1);
    const idx = Math.min(count - 2, Math.floor(scaled));
    const t = scaled - idx;

    const a = rshFjWaypoints[idx];
    const b = rshFjWaypoints[idx + 1];

    const s = t * t * (3 - 2 * t);
    const dsDt = 6 * t * (1 - t);

    return {
      x: a.x + (b.x - a.x) * s,
      y: a.y + (b.y - a.y) * t,
      dx: (b.x - a.x) * dsDt,
      midArc: Math.sin(t * Math.PI)
    };
  }

  /* =========================================================================
     4. DUAL MOTION PROFILES VIA GSAP.MATCHMEDIA()
  ========================================================================= */
  function rshFjTeardownJourney() {
    if (rshFjMm) {
      rshFjMm.revert();
      rshFjMm = null;
    }
    rshFjEnabled = false;
    rshFjWaypoints = [];
    rshFjActiveStages = [];
    if (rshFjFeatherCanvas) {
      rshFjFeatherCanvas.classList.remove("rsh-fj-is-ready");
      rshFjFeatherCanvas.style.display = "none";
      if (rshFjFeatherCtx) rshFjFeatherCtx.clearRect(0, 0, rshFjVw, rshFjVh);
    }
  }

  function rshFjBuildJourney(stages) {
    rshFjTeardownJourney();
    if (!stages || stages.length === 0) return;

    rshFjActiveStages = stages;
    rshFjEnabled = true;
    rshFjFeatherCanvas.style.display = "block";
    if (rshFjSpriteReady) {
      rshFjFeatherCanvas.classList.add("rsh-fj-is-ready");
    }

    requestAnimationFrame(() => {
      if (!rshFjEnabled || rshFjActiveStages.length === 0) return;

      rshFjMm = gsap.matchMedia();

      rshFjMm.add(
        {
          isMobile: "(max-width: 767px)",
          isDesktop: "(min-width: 768px)",
          reduceMotion: "(prefers-reduced-motion: reduce)"
        },
        context => {
          const { isMobile, reduceMotion } = context.conditions;

          if (reduceMotion) {
            rshFjEnabled = false;
            rshFjFeatherCanvas.style.display = "none";
            return;
          }

          rshFjProfile = {
            isMobile,
            featherWidth: rshFjGetFeatherWidth(isMobile),
            arcRatio: isMobile ? 0.31 : 0.23
          };

          rshFjWaypoints = rshFjMeasureWaypoints(rshFjActiveStages, rshFjProfile);
          rshFjScrubProxy.progress = 0;
          rshFjPrevProgress = 0;
          rshFjPrevScrollY = window.scrollY;
          rshFjAccumFrames = 0;
          rshFjFrameFloat = 0;

          const startPt = rshFjSampleSCurve(0);
          rshFjX = startPt.x;
          rshFjY = startPt.y - window.scrollY;

          // Scrubbed master S-Curve timeline
          gsap.timeline({
            scrollTrigger: {
              trigger: rshFjActiveStages[0],
              start: "center center",
              endTrigger: rshFjActiveStages[rshFjActiveStages.length - 1],
              end: "center center",
              scrub: rshFjConfig.scrubAmount,
              invalidateOnRefresh: true,
              onRefresh: () => {
                rshFjProfile.featherWidth = rshFjGetFeatherWidth(isMobile);
                rshFjWaypoints = rshFjMeasureWaypoints(rshFjActiveStages, rshFjProfile);
              }
            }
          }).to(rshFjScrubProxy, { progress: 1, ease: "none", duration: 1 });

          // Envelope parallax lift & subtle paper tilt reaction
          const liftPx = isMobile ? 7 : 13;
          const tiltMax = isMobile ? 1.4 : 2.2;

          rshFjActiveStages.forEach((stageEl, idx) => {
            const envImg = stageEl.querySelector(".rsh-fj-envelope-img");
            if (!envImg) return;
            const side = stageEl.dataset.rshFjSide || (idx % 2 === 0 ? "right" : "left");
            const dir = side === "left" ? 1 : -1;

            gsap
              .timeline({
                scrollTrigger: {
                  trigger: stageEl,
                  start: "top 78%",
                  end: "bottom 22%",
                  scrub: 1.2
                }
              })
              .fromTo(
                envImg,
                { y: liftPx * 0.8, rotation: -1.1 * dir, scale: 0.992 },
                { y: -liftPx, rotation: tiltMax * dir, scale: 1.018, ease: "sine.inOut", duration: 0.5 }
              )
              .to(envImg, { y: liftPx * 0.5, rotation: -0.6 * dir, scale: 1, ease: "sine.inOut", duration: 0.5 });
          });
        }
      );

      ScrollTrigger.refresh();
    });
  }

  /* =========================================================================
     5. 60FPS TICKER: IDLE VS SCROLLING FEATHER + AMBIENT GOLD DUST
  ========================================================================= */
  function rshFjInitDustParticles() {
    const targetCount = Math.min(46, Math.max(18, Math.floor((rshFjVw * rshFjVh) / 34000)));
    if (rshFjDustParticles.length === targetCount) return;

    rshFjDustParticles = Array.from({ length: targetCount }, () => ({
      x: Math.random() * rshFjVw,
      y: Math.random() * rshFjVh,
      r: 0.7 + Math.random() * 1.4,
      vx: (Math.random() - 0.5) * 0.14,
      vy: -0.07 - Math.random() * 0.18,
      alpha: 0.16 + Math.random() * 0.36,
      phase: Math.random() * Math.PI * 2
    }));
  }

  function rshFjRenderDust(now) {
    if (!rshFjDustCtx) return;
    rshFjDustCtx.clearRect(0, 0, rshFjVw, rshFjVh);
    rshFjDustBoost *= 0.92;

    for (let i = 0; i < rshFjDustParticles.length; i++) {
      const p = rshFjDustParticles[i];
      const twinkle = 0.72 + 0.28 * Math.sin(now * 0.0012 + p.phase);
      p.x += p.vx + Math.sin(now * 0.0005 + p.phase) * 0.07;
      p.y += p.vy - rshFjDustBoost * (0.4 + p.r * 0.2);

      if (p.y < -8) p.y = rshFjVh + 8;
      if (p.y > rshFjVh + 8) p.y = -8;
      if (p.x < -8) p.x = rshFjVw + 8;
      if (p.x > rshFjVw + 8) p.x = -8;

      rshFjDustCtx.beginPath();
      rshFjDustCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      rshFjDustCtx.fillStyle = `rgba(182, 141, 64, ${(p.alpha * twinkle).toFixed(3)})`;
      rshFjDustCtx.fill();
    }
  }

  function rshFjTick(timeSec, deltaMs) {
    const now = performance.now();
    const dt = Math.min(deltaMs / 1000, 0.05);
    const scrollY = window.scrollY;
    const dScroll = scrollY - rshFjPrevScrollY;
    const dProgress = rshFjScrubProxy.progress - rshFjPrevProgress;

    rshFjPrevScrollY = scrollY;
    rshFjPrevProgress = rshFjScrubProxy.progress;

    if (Math.abs(dScroll) > 0.25) {
      rshFjDustBoost = Math.max(-3.2, Math.min(3.2, rshFjDustBoost + dScroll * 0.04));
    }
    rshFjRenderDust(now);

    if (!rshFjEnabled || !rshFjSpriteReady || rshFjWaypoints.length === 0) return;

    const isScrolling = Math.abs(dScroll) > 0.3 || Math.abs(dProgress) > 0.00035;
    if (isScrolling) {
      rshFjLastScrollTs = now;
      rshFjAccumFrames += dScroll * rshFjConfig.scrollFrameSensitivity;
    }

    const isIdle = now - rshFjLastScrollTs > rshFjConfig.idleDelayMs;
    const totalFrames = rshFjFrames.length;

if (isIdle) {
      // عودة هادئة وبطيئة إلى وضعية السكون (Frame 0) عند التوقف
      if (rshFjFrameFloat > 0.15) {
        if (rshFjFrameFloat > totalFrames * 0.5) {
          rshFjFrameFloat += (totalFrames - rshFjFrameFloat) * Math.min(1, dt * rshFjConfig.idleReturnSpeed);
          if (rshFjFrameFloat >= totalFrames - 0.15) {
            rshFjFrameFloat = 0;
            rshFjAccumFrames = 0;
          }
        } else {
          rshFjFrameFloat += (0 - rshFjFrameFloat) * Math.min(1, dt * rshFjConfig.idleReturnSpeed);
          if (rshFjFrameFloat <= 0.15) {
            rshFjFrameFloat = 0;
            rshFjAccumFrames = 0;
          }
        }
      } else {
        rshFjFrameFloat = 0;
        rshFjAccumFrames = 0;
      }
    } else {
      const targetFrame = ((rshFjAccumFrames % totalFrames) + totalFrames) % totalFrames;
      let diff = targetFrame - rshFjFrameFloat;
      if (diff > totalFrames * 0.5) diff -= totalFrames;
      if (diff < -totalFrames * 0.5) diff += totalFrames;
      rshFjFrameFloat = ((rshFjFrameFloat + diff * Math.min(1, dt * rshFjConfig.frameFollowSpeed)) + totalFrames) % totalFrames;
    }

    const path = rshFjSampleSCurve(rshFjScrubProxy.progress);
    const hoverOffset = isIdle
      ? Math.sin(now * rshFjConfig.idleHoverSpeed) * rshFjConfig.idleHoverPx
      : Math.sin(now * rshFjConfig.idleHoverSpeed) * rshFjConfig.idleHoverPx * 0.35;

    const follow = Math.min(1, dt * 10);
    rshFjX += (path.x - rshFjX) * follow;
    rshFjY += (path.y - scrollY + hoverOffset - rshFjY) * follow;

    const bankNorm = Math.max(-1, Math.min(1, path.dx / Math.max(220, rshFjVw * 0.42)));
    const nearestIdx = Math.round(rshFjScrubProxy.progress * (rshFjWaypoints.length - 1));
    const side = rshFjWaypoints[nearestIdx]?.side || "right";
    const restDeg = side === "left" ? rshFjConfig.restingTiltDeg : -rshFjConfig.restingTiltDeg;

    const targetDeg = isIdle
      ? restDeg
      : bankNorm * rshFjConfig.maxBankDeg + restDeg * (1 - path.midArc);

    rshFjBankRad += (((targetDeg * Math.PI) / 180) - rshFjBankRad) * Math.min(1, dt * rshFjConfig.bankFollowSpeed);
    rshFjScale += (1 + path.midArc * rshFjConfig.swoopScaleBoost - rshFjScale) * Math.min(1, dt * rshFjConfig.bankFollowSpeed);
    rshFjFeatherCtx.clearRect(0, 0, rshFjVw, rshFjVh);

    const frame = rshFjFrames[Math.floor(rshFjFrameFloat) % totalFrames];
    const drawW = rshFjProfile.featherWidth * rshFjScale;
    const drawH = drawW * rshFjAspect;

    rshFjFeatherCtx.save();
    rshFjFeatherCtx.translate(rshFjX, rshFjY);
    rshFjFeatherCtx.rotate(rshFjBankRad);
    rshFjFeatherCtx.drawImage(
      rshFjSpriteImg,
      frame.x, frame.y, frame.w, frame.h,
      -drawW * 0.5, -drawH * 0.5, drawW, drawH
    );
    rshFjFeatherCtx.restore();
  }

  /* =========================================================================
     6. BOOTSTRAP & PUBLIC ISOLATED API
  ========================================================================= */
  let rshFjResizeTimer = null;
  window.addEventListener("resize", () => {
    rshFjResizeCanvases();
    clearTimeout(rshFjResizeTimer);
    rshFjResizeTimer = setTimeout(() => {
      if (rshFjEnabled && rshFjActiveStages.length > 0) {
        ScrollTrigger.refresh();
      }
    }, 150);
  });

  window.addEventListener("rsh-fj:tabchange", e => {
    if (e.detail && e.detail.tab) {
      rshFjRenderTab(e.detail.tab);
    }
  });

  async function rshFjInit() {
    rshFjBuildShell();
    rshFjResizeCanvases();
    rshFjPreloadEnvelopeAsset();
    rshFjRenderTab(rshFjActiveTab);

    if (!rshFjTickerBound) {
      rshFjTickerBound = true;
      gsap.ticker.add((t, dt) => rshFjTick(t, dt));
    }

    try {
      await rshFjLoadSpriteAssets();
    } catch (err) {
      console.warn("[rsh-fj] Feather sprite preload skipped:", err.message);
    }
  }

  // Expose isolated global controller for host site tab hooks if needed
  window.rshFjJourney = {
    setTab: rshFjSetTab,
    getActiveTab: () => rshFjActiveTab,
    refresh: () => ScrollTrigger.refresh(),
    destroy: () => rshFjTeardownJourney()
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", rshFjInit);
  } else {
    rshFjInit();
  }
})();