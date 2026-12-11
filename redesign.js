/* ==========================================================================
   XAHRA — LIVING EDITION (Interactive 3D Books + 3D Archive Shelf Engine)
   Pure CSS 3D + Single rAF Spring Loop + Zero Heavy Dependencies
   ========================================================================== */

(() => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     1. DATA — HERO VOLUMES, ARCHIVE PROJECTS, CERTIFICATIONS
     ------------------------------------------------------------------------ */
  const HERO_VOLUMES = [
    {
      id: "vol-cloud",
      vol: "VOL. I // UNDER THE HOOD",
      badge: "GCP",
      title: "Cloud & DevOps",
      note: "/* The heavy lifting */",
      spine: "CLOUD & DEVOPS",
      theme: "hbook-theme-navy",
      categoryJump: "iot",
      eyebrow: "Core Pillar 01 // Infrastructure",
      meta: "Google Cloud ACE · Docker · Linux · Network Engineering",
      lead: "Engineering resilient cloud foundations, containerized deployments, and reliable network architectures that keep mission-critical tools online.",
      problem: "Modern teams often struggle with brittle deployments, inconsistent environments, and network bottlenecks that stall delivery.",
      outcomes: [
        "Maintained 99% uptime across cloud tools and organizational AI platforms.",
        "Designed conceptual, logical, and physical enterprise campus network topologies.",
        "Diagnosed and resolved 15+ multi-layered hardware and routing disruptions."
      ],
      tags: ["Google Cloud (ACE)", "Docker", "Linux", "Network Engineering"]
    },
    {
      id: "vol-servicenow",
      vol: "VOL. II // ENTERPRISE BACKBONE",
      badge: "NOW",
      title: "ServiceNow Platform",
      note: "/* Where chaos gets tamed */",
      spine: "SERVICENOW",
      theme: "hbook-theme-royal",
      categoryJump: "servicenow",
      eyebrow: "Core Pillar 02 // ITSM & Architecture",
      meta: "CIS-DF (CMDB & CSDM) · Flow Designer · Business Rules",
      lead: "Architecting structured enterprise workflows, clean CMDB/CSDM data foundations, and automated service delivery on the ServiceNow platform.",
      problem: "Fragmented IT operations and manual ticketing slow down resolution times and hide asset dependencies.",
      outcomes: [
        "Built Campus Check — an end-to-end ServiceNow issue reporting & resolution app.",
        "Collaborated in a 6-person RiseUp team to ship a platform mobile app, lifting satisfaction by 40%.",
        "Certified in ServiceNow CIS-DF (CMDB & CSDM) with CSA & CAD in view."
      ],
      tags: ["ServiceNow Studio", "CIS-DF", "Flow Designer", "Business Rules", "ITSM"]
    },
    {
      id: "vol-ux",
      vol: "VOL. III // HUMAN FACTOR",
      badge: "UX",
      title: "Strategic UX Consultant",
      note: "/* How it actually feels */",
      spine: "STRATEGIC UX",
      theme: "hbook-theme-gold",
      categoryJump: "ux",
      eyebrow: "Core Pillar 03 // Advisory & Governance",
      meta: "Information Architecture · User Journeys · Design Governance",
      lead: "Advising organizations on high-level user journeys, information architecture, and design governance frameworks — clarity without pixel-pushing.",
      problem: "Engineering-heavy products frequently lose adoption because workflows reflect internal databases instead of human mental models.",
      outcomes: [
        "Designed 5+ high-fidelity POC interfaces that accelerated client buy-in by 40%.",
        "Synthesized program metrics into structured design systems, boosting engagement by 20%.",
        "Coordinated design systems and operations across 1,000+ active learners."
      ],
      tags: ["Information Architecture", "User Journeys", "Design Governance", "Systems Thinking"]
    }
  ];

  const ARCHIVE_ITEMS = [
    {
      id: "campus-check",
      num: "01",
      category: "servicenow",
      categoryLabel: "ServiceNow Application",
      year: "2026",
      title: "Campus Check",
      monogram: "Cc",
      summary: "Centralized university campus issue reporting & automated resolution built in ServiceNow Studio.",
      bg: "linear-gradient(155deg, #10246e 0%, #050c33 100%)",
      spineBg: "#0b1a54",
      ink: "#ffffff",
      accent: "#f5d372",
      lead: "An end-to-end ServiceNow application engineered to centralize campus maintenance and IT issue reporting across university departments.",
      problem: "Campus issues were previously tracked via fragmented emails and spreadsheets, causing delayed investigations and zero visibility for students or facility leads.",
      outcomes: [
        "Architected custom data tables, Flow Designer automations, and Business Rules to route issues automatically.",
        "Standardized the full lifecycle from ticket submission to investigation and verified resolution.",
        "Designed for clarity so non-technical reporters and fulfillment agents share one source of truth."
      ],
      tags: ["ServiceNow Studio", "Flow Designer", "Business Rules", "Issue Automation"]
    },
    {
      id: "ai-workshop",
      num: "02",
      category: "ai",
      categoryLabel: "Workshop Facilitation",
      year: "2025",
      title: "Building Products with AI",
      monogram: "Ai",
      summary: "Hands-on technical workshop for DesignIT Africa teaching teams to architect and deploy n8n AI agents.",
      bg: "linear-gradient(155deg, #271b59 0%, #0a0826 100%)",
      spineBg: "#1b1242",
      ink: "#ffffff",
      accent: "#d5b8ff",
      lead: "A practical, build-along technical workshop empowering cross-functional participants to move from AI curiosity to working agentic workflows.",
      problem: "Many product and operations professionals wanted to integrate AI into real products but struggled to bridge LLM prompts with reliable automation pipelines.",
      outcomes: [
        "Guided cross-functional cohorts through designing and deploying end-to-end AI agents with n8n.",
        "Demystified API orchestration, webhook triggers, and human-in-the-loop guardrails.",
        "Part of broader AI enablement work that has trained 15+ staff and reduced manual workload by 30%."
      ],
      tags: ["n8n Orchestration", "AI Agents", "Technical Training", "DesignIT Africa"]
    },
    {
      id: "greenhouse",
      num: "03",
      category: "iot",
      categoryLabel: "TETFAIR4 Fellow · Innov8 Hub",
      year: "2024",
      title: "Smart Greenhouse Monitor",
      monogram: "Sg",
      summary: "End-to-end smart agriculture IoT sensor suite paired with custom data analysis models.",
      bg: "linear-gradient(155deg, #0d3b32 0%, #041714 100%)",
      spineBg: "#0a2d26",
      ink: "#ffffff",
      accent: "#88e6c8",
      lead: "A hardware-to-software smart agricultural monitoring system developed at Innov8 Hub to optimize greenhouse climate conditions.",
      problem: "Unmonitored temperature, humidity, and soil shifts lead to unpredictable crop yields and reactive farming decisions.",
      outcomes: [
        "Combined physical IoT environmental sensors and microcontrollers with structured data analysis models.",
        "Translated raw telemetry into clear, actionable alerts for greenhouse operators.",
        "Selected and executed under the TETFAIR4 Fellowship program."
      ],
      tags: ["IoT Sensors", "Microcontrollers", "Data Analysis", "Innov8 Hub"]
    },
    {
      id: "qties",
      num: "04",
      category: "ux",
      categoryLabel: "Mobile Social Platform · UX",
      year: "2025",
      title: "QTies App",
      monogram: "Qt",
      summary: "Community-driven mobile social platform designed around intuitive onboarding and effortless interaction.",
      bg: "linear-gradient(155deg, #4f3a0d 0%, #1d1404 100%)",
      spineBg: "#3d2c08",
      ink: "#ffffff",
      accent: "#f5d372",
      lead: "End-to-end UX architecture and mobile interface design for QTies, a community-driven social platform built for warm, low-friction connection.",
      problem: "Community mobile apps often lose new members during cluttered onboarding flows and overly complex feed navigation.",
      outcomes: [
        "Designed streamlined user journeys and clear information architecture for mobile-first engagement.",
        "Crafted cohesive visual layouts and interactive prototypes focused on everyday usability.",
        "Balanced expressive community identity with calm, accessible navigation patterns."
      ],
      tags: ["UX Architecture", "Mobile Social", "User Journeys", "Figma"]
    },
    {
      id: "enovate",
      num: "05",
      category: "ux",
      categoryLabel: "Ed-Tech Platform · UX & Media",
      year: "2025",
      title: "e-novate.ng",
      monogram: "En",
      summary: "Ed-tech skills training platform combining responsive UX layouts with structured instructional media.",
      bg: "linear-gradient(155deg, #0d3252 0%, #041224 100%)",
      spineBg: "#0a2742",
      ink: "#ffffff",
      accent: "#8fd4ff",
      lead: "Platform UX architecture, responsive layouts, and instructional media production for e-novate.ng, an online skills training portal.",
      problem: "Learners needed a structured, distraction-free course experience that paired cleanly with video-based skill modules.",
      outcomes: [
        "Built responsive platform layouts across Figma, Lunacy, and Adobe XD.",
        "Produced 20+ instructional video assets and visual layouts with 100% on-time delivery.",
        "Created a consistent visual system supporting active training cohorts."
      ],
      tags: ["Ed-Tech", "Platform UX", "Figma & Adobe XD", "Media Systems"]
    },
    {
      id: "internet-governance",
      num: "06",
      category: "iot",
      categoryLabel: "Academic Publication",
      year: "2021",
      title: "Internet Governance Review",
      monogram: "Ig",
      summary: "Peer-reviewed systematic review analyzing global internet infrastructure models and operational policies.",
      bg: "linear-gradient(155deg, #1b2a4a 0%, #070d1f 100%)",
      spineBg: "#131f38",
      ink: "#ffffff",
      accent: "#9cc3ff",
      lead: "Co-authored peer-reviewed systematic review examining global internet infrastructure models, governance standards, and telecommunications policy.",
      problem: "Rapidly evolving global networks create fragmented governance standards across regions and infrastructure operators.",
      outcomes: [
        "Synthesized peer-reviewed literature across global telecommunications and internet governance frameworks.",
        "Published in December 2021, establishing a rigorous research foundation for later enterprise systems work."
      ],
      tags: ["Systematic Review", "Telecommunications", "Governance Policy", "Published Dec 2021"]
    },
    {
      id: "aurora",
      num: "07",
      category: "ux",
      categoryLabel: "Active Lab // App",
      year: "2026",
      title: "Project Aurora",
      monogram: "Au",
      summary: "Exploratory mobile application in early architecture and concept modeling — coming soon.",
      bg: "linear-gradient(155deg, #2b1d54 0%, #0c0621 100%)",
      spineBg: "#211542",
      ink: "#ffffff",
      accent: "#f5d372",
      lead: "An independent digital product venture currently in concept modeling and systems architecture under Xahra Labs.",
      problem: "Exploring how calm, human-centered mobile interfaces can simplify everyday complexity without visual noise.",
      outcomes: [
        "Currently in architecture, information design, and early interactive prototyping.",
        "Built from first principles around speed, clarity, and intentional craft."
      ],
      tags: ["By Xahra", "Product Architecture", "Mobile UX", "Coming Soon"]
    },
    {
      id: "build",
      num: "08",
      category: "ux",
      categoryLabel: "Active Lab // Media",
      year: "2026",
      title: "Build",
      monogram: "Bd",
      summary: "“One pace at a time.” — Faceless, reflective digital media brand for builders in progress.",
      bg: "linear-gradient(155deg, #e0b94f 0%, #997319 100%)",
      spineBg: "#a67d1b",
      ink: "#060a24",
      accent: "#060a24",
      lead: "A faceless, high-affinity inspirational media brand sharing honest, quiet, reflective process content for builders in the middle of their journey.",
      problem: "Tech and creative media often celebrates overnight hype while ignoring the steady, quiet discipline of real craft.",
      outcomes: [
        "Anchored around the ethos: “One pace at a time.”",
        "Combines editorial storytelling, visual restraint, and sustainable creative systems."
      ],
      tags: ["By Xahra", "Digital Media", "Editorial Brand", "One Pace at a Time"]
    }
  ];

  const CERTIFICATIONS = [
    { name: "ServiceNow CIS-DF (CMDB & CSDM)", issuer: "ServiceNow", date: "Aug 2026", track: "servicenow" },
    { name: "ServiceNow CSA (In View)", issuer: "ServiceNow", date: "In View", track: "servicenow" },
    { name: "ServiceNow CAD (In View)", issuer: "ServiceNow", date: "In View", track: "servicenow" },
    { name: "ServiceNow IT Leadership Certificate", issuer: "ServiceNow / LinkedIn", date: "May 2026", track: "servicenow" },
    { name: "Google Cloud Associate Cloud Engineer (ACE)", issuer: "Google Cloud", date: "Aug 2026", track: "cloud-ai" },
    { name: "No-Code Machine Learning Certification", issuer: "3MTT Nigeria", date: "2026", track: "cloud-ai" },
    { name: "Microsoft Azure AI Fundamentals", issuer: "Microsoft Learn", date: "Dec 2023", track: "cloud-ai" },
    { name: "Power BI Learning Track (7 Certifications)", issuer: "Microsoft Learn", date: "Completed", track: "cloud-ai" },
    { name: "Atlassian Agile Project Management", issuer: "Atlassian / LinkedIn", date: "Jan 2026", track: "agile" },
    { name: "PMI Agile Foundations", issuer: "PMI Certification", date: "Dec 2025", track: "agile" },
    { name: "Essential Digital Skills for Women & Youth", issuer: "UNITAR (UN)", date: "2024", track: "agile" },
    { name: "Citizenship and Leadership Training", issuer: "Fed. Ministry of Youth Dev.", date: "2015", track: "agile" }
  ];

  /* ------------------------------------------------------------------------
     2. NAV PROGRESS & MOBILE MENU
     ------------------------------------------------------------------------ */
  const navProgress = document.getElementById("navProgress");
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");

  window.addEventListener("scroll", () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    const pct = h > 0 ? Math.min(100, (window.scrollY / h) * 100) : 0;
    navProgress.style.width = `${pct}%`;
  }, { passive: true });

  function setDrawer(open) {
    menuToggle.setAttribute("aria-expanded", String(open));
    mobileDrawer.hidden = !open;
  }

  menuToggle.addEventListener("click", () => {
    setDrawer(mobileDrawer.hidden);
  });

  mobileDrawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setDrawer(false));
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 900 && !mobileDrawer.hidden) setDrawer(false);
  });

  /* ------------------------------------------------------------------------
     3. HERO 3D HARDCOVER VOLUMES (Spring Physics + Cursor Wave)
     ------------------------------------------------------------------------ */
  const heroStage = document.getElementById("heroBooksStage");
  const heroCaption = document.getElementById("heroBookCaption");

  const heroBookStates = HERO_VOLUMES.map((v, i) => {
    const wrap = document.createElement("div");
    wrap.className = `hbook-wrap ${v.theme}`;
    wrap.setAttribute("role", "button");
    wrap.setAttribute("tabindex", "0");
    wrap.setAttribute("aria-label", `Open ${v.title} volume`);

    wrap.innerHTML = `
      <div class="hbook-shadow"></div>
      <div class="hbook-3d">
        <div class="hbook-face hbook-page">
          <strong>${v.title}</strong>
          <span>${v.meta}</span>
        </div>
        <div class="hbook-face hbook-front">
          <div>
            <div class="hb-vol">${v.vol}</div>
            <span class="hb-badge">${v.badge}</span>
          </div>
          <div>
            <div class="hb-title">${v.title}</div>
            <div class="hb-sub">${v.note}</div>
          </div>
          <div class="hb-foot">
            <span>Inspect Volume</span>
            <span>&rarr;</span>
          </div>
        </div>
        <div class="hbook-face hbook-spine">${v.spine}</div>
        <div class="hbook-face hbook-fore"></div>
      </div>
    `;

    heroStage.appendChild(wrap);

    const openAction = () => openSheet(v, "pillar");
    wrap.addEventListener("click", openAction);
    wrap.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openAction();
      }
    });

    wrap.addEventListener("pointerenter", () => {
      heroHovered = i;
      heroCaption.innerHTML = `
        <span class="hbc-vol">${v.vol}</span>
        <span class="hbc-note">${v.title} &mdash; click to open details</span>
      `;
    });

    wrap.addEventListener("pointerleave", () => {
      if (heroHovered === i) heroHovered = -1;
    });

    return {
      el: wrap,
      front: wrap.querySelector(".hbook-front"),
      x: (i - 1) * 120,
      y: 0,
      z: 0,
      rx: 0,
      ry: -14,
      rz: (i - 1) * 6,
      s: 1,
      vx: 0, vy: 0, vz: 0, vrx: 0, vry: 0, vrz: 0, vs: 0
    };
  });

  let heroHovered = -1;
  let heroPointer = { x: 0.5, y: 0.5, inside: false };

  heroStage.addEventListener("pointermove", (e) => {
    const r = heroStage.getBoundingClientRect();
    heroPointer.x = (e.clientX - r.left) / r.width;
    heroPointer.y = (e.clientY - r.top) / r.height;
    heroPointer.inside = true;
  });

  heroStage.addEventListener("pointerleave", () => {
    heroPointer.inside = false;
    heroHovered = -1;
  });

  function stepSpring(curr, vel, target, k, c, dt) {
    const a = (target - curr) * k - vel * c;
    vel += a * dt;
    curr += vel * dt;
    return [curr, vel];
  }

  /* ------------------------------------------------------------------------
     4. ARCHIVE 3D CURVED SHELF (Leon Vasari Spine-to-Cover + Grid Morph)
     ------------------------------------------------------------------------ */
  const shelfShell = document.getElementById("shelfShell");
  const shelfViewport = document.getElementById("shelfViewport");
  const shelfStage = document.getElementById("shelfStage");
  const shelfHoverLeft = document.getElementById("shelfHoverLeft");
  const shelfHoverRight = document.getElementById("shelfHoverRight");
  const archiveGridWrap = document.getElementById("archiveGridWrap");
  const archiveGrid = document.getElementById("archiveGrid");
  const capKicker = document.getElementById("capKicker");
  const capTitle = document.getElementById("capTitle");
  const capSummary = document.getElementById("capSummary");

  let filteredItems = [...ARCHIVE_ITEMS];
  let shelfScroll = 0;
  let shelfTarget = 0;
  let activeIdx = 0;
  let shelfHovered = -1;
  let hoverPanSpeed = 0; // <0 pans left, >0 pans right when hovering shelf edges
  let wasHoverPanning = false;
  let isDragging = false;
  let dragStartX = 0;
  let dragStartT = 0;
  let draggedDistance = 0;
  let shelfVolumes = [];
  let shelfPointer = { x: 0, y: 0 };

  function buildShelf() {
    shelfStage.innerHTML = "";
    archiveGrid.innerHTML = "";

    shelfScroll = 0;
    shelfTarget = 0;
    activeIdx = 0;

    shelfVolumes = filteredItems.map((item, idx) => {
      const el = document.createElement("div");
      el.className = "svol";
      el.innerHTML = `
        <div class="svol-face svol-spine" style="background:${item.spineBg};color:${item.ink}">
          <span class="svol-spine-num">${item.num}</span>
          <span class="svol-spine-title">${item.title}</span>
          <span class="svol-spine-year">${item.year}</span>
        </div>
        <div class="svol-face svol-cover" style="background:${item.bg};color:${item.ink}">
          <div class="svol-cover-top">
            <span>ED. ${item.num}</span>
            <span>${item.year}</span>
          </div>
          <div class="svol-cover-art">
            <span class="svol-cover-monogram" style="color:${item.accent}">${item.monogram}</span>
          </div>
          <div>
            <div class="svol-cover-title">${item.title}</div>
            <div class="svol-cover-sub">${item.categoryLabel}</div>
            <div class="svol-cover-cta" style="color:${item.accent}">
              <span>Open Sheet</span>
              <span>&rarr;</span>
            </div>
          </div>
        </div>
      `;

      el.addEventListener("pointerenter", () => { shelfHovered = idx; });
      el.addEventListener("pointerleave", () => { if (shelfHovered === idx) shelfHovered = -1; });
      el.addEventListener("click", () => {
        if (draggedDistance > 8) return;
        if (Math.round(shelfTarget) === idx) {
          openSheet(item, "project");
        } else {
          shelfTarget = idx;
        }
      });

      shelfStage.appendChild(el);

      // Grid card
      const gCard = document.createElement("button");
      gCard.type = "button";
      gCard.className = "agrid-card";
      gCard.innerHTML = `
        <div>
          <div class="agrid-kicker">${item.num} &middot; ${item.categoryLabel} &middot; ${item.year}</div>
          <h3>${item.title}</h3>
          <p>${item.summary}</p>
        </div>
        <div class="agrid-foot">
          <span>${item.tags.slice(0, 2).join(" · ")}</span>
          <span>Open &rarr;</span>
        </div>
      `;
      gCard.addEventListener("click", () => openSheet(item, "project"));
      archiveGrid.appendChild(gCard);

      return {
        el,
        spine: el.querySelector(".svol-spine"),
        cover: el.querySelector(".svol-cover"),
        lift: 0
      };
    });

    updateShelfCaption(0, 0);
  }

  function animateMaskText(el, text, dir) {
    el.textContent = text;
    if (prefersReducedMotion || dir === 0 || !el.animate) return;
    el.animate(
      [
        { transform: `translateY(${dir > 0 ? "105%" : "-105%"})` },
        { transform: "translateY(0)" }
      ],
      { duration: 480, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)", fill: "both" }
    );
  }

  function updateShelfCaption(idx, dir) {
    const item = filteredItems[idx];
    if (!item) return;
    animateMaskText(capKicker, `${item.categoryLabel} · ${item.year}`, dir);
    animateMaskText(capTitle, item.title, dir);
    animateMaskText(capSummary, item.summary, dir);
  }

  // Drag to scrub shelf
  shelfViewport.addEventListener("pointerdown", (e) => {
    isDragging = true;
    dragStartX = e.clientX;
    dragStartT = shelfTarget;
    draggedDistance = 0;
  });

  const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

  window.addEventListener("pointermove", (e) => {
    const rect = shelfViewport.getBoundingClientRect();
    const insideShelf = !shelfShell.hidden && e.clientY >= rect.top && e.clientY <= rect.bottom && e.clientX >= rect.left && e.clientX <= rect.right;
    if (!isCoarsePointer && insideShelf && !isDragging && detailSheet.hidden) {
      const nx = clamp(((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2, -1, 1);
      const ny = clamp(((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2, -1, 1);
      shelfPointer.x = nx;
      shelfPointer.y = ny;

      // Hover left (nx < -0.32) or right (nx > 0.32) smoothly glides the shelf
      const deadZone = 0.32;
      if (Math.abs(nx) > deadZone) {
        const strength = (Math.abs(nx) - deadZone) / (1 - deadZone);
        hoverPanSpeed = Math.sign(nx) * (0.9 + strength * 2.1);
        shelfHoverLeft.classList.toggle("active", nx < -deadZone && shelfScroll > 0.05);
        shelfHoverRight.classList.toggle("active", nx > deadZone && shelfScroll < filteredItems.length - 1.05);
      } else {
        hoverPanSpeed = 0;
        shelfHoverLeft.classList.remove("active");
        shelfHoverRight.classList.remove("active");
      }
    } else {
      shelfPointer.x *= 0.85;
      shelfPointer.y *= 0.85;
      hoverPanSpeed = 0;
      shelfHoverLeft.classList.remove("active");
      shelfHoverRight.classList.remove("active");
    }

    if (!isDragging) return;
    const dx = e.clientX - dragStartX;
    draggedDistance = Math.abs(dx);
    if (draggedDistance > 5) {
      const next = dragStartT - dx / 95;
      shelfTarget = Math.max(-0.35, Math.min(filteredItems.length - 0.65, next));
    }
  }, { passive: true });

  shelfViewport.addEventListener("pointerleave", () => {
    hoverPanSpeed = 0;
    shelfHoverLeft.classList.remove("active");
    shelfHoverRight.classList.remove("active");
  });

  window.addEventListener("pointerup", () => {
    if (!isDragging) return;
    isDragging = false;
    shelfTarget = Math.max(0, Math.min(filteredItems.length - 1, Math.round(shelfTarget)));
  });

  // Keyboard support when shelf is focused
  shelfViewport.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      shelfTarget = Math.min(filteredItems.length - 1, Math.round(shelfTarget) + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      shelfTarget = Math.max(0, Math.round(shelfTarget) - 1);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const item = filteredItems[activeIdx];
      if (item) openSheet(item, "project");
    }
  });

  // Category filter pills
  document.getElementById("archiveFilters").addEventListener("click", (e) => {
    const btn = e.target.closest(".pill");
    if (!btn) return;
    document.querySelectorAll("#archiveFilters .pill").forEach((p) => {
      const on = p === btn;
      p.classList.toggle("active", on);
      p.setAttribute("aria-selected", String(on));
    });
    const cat = btn.dataset.cat;
    filteredItems = cat === "all" ? [...ARCHIVE_ITEMS] : ARCHIVE_ITEMS.filter((i) => i.category === cat);
    buildShelf();
  });

  // 3D Shelf <-> Grid View Switcher
  const btnViewShelf = document.getElementById("btnViewShelf");
  const btnViewGrid = document.getElementById("btnViewGrid");

  function setArchiveView(mode) {
    const isGrid = mode === "grid";
    shelfShell.hidden = isGrid;
    archiveGridWrap.hidden = !isGrid;
    btnViewShelf.classList.toggle("active", !isGrid);
    btnViewShelf.setAttribute("aria-pressed", String(!isGrid));
    btnViewGrid.classList.toggle("active", isGrid);
    btnViewGrid.setAttribute("aria-pressed", String(isGrid));
  }

  btnViewShelf.addEventListener("click", () => setArchiveView("shelf"));
  btnViewGrid.addEventListener("click", () => setArchiveView("grid"));

  /* ------------------------------------------------------------------------
     5. SINGLE rAF LOOP (Hero 3D Books + Archive Curved 3D Shelf)
     ------------------------------------------------------------------------ */
  const smoothstep = (x) => x * x * (3 - 2 * x);
  let lastTime = performance.now();

  function tick(now) {
    const dt = Math.min(0.04, (now - lastTime) / 1000);
    lastTime = now;
    const t = now * 0.001;

    // A) Animate Hero 3D Hardcover Volumes
    const stageW = heroStage.clientWidth || 480;
    const isCompact = stageW < 460;
    const bw = isCompact ? Math.min(116, Math.floor(stageW * 0.3)) : Math.min(162, Math.floor(stageW * 0.31));
    const bh = Math.round(bw * 1.42);
    const spread = isCompact ? Math.round(bw * 1.04) : Math.round(bw * 1.12);

    heroBookStates.forEach((b, i) => {
      const offset = i - 1; // -1, 0, 1
      const isHover = heroHovered === i;
      const anyHover = heroHovered !== -1;

      const wave = heroPointer.inside && !isCoarsePointer
        ? Math.exp(-Math.pow((heroPointer.x - (0.5 + offset * 0.25)) * 3.2, 2))
        : (Math.sin(t * 1.1 + i * 1.4) * 0.5 + 0.5) * 0.28;

      const tx = offset * spread + (anyHover && !isHover ? Math.sign(i - heroHovered) * 18 : 0);
      const ty = Math.abs(offset) * 10 - (isHover ? 24 : wave * 14) + (prefersReducedMotion ? 0 : Math.sin(t * 1.3 + i * 1.9) * 3.5);
      const tz = isHover ? 90 : (1 - Math.abs(offset)) * 18 + wave * 24;
      const trx = heroPointer.inside && !isCoarsePointer ? (heroPointer.y - 0.5) * -12 : 3;
      const try_ = (isHover ? -4 : -10 + offset * 4) + (heroPointer.inside && !isCoarsePointer ? (heroPointer.x - 0.5) * 14 : 0);
      const trz = isHover ? 0 : offset * 4.5;
      const ts = isHover ? 1.06 : 1;

      if (prefersReducedMotion) {
        b.x = tx; b.y = ty; b.z = tz; b.rx = trx; b.ry = try_; b.rz = trz; b.s = ts;
      } else {
        const sub = 3;
        const h = dt / sub;
        for (let k = 0; k < sub; k++) {
          [b.x, b.vx] = stepSpring(b.x, b.vx, tx, 110, 16, h);
          [b.y, b.vy] = stepSpring(b.y, b.vy, ty, 110, 16, h);
          [b.z, b.vz] = stepSpring(b.z, b.vz, tz, 120, 18, h);
          [b.rx, b.vrx] = stepSpring(b.rx, b.vrx, trx, 130, 17, h);
          [b.ry, b.vry] = stepSpring(b.ry, b.vry, try_, 130, 17, h);
          [b.rz, b.vrz] = stepSpring(b.rz, b.vrz, trz, 110, 16, h);
          [b.s, b.vs] = stepSpring(b.s, b.vs, ts, 140, 18, h);
        }
      }

      b.el.style.setProperty("--bw", `${bw}px`);
      b.el.style.setProperty("--bh", `${bh}px`);
      b.el.style.setProperty("--bd", `${Math.round(bw * 0.14)}px`);
      b.el.style.transform = `translate3d(${b.x - bw / 2}px, ${b.y - bh / 2}px, ${b.z}px) rotateZ(${b.rz}deg) rotateX(${b.rx}deg) rotateY(${b.ry}deg) scale(${b.s})`;
      b.el.style.zIndex = String(Math.round(50 + b.z));
      b.front.style.setProperty("--open", isHover ? "1" : "0");
      b.front.style.setProperty("--gx", `${b.ry * 2.2}px`);
    });

    // B) Animate Curved 3D Archive Shelf
    if (!shelfShell.hidden && shelfVolumes.length > 0) {
      // Smooth hover-left / hover-right gliding
      if (hoverPanSpeed !== 0 && !isDragging) {
        shelfTarget = clamp(shelfTarget + hoverPanSpeed * dt, 0, filteredItems.length - 1);
        wasHoverPanning = true;
      } else if (wasHoverPanning && !isDragging) {
        shelfTarget = clamp(Math.round(shelfTarget), 0, filteredItems.length - 1);
        wasHoverPanning = false;
      }

      const k = isDragging ? 18 : 6.2;
      if (prefersReducedMotion) {
        shelfScroll = shelfTarget;
      } else {
        shelfScroll += (shelfTarget - shelfScroll) * (1 - Math.exp(-k * dt));
      }

      const nextActive = Math.max(0, Math.min(filteredItems.length - 1, Math.round(shelfScroll)));
      if (nextActive !== activeIdx) {
        const dir = nextActive > activeIdx ? 1 : -1;
        activeIdx = nextActive;
        updateShelfCaption(activeIdx, dir);
      }

      const mobileShelf = window.innerWidth <= 780;
      const sh = mobileShelf ? 240 : 292;
      const sw = Math.round(sh * 0.21);
      const sd = Math.round(sh * 0.68);
      const gap = Math.round(sh * 0.045);

      shelfStage.style.setProperty("--sh", `${sh}px`);
      shelfStage.style.setProperty("--sw", `${sw}px`);
      shelfStage.style.setProperty("--sd", `${sd}px`);

      shelfVolumes.forEach((v, idx) => {
        const r = idx - shelfScroll;
        const absR = Math.abs(r);
        const o = smoothstep(Math.max(0, 1 - absR));

        // Smoothly push neighbours apart when center volume turns 90deg to cover
        const B = absR < 1 ? (r + Math.sin(Math.PI * r) / Math.PI) / 2 : Math.sign(r) * 0.5;
        const x = r * (sw + gap) + (sd - sw + 1.8 * gap) * B;

        // Subtle curved bowl recession into depth
        const depthCurve = Math.min(1, absR / 4.2);
        const z = o * 68 - depthCurve * depthCurve * 190;
        const wantLift = shelfHovered === idx && absR > 0.5 ? 1 : 0;
        v.lift += (wantLift - v.lift) * (1 - Math.exp(-12 * dt));
        const y = depthCurve * 22 - o * 6 - v.lift * 16;

        const tiltY = isCoarsePointer ? 0 : o * shelfPointer.x * 7;
        const tiltX = isCoarsePointer ? 0 : o * -shelfPointer.y * 4;
        const rotY = Math.sign(r) * Math.min(1, absR / 3) * 18 * (1 - o) - 90 * o + tiltY;
        const rotZ = -2.2 * o;

        v.el.style.transform = `translate3d(${x}px, ${y}px, ${z}px) rotateZ(${rotZ}deg) rotateX(${tiltX}deg) rotateY(${rotY}deg)`;
        v.el.style.zIndex = String(Math.round(500 + z));
        v.spine.style.setProperty("--shade", String(Math.min(0.55, o * 0.5 + depthCurve * 0.35)));
        v.cover.style.setProperty("--shade", String((1 - o) * 0.72));
      });
    }

    requestAnimationFrame(tick);
  }

  buildShelf();
  requestAnimationFrame(tick);

  /* ------------------------------------------------------------------------
     6. EXPERIENCE ACCORDION
     ------------------------------------------------------------------------ */
  document.querySelectorAll("[data-role]").forEach((card) => {
    const btn = card.querySelector(".role-trigger");
    btn.addEventListener("click", () => {
      const open = card.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    });
  });

  /* ------------------------------------------------------------------------
     7. CERTIFICATIONS FILTERING
     ------------------------------------------------------------------------ */
  const certsGrid = document.getElementById("certsGrid");

  function renderCerts(track) {
    const list = track === "all" ? CERTIFICATIONS : CERTIFICATIONS.filter((c) => c.track === track);
    certsGrid.innerHTML = list.map((c) => `
      <article class="cert-item">
        <h4>${c.name}</h4>
        <div class="cert-meta">
          <span>${c.issuer}</span>
          <span>${c.date}</span>
        </div>
      </article>
    `).join("");
  }

  document.getElementById("certFilters").addEventListener("click", (e) => {
    const btn = e.target.closest(".pill");
    if (!btn) return;
    document.querySelectorAll("#certFilters .pill").forEach((p) => {
      const on = p === btn;
      p.classList.toggle("active", on);
      p.setAttribute("aria-selected", String(on));
    });
    renderCerts(btn.dataset.track);
  });

  renderCerts("all");

  /* ------------------------------------------------------------------------
     8. LABS QUICK OPEN BUTTONS
     ------------------------------------------------------------------------ */
  document.querySelectorAll("[data-open-project]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = ARCHIVE_ITEMS.find((i) => i.id === btn.dataset.openProject);
      if (item) openSheet(item, "project");
    });
  });

  /* ------------------------------------------------------------------------
     9. WARM PAPER EDITORIAL DETAIL SHEET (Modal)
     ------------------------------------------------------------------------ */
  const sheetBackdrop = document.getElementById("sheetBackdrop");
  const detailSheet = document.getElementById("detailSheet");
  const sheetClose = document.getElementById("sheetClose");

  const sheetEyebrow = document.getElementById("sheetEyebrow");
  const sheetTitle = document.getElementById("sheetTitle");
  const sheetMeta = document.getElementById("sheetMeta");
  const sheetLead = document.getElementById("sheetLead");
  const sheetProblem = document.getElementById("sheetProblem");
  const sheetOutcomes = document.getElementById("sheetOutcomes");
  const sheetTags = document.getElementById("sheetTags");
  const sheetActions = document.getElementById("sheetActions");
  const sheetCoverPreview = document.getElementById("sheetCoverPreview");

  let lastFocus = null;

  function openSheet(item, type) {
    lastFocus = document.activeElement;

    sheetEyebrow.textContent = type === "pillar" ? item.eyebrow : `${item.categoryLabel} · ${item.year}`;
    sheetTitle.textContent = item.title;
    sheetMeta.textContent = type === "pillar" ? item.meta : `Edition ${item.num} · Fatimah Ismaila (Xahra)`;
    sheetLead.textContent = item.lead;
    sheetProblem.textContent = item.problem;
    sheetOutcomes.innerHTML = item.outcomes.map((o) => `<li>${o}</li>`).join("");
    sheetTags.innerHTML = item.tags.map((t) => `<span>${t}</span>`).join("");

    if (type === "pillar") {
      sheetCoverPreview.style.background = item.theme === "hbook-theme-gold"
        ? "linear-gradient(145deg, #e8c45e 0%, #b88e25 100%)"
        : "linear-gradient(155deg, #10246e 0%, #050c33 100%)";
      sheetCoverPreview.style.color = item.theme === "hbook-theme-gold" ? "#060a24" : "#ffffff";
      sheetCoverPreview.innerHTML = `
        <div style="font-size:11px;font-weight:700;letter-spacing:.14em;padding-left:10px;">${item.vol}</div>
        <div style="font-family:var(--serif);font-style:italic;font-size:64px;text-align:center;">${item.badge}</div>
        <div style="padding-left:10px;">
          <div style="font-size:22px;font-weight:800;line-height:1.15;">${item.title}</div>
          <div style="font-size:12px;opacity:.8;margin-top:4px;">${item.note}</div>
        </div>
      `;
      sheetActions.innerHTML = `
        <a href="#projects" class="sheet-btn-dark" id="sheetJumpProjects">Browse Related Work &rarr;</a>
        <a href="#contact" class="sheet-close" id="sheetJumpContact">Discuss a Project</a>
      `;
      document.getElementById("sheetJumpProjects").addEventListener("click", () => {
        closeSheet();
        const filterBtn = document.querySelector(`#archiveFilters .pill[data-cat="${item.categoryJump}"]`);
        if (filterBtn) filterBtn.click();
      });
      document.getElementById("sheetJumpContact").addEventListener("click", closeSheet);
    } else {
      sheetCoverPreview.style.background = item.bg;
      sheetCoverPreview.style.color = item.ink;
      sheetCoverPreview.innerHTML = `
        <div style="font-size:11px;font-weight:700;letter-spacing:.14em;padding-left:10px;">EDITION ${item.num} · ${item.year}</div>
        <div style="font-family:var(--serif);font-style:italic;font-size:74px;text-align:center;color:${item.accent};">${item.monogram}</div>
        <div style="padding-left:10px;">
          <div style="font-size:22px;font-weight:800;line-height:1.15;">${item.title}</div>
          <div style="font-size:12px;opacity:.82;margin-top:4px;">${item.categoryLabel}</div>
        </div>
      `;
      sheetActions.innerHTML = `
        <a href="mailto:fatimahismaila12@gmail.com?subject=${encodeURIComponent("Inquiry about " + item.title)}" class="sheet-btn-dark">Ask About This Project &rarr;</a>
      `;
    }

    sheetBackdrop.hidden = false;
    detailSheet.hidden = false;
    document.body.classList.add("sheet-open");

    requestAnimationFrame(() => {
      sheetBackdrop.classList.add("visible");
      detailSheet.classList.add("visible");
      sheetClose.focus();
    });
  }

  function closeSheet() {
    sheetBackdrop.classList.remove("visible");
    detailSheet.classList.remove("visible");
    document.body.classList.remove("sheet-open");

    setTimeout(() => {
      sheetBackdrop.hidden = true;
      detailSheet.hidden = true;
      if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
    }, prefersReducedMotion ? 10 : 320);
  }

  sheetClose.addEventListener("click", closeSheet);
  sheetBackdrop.addEventListener("click", closeSheet);
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !detailSheet.hidden) closeSheet();
  });
})();
