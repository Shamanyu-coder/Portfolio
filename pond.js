/* ==========================================================================
   SHAMANYU KASHYAP — POND RIPPLE ENGINE & INTERACTIVITY
   All real URLs preserved verbatim. Zero external dependencies.
   ========================================================================== */

const LINKS = {
  email: "shamanyukashyap@gmail.com",
  github: "https://github.com/Shamanyu-coder",
  linkedin: "https://www.linkedin.com/in/shamanyu-kashyap-8062b5291/",
  leetcode: "https://leetcode.com/u/Shamanyukashyap/",
  codeforces: "https://codeforces.com/profile/Shamanyucoder",
  projects: {
    "yogapathy-code": "https://github.com/Shamanyu-coder",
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
      "End-to-end real-time computer vision platform that detects yoga poses from video, scores posture accuracy, guides corrections, and explains predictions using Explainable AI (SHAP & LIME).",
    bullets: [
      "Real-time body landmark extraction & tracking using MediaPipe and OpenCV.",
      "TensorFlow posture classification for incorrect pose detection & accuracy scoring.",
      "AI-based correction suggestions paired with a clean user dashboard backed by MySQL.",
      "Explainable AI (SHAP & LIME) illuminating which joints influenced each prediction.",
      "Low-latency Python (Flask / FastAPI) APIs consumed by a React.js frontend.",
    ],
    tags: ["Python", "TensorFlow", "OpenCV", "MediaPipe", "SHAP", "LIME", "Flask", "FastAPI", "React.js", "MySQL"],
    linkKey: "yogapathy-code",
    linkLabel: "Source Code ↗",
  },
  panchayat: {
    tag: "CASE STUDY 02 · FULL-STACK · LIVE PROJECT",
    title: "Panchayat",
    sub: "Governance Management Portal",
    overview:
      "Citizen-centric digital governance portal unifying government schemes, complaint management, civic services, and development project tracking in one transparent role-based system.",
    bullets: [
      "Custom authentication & Role-Based Access Control (Admin, Citizen, Government Official).",
      "REST APIs & full CRUD workflows with Express.js, MySQL, and Supabase.",
      "Dedicated admin dashboard for schemes, complaints, and project progress tracking.",
      "Integrated online payment functionality for citizen service requests.",
    ],
    tags: ["React.js", "JavaScript", "Express.js", "MySQL", "Supabase", "REST APIs", "RBAC"],
    linkKey: "panchayat-live",
    linkLabel: "Open Live Project ↗",
  },
  foodbridge: {
    tag: "CASE STUDY 03 · FULL-STACK · LIVE PROJECT",
    title: "FoodBridge",
    sub: "Food Redistribution Platform",
    overview:
      "Full-stack web platform connecting surplus food listings with communities through an intuitive dashboard deployed live across Vercel and Render.",
    bullets: [
      "User dashboard and streamlined surplus food listing flows built with React.js.",
      "CRUD operations & REST API integration with Node.js and MongoDB.",
      "Production deployment split across Vercel (frontend) and Render (backend).",
    ],
    tags: ["React.js", "Node.js", "MongoDB", "REST APIs", "Vercel", "Render"],
    linkKey: "foodbridge-live",
    linkLabel: "Open Live Project ↗",
  },
};

/* ---------- Wire real links ---------- */
document.querySelectorAll("[data-social]").forEach((a) => {
  if (LINKS[a.dataset.social]) a.href = LINKS[a.dataset.social];
});
document.querySelectorAll("[data-proj-link]").forEach((a) => {
  if (LINKS.projects[a.dataset.projLink]) a.href = LINKS.projects[a.dataset.projLink];
});

/* ---------- Interactive Pond Ripple Optical Engine ---------- */
const canvas = document.getElementById("pondCanvas");
const ctx = canvas.getContext("2d");
const ripples = [];
const droplets = [];
let rainEnabled = true;
let cw = window.innerWidth, ch = window.innerHeight;
let lastWake = 0;

function resizePond() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  cw = window.innerWidth;
  ch = window.innerHeight;
  canvas.width = Math.max(1, cw * dpr);
  canvas.height = Math.max(1, ch * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resizePond();
window.addEventListener("resize", resizePond);

function spawnRipple(x, y, maxR = 240, strength = 1, warm = false) {
  ripples.push({
    x, y,
    r: 6,
    maxR,
    speed: 1.55 + strength * 0.9,
    alpha: Math.min(0.85, 0.42 * strength + 0.14),
    width: 1.2 + strength * 1.1,
    rings: strength >= 1.1 ? 3 : strength >= 0.7 ? 2 : 1,
    warm,
  });
  // Cap pool for locked 60fps on low-RAM devices
  if (ripples.length > 42) ripples.splice(0, ripples.length - 42);
}

// Seed soft drifting underwater pollen/lantern reflection motes
for (let i = 0; i < 26; i++) {
  droplets.push({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: 1.2 + Math.random() * 2.4,
    vx: (Math.random() - 0.5) * 0.18,
    vy: -0.06 - Math.random() * 0.18,
    a: 0.14 + Math.random() * 0.28,
    warm: i % 3 === 0,
  });
}

// Initial graceful opening ripple
setTimeout(() => spawnRipple(cw * 0.68, ch * 0.44, 420, 1.35, true), 250);
setTimeout(() => spawnRipple(cw * 0.24, ch * 0.34, 300, 0.9, false), 650);

// Global mouse wake ripples + surface caustic tracking
window.addEventListener("mousemove", (e) => {
  document.documentElement.style.setProperty("--mx", `${e.clientX}px`);
  document.documentElement.style.setProperty("--my", `${e.clientY}px`);
  const now = performance.now();
  if (now - lastWake > 68) {
    lastWake = now;
    spawnRipple(e.clientX, e.clientY, 130, 0.48, false);
  }
}, { passive: true });

// Big tactile splash on every click/tap anywhere
window.addEventListener("pointerdown", (e) => {
  const isWarm = Math.random() > 0.62;
  spawnRipple(e.clientX, e.clientY, 340, 1.3, isWarm);
}, { passive: true });

// Card specular sheen tracking
document.querySelectorAll(".glass").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--gx", `${e.clientX - r.left}px`);
    card.style.setProperty("--gy", `${e.clientY - r.top}px`);
  }, { passive: true });
});

// Rain toggle & Drop Stone button
const rainBtn = document.getElementById("rainToggle");
const stoneBtn = document.getElementById("dropStone");
if (rainBtn) {
  rainBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    rainEnabled = !rainEnabled;
    rainBtn.textContent = rainEnabled ? "RAIN: ON" : "RAIN: OFF";
    rainBtn.classList.toggle("is-off", !rainEnabled);
  });
}
if (stoneBtn) {
  stoneBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    spawnRipple(cw * 0.5, ch * 0.46, Math.min(cw, ch) * 0.72, 1.65, true);
    setTimeout(() => spawnRipple(cw * 0.5, ch * 0.46, Math.min(cw, ch) * 0.52, 1.25, false), 190);
    setTimeout(() => spawnRipple(cw * 0.5, ch * 0.46, Math.min(cw, ch) * 0.34, 0.9, false), 380);
  });
}

// Gentle ambient raindrops
setInterval(() => {
  if (!rainEnabled) return;
  const rx = Math.random() * cw;
  const ry = Math.random() * ch;
  spawnRipple(rx, ry, 140 + Math.random() * 140, 0.65 + Math.random() * 0.35, Math.random() > 0.78);
}, 1450);

function drawPond() {
  ctx.clearRect(0, 0, cw, ch);

  // Subtle floating underwater light glints
  for (const d of droplets) {
    d.x += d.vx;
    d.y += d.vy;
    if (d.y < -10) { d.y = ch + 10; d.x = Math.random() * cw; }
    if (d.x < -10) d.x = cw + 10;
    if (d.x > cw + 10) d.x = -10;
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
    ctx.fillStyle = d.warm
      ? `rgba(247, 184, 87, ${d.a * 0.85})`
      : `rgba(153, 246, 228, ${d.a})`;
    ctx.fill();
  }

  // Concentric optical water ripples
  for (let i = ripples.length - 1; i >= 0; i--) {
    const rp = ripples[i];
    rp.r += rp.speed;
    const progress = rp.r / rp.maxR;
    if (progress >= 1) {
      ripples.splice(i, 1);
      continue;
    }
    const fade = Math.pow(1 - progress, 1.55);

    for (let k = 0; k < rp.rings; k++) {
      const rr = rp.r - k * 20;
      if (rr <= 2) continue;
      const ringAlpha = rp.alpha * fade * (1 - k * 0.28);

      // Soft outer water crest
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rr, 0, Math.PI * 2);
      ctx.strokeStyle = rp.warm
        ? `rgba(247, 184, 87, ${ringAlpha * 0.72})`
        : `rgba(94, 234, 212, ${ringAlpha})`;
      ctx.lineWidth = rp.width * (1 - progress * 0.5);
      ctx.stroke();

      // Delicate bright specular inner rim
      if (rr > 5 && k === 0) {
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rr - 3, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(235, 255, 252, ${ringAlpha * 0.36})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }
    }
  }

  requestAnimationFrame(drawPond);
}
requestAnimationFrame(drawPond);

/* ---------- Toast ---------- */
const toast = document.getElementById("toast");
let tTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(tTimer);
  tTimer = setTimeout(() => toast.classList.remove("show"), 2600);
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

/* ---------- Waterline scroll progress ---------- */
const waterline = document.getElementById("waterline");
window.addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
  waterline.style.transform = `scaleX(${pct})`;
}, { passive: true });

/* ---------- Mobile Drawer ---------- */
const navMenu = document.getElementById("navMenu");
const drawer = document.getElementById("drawer");
navMenu.addEventListener("click", () => drawer.classList.toggle("open"));
drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => drawer.classList.remove("open")));

/* ---------- Reveal & Animated LeetCode Ring ---------- */
const segs = document.querySelectorAll(".ring-seg");
segs.forEach((s) => {
  s.setAttribute("stroke-dasharray", "0 600");
  s.setAttribute("stroke-dashoffset", s.dataset.offset);
});

const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("is-visible");
    if (entry.target.classList.contains("dsa-card")) {
      segs.forEach((s) => s.setAttribute("stroke-dasharray", `${s.dataset.len} 600`));
    }
    io.unobserve(entry.target);
  });
}, { threshold: 0.14 });
document.querySelectorAll(".reveal, .research-card, .dsa-card").forEach((el) => io.observe(el));

/* ---------- Count-up Metrics ---------- */
document.querySelectorAll("[data-count]").forEach((el) => {
  const target = Number(el.dataset.count);
  const suffix = el.dataset.suffix || "";
  const comma = el.dataset.comma === "true";
  const t0 = performance.now();
  function step(now) {
    const p = Math.min(1, (now - t0) / 1100);
    const val = Math.round(target * (1 - Math.pow(1 - p, 3)));
    el.textContent = (comma ? val.toLocaleString("en-US") : val) + suffix;
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
});

/* ---------- Project Filter ---------- */
const filterBtns = document.querySelectorAll(".filter-btn");
const projCards = document.querySelectorAll(".proj-card");
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const f = btn.dataset.filter;
    projCards.forEach((c) => c.classList.toggle("is-hidden", f !== "all" && c.dataset.category !== f));
  });
});

/* ---------- Case Study Modal ---------- */
const modal = document.getElementById("modal");
function openModal(id) {
  const d = CASE_STUDIES[id];
  if (!d) return;
  document.getElementById("mTag").textContent = d.tag;
  document.getElementById("mTitle").textContent = d.title;
  document.getElementById("mSub").textContent = d.sub;
  document.getElementById("mOverview").textContent = d.overview;
  document.getElementById("mBullets").innerHTML = d.bullets.map((b) => `<li>${b}</li>`).join("");
  document.getElementById("mTags").innerHTML = d.tags.map((t) => `<span>${t}</span>`).join("");
  const ml = document.getElementById("mLink");
  ml.href = LINKS.projects[d.linkKey];
  ml.textContent = d.linkLabel;
  modal.classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeModal() {
  modal.classList.remove("open");
  document.body.style.overflow = "";
}
document.querySelectorAll(".open-modal").forEach((b) => b.addEventListener("click", () => openModal(b.dataset.project)));
document.getElementById("mClose").addEventListener("click", closeModal);
modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
window.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

/* ---------- Contact Form (prefilled mailto) ---------- */
document.getElementById("cForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const fd = new FormData(e.target);
  const sub = encodeURIComponent(`Portfolio Inquiry from ${fd.get("name")}`);
  const body = encodeURIComponent(`Name: ${fd.get("name")}\nEmail: ${fd.get("email")}\n\n${fd.get("message")}`);
  window.location.href = `mailto:${LINKS.email}?subject=${sub}&body=${body}`;
  showToast("OPENING EMAIL CLIENT…");
});
