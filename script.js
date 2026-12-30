/* ==========================================================================
   SHAMANYU KASHYAP — PORTFOLIO INTERACTIVITY
   Edit the LINKS object below to plug in your exact profile & live project URLs.
   ========================================================================== */

const LINKS = {
  email: "shamanyukashyap@gmail.com",
  github: "https://github.com/Shamanyu-coder",
  linkedin: "https://www.linkedin.com/in/shamanyu-kashyap-8062b5291/",
  leetcode: "https://leetcode.com/u/Shamanyukashyap/",
  codeforces: "https://codeforces.com/profile/Shamanyucoder",
  projects: {
    "yogapathy-code": "https://github.com/Shamanyu-coder", // Update with direct Yogapathy repo URL if separate
    "panchayat-live": "https://panchayat-pied.vercel.app/",
    "foodbridge-live": "https://foodbridge-v45kgk-preview.freebuff.site/",
  },
};

const CASE_STUDIES = {
  yogapathy: {
    tag: "CASE STUDY 01 · AI / COMPUTER VISION",
    title: "Yogapathy",
    sub: "AI-Powered Yoga Pose Detection System",
    overview:
      "Built an end-to-end real-time computer vision platform that detects yoga poses from video input, scores alignment accuracy, guides users with corrective feedback, and exposes transparent model reasoning using Explainable AI (SHAP & LIME).",
    bullets: [
      "Real-time body landmark extraction and skeletal tracking powered by MediaPipe and OpenCV.",
      "Deep learning posture classification with TensorFlow for incorrect pose detection and accuracy scoring.",
      "Integrated actionable AI correction suggestions and a clean user progress dashboard backed by MySQL.",
      "Applied SHAP and LIME explainability techniques so users understand which joint positions drive predictions.",
      "Exposed low-latency inference endpoints through Python (Flask / FastAPI) consumed by a React.js frontend.",
    ],
    tags: ["Python", "TensorFlow", "OpenCV", "MediaPipe", "SHAP", "LIME", "Flask", "FastAPI", "React.js", "MySQL"],
    links: [{ label: "Source Code ↗", key: "yogapathy-code", primary: true }],
  },
  panchayat: {
    tag: "CASE STUDY 02 · FULL-STACK · LIVE PROJECT",
    title: "Panchayat",
    sub: "Governance Management Portal",
    overview:
      "Designed and shipped a citizen-centric digital governance platform that brings government schemes, civic services, complaint resolution, and local development project tracking into one transparent role-based system.",
    bullets: [
      "Custom authentication and strict Role-Based Access Control (RBAC) across Admin, Citizen, and Government Official dashboards.",
      "End-to-end CRUD workflows via Express.js REST APIs backed by MySQL and Supabase.",
      "Built dedicated admin management controls for reviewing complaints, tracking schemes, and monitoring project progress.",
      "Integrated online payment functionality for streamlined citizen service transactions.",
    ],
    tags: ["React.js", "JavaScript", "Express.js", "MySQL", "Supabase", "REST APIs", "RBAC", "Payments"],
    links: [{ label: "Open Live Project ↗", key: "panchayat-live", primary: true }],
  },
  foodbridge: {
    tag: "CASE STUDY 03 · FULL-STACK · LIVE PROJECT",
    title: "FoodBridge",
    sub: "Food Redistribution Platform",
    overview:
      "Created a full-stack web application to reduce food waste by simplifying surplus food listing, discovery, and redistribution through an intuitive dashboard deployed live in production.",
    bullets: [
      "User dashboard and streamlined food listing workflows built in React.js.",
      "Full CRUD operations and REST API integration powered by Node.js with MongoDB persistence.",
      "Production deployment separating frontend hosting on Vercel and backend API services on Render.",
    ],
    tags: ["React.js", "Node.js", "MongoDB", "REST APIs", "Vercel", "Render"],
    links: [{ label: "Open Live Project ↗", key: "foodbridge-live", primary: true }],
  },
};

/* ---------- Wire up configurable links ---------- */
document.querySelectorAll("[data-social]").forEach((a) => {
  const key = a.dataset.social;
  if (LINKS[key]) a.href = LINKS[key];
});
document.querySelectorAll("[data-proj-link]").forEach((a) => {
  const key = a.dataset.projLink;
  if (LINKS.projects[key]) a.href = LINKS.projects[key];
});

/* ---------- Toast helper ---------- */
const toast = document.getElementById("toast");
let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

/* ---------- Copy email ---------- */
document.querySelectorAll("[data-email]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const email = btn.dataset.email || LINKS.email;
    try {
      await navigator.clipboard.writeText(email);
      showToast(`COPIED · ${email}`);
    } catch {
      showToast(`EMAIL · ${email}`);
    }
  });
});

/* ---------- Live IST Clock ---------- */
const liveClock = document.getElementById("liveClock");
function updateClock() {
  try {
    const fmt = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).format(new Date());
    liveClock.textContent = `KHARAR, IN — ${fmt.toUpperCase()}`;
  } catch {
    liveClock.textContent = "KHARAR, PUNJAB, IN";
  }
}
updateClock();
setInterval(updateClock, 30000);

/* ---------- Scroll Progress ---------- */
const scrollProgress = document.getElementById("scrollProgress");
window.addEventListener(
  "scroll",
  () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    scrollProgress.style.transform = `scaleX(${pct})`;
  },
  { passive: true }
);

/* ---------- Custom Cursor & Spotlight ---------- */
const spotlight = document.getElementById("spotlight");
const ring = document.getElementById("cursorRing");
const dot = document.getElementById("cursorDot");
let tx = window.innerWidth / 2, ty = window.innerHeight / 3;
let rx = tx, ry = ty;

window.addEventListener("mousemove", (e) => {
  tx = e.clientX;
  ty = e.clientY;
  spotlight.style.setProperty("--mx", `${tx}px`);
  spotlight.style.setProperty("--my", `${ty}px`);
  if (dot) {
    dot.style.left = `${tx}px`;
    dot.style.top = `${ty}px`;
  }
});
function animateCursor() {
  rx += (tx - rx) * 0.16;
  ry += (ty - ry) * 0.16;
  if (ring) {
    ring.style.left = `${rx}px`;
    ring.style.top = `${ry}px`;
  }
  requestAnimationFrame(animateCursor);
}
if (window.matchMedia("(pointer: fine)").matches) {
  requestAnimationFrame(animateCursor);
  document.addEventListener("mouseover", (e) => {
    const interactive = e.target.closest("a, button, .project-card, .skill-items span");
    ring.classList.toggle("is-hover", Boolean(interactive));
  });
}

/* ---------- Mobile menu ---------- */
const menuToggle = document.getElementById("menuToggle");
const drawer = document.getElementById("mobileDrawer");
menuToggle.addEventListener("click", () => {
  const open = drawer.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  drawer.setAttribute("aria-hidden", String(!open));
});
drawer.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    drawer.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    drawer.setAttribute("aria-hidden", "true");
  })
);

/* ---------- Reveal + Rings + Counters ---------- */
const ringSegs = document.querySelectorAll(".ring-seg");
ringSegs.forEach((s) => {
  s.setAttribute("stroke-dasharray", `0 600`);
  s.setAttribute("stroke-dashoffset", s.dataset.offset);
});

const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      if (entry.target.classList.contains("dsa-card")) {
        ringSegs.forEach((s) => s.setAttribute("stroke-dasharray", `${s.dataset.len} 600`));
      }
      io.unobserve(entry.target);
    });
  },
  { threshold: 0.14 }
);
document.querySelectorAll(".reveal, .research-card, .dsa-card").forEach((el) => io.observe(el));

/* ---------- Count-up hero metrics ---------- */
document.querySelectorAll("[data-count]").forEach((el) => {
  const target = Number(el.dataset.count);
  const suffix = el.dataset.suffix || "";
  const useComma = el.dataset.comma === "true";
  const dur = 1100;
  const start = performance.now();
  function tick(now) {
    const p = Math.min(1, (now - start) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    const val = Math.round(target * eased);
    el.textContent = (useComma ? val.toLocaleString("en-US") : val) + suffix;
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
});

/* ---------- Project Filtering ---------- */
const filterBtns = document.querySelectorAll(".filter-btn");
const projCards = document.querySelectorAll(".project-card");
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const cat = btn.dataset.filter;
    projCards.forEach((card) => {
      const show = cat === "all" || card.dataset.category === cat;
      card.classList.toggle("is-hidden", !show);
    });
  });
});

/* ---------- Case Study Modal ---------- */
const modal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");
function openCaseStudy(id) {
  const d = CASE_STUDIES[id];
  if (!d) return;
  document.getElementById("modalTag").textContent = d.tag;
  document.getElementById("modalTitle").textContent = d.title;
  document.getElementById("modalSub").textContent = d.sub;
  document.getElementById("modalOverview").textContent = d.overview;
  document.getElementById("modalBullets").innerHTML = d.bullets.map((b) => `<li>${b}</li>`).join("");
  document.getElementById("modalTags").innerHTML = d.tags.map((t) => `<span>${t}</span>`).join("");
  document.getElementById("modalActions").innerHTML = d.links
    .map(
      (l) =>
        `<a class="btn ${l.primary ? "btn-primary" : "btn-ghost"} mono" href="${LINKS.projects[l.key] || "#"}" target="_blank" rel="noopener">${l.label}</a>`
    )
    .join("");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
document.querySelectorAll(".open-modal").forEach((b) =>
  b.addEventListener("click", () => openCaseStudy(b.dataset.project))
);
modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
});

/* ---------- Contact Form (prefilled mailto) ---------- */
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const fd = new FormData(e.target);
  const subject = encodeURIComponent(`Portfolio Inquiry from ${fd.get("name")}`);
  const body = encodeURIComponent(`Name: ${fd.get("name")}\nEmail: ${fd.get("email")}\n\n${fd.get("message")}`);
  window.location.href = `mailto:${LINKS.email}?subject=${subject}&body=${body}`;
  showToast("OPENING EMAIL CLIENT…");
});

/* ---------- Interactive 3D Neural / Skill Sphere Canvas ---------- */
(function initNeuralSphere() {
  const canvas = document.getElementById("neuralCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  const LABELS = [
    "PYTHON", "REACT.JS", "TENSORFLOW", "OPENCV", "MEDIAPIPE",
    "FASTAPI", "NODE.JS", "C++", "SQL", "SHAP / LIME",
    "DOCKER", "AWS", "MONGODB", "POSTGRES", "DJANGO",
    "DSA · 334+", "SPRING BOOT", "SUPABASE", "GIT", "LINUX",
    "SCIKIT-LEARN", "EXPRESS.JS", "REST API", "JAVA",
  ];

  // Deterministic Fibonacci sphere distribution
  const nodes = LABELS.map((label, i) => {
    const k = i + 0.5;
    const phi = Math.acos(1 - (2 * k) / LABELS.length);
    const theta = Math.PI * (1 + Math.sqrt(5)) * k;
    return {
      label,
      x: Math.sin(phi) * Math.cos(theta),
      y: Math.cos(phi),
      z: Math.sin(phi) * Math.sin(theta),
      accent: i % 5 === 0,
    };
  });

  // Precompute neighbor edges
  const edges = [];
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const dx = nodes[i].x - nodes[j].x;
      const dy = nodes[i].y - nodes[j].y;
      const dz = nodes[i].z - nodes[j].z;
      if (dx * dx + dy * dy + dz * dz < 0.88) edges.push([i, j]);
    }
  }

  let rotY = 0.4, rotX = -0.18;
  let velY = 0.0032, velX = 0;
  let dragging = false, lastX = 0, lastY = 0;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    canvas.width = Math.max(1, rect.width * dpr);
    canvas.height = Math.max(1, rect.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener("resize", resize);

  canvas.addEventListener("pointerdown", (e) => {
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    velY = dx * 0.0055;
    velX = dy * 0.0055;
    rotY += velY;
    rotX += velX;
    lastX = e.clientX;
    lastY = e.clientY;
  });
  const endDrag = () => { dragging = false; };
  canvas.addEventListener("pointerup", endDrag);
  canvas.addEventListener("pointercancel", endDrag);

  function frame() {
    const w = canvas.getBoundingClientRect().width;
    const h = canvas.getBoundingClientRect().height;
    const cx = w / 2, cy = h / 2 - 4;
    const radius = Math.min(w, h) * 0.34;

    if (!dragging) {
      rotY += velY;
      rotX += velX;
      velY += (0.0028 - velY) * 0.04;
      velX *= 0.94;
    }

    ctx.clearRect(0, 0, w, h);

    // Subtle concentric orbital guide
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 1.12, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(247, 178, 75, 0.08)";
    ctx.lineWidth = 1;
    ctx.stroke();

    const sinY = Math.sin(rotY), cosY = Math.cos(rotY);
    const sinX = Math.sin(rotX), cosX = Math.cos(rotX);

    const proj = nodes.map((n) => {
      const x1 = n.x * cosY - n.z * sinY;
      const z1 = n.z * cosY + n.x * sinY;
      const y2 = n.y * cosX - z1 * sinX;
      const z2 = z1 * cosX + n.y * sinX;
      const scale = 2.6 / (2.6 - z2);
      return {
        label: n.label,
        accent: n.accent,
        sx: cx + x1 * radius * scale,
        sy: cy + y2 * radius * scale,
        z: z2,
        alpha: Math.max(0.18, Math.min(1, (z2 + 1.15) / 2.0)),
      };
    });

    // Draw edges
    for (const [i, j] of edges) {
      const a = proj[i], b = proj[j];
      const op = Math.min(a.alpha, b.alpha) * 0.24;
      ctx.beginPath();
      ctx.moveTo(a.sx, a.sy);
      ctx.lineTo(b.sx, b.sy);
      ctx.strokeStyle = a.accent || b.accent
        ? `rgba(255, 106, 38, ${op * 1.4})`
        : `rgba(243, 240, 232, ${op})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Draw nodes sorted back to front
    const sorted = [...proj].sort((a, b) => a.z - b.z);
    for (const p of sorted) {
      const r = p.accent ? 4.2 : 2.8;
      ctx.beginPath();
      ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2);
      ctx.fillStyle = p.accent
        ? `rgba(255, 106, 38, ${p.alpha})`
        : `rgba(247, 178, 75, ${p.alpha * 0.9})`;
      ctx.fill();

      ctx.font = `${p.accent ? "600" : "500"} ${p.z > 0.2 ? 11 : 9.5}px "JetBrains Mono", monospace`;
      ctx.fillStyle = p.accent
        ? `rgba(255, 224, 180, ${p.alpha})`
        : `rgba(243, 240, 232, ${p.alpha * 0.85})`;
      ctx.textAlign = "center";
      ctx.fillText(p.label, p.sx, p.sy - 9);
    }

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
