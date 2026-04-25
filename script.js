/* ============================================================
   CRAFTMASTER - MINECRAFT YOUTUBER WEBSITE
   script.js - Main JavaScript
   ============================================================ */

/* ─── VIDEO DATA ──────────────────────────────────────────────
   بيانات الفيديوهات الوهمية مع روابط YouTube حقيقية
─────────────────────────────────────────────────────────────── */
const VIDEO_DATA = [
  {
    id: 1,
    title: "أضخم مشروع بناء قلعة ماين كرافت 2024 🏰",
    category: "build",
    views: "2.4M",
    date: "منذ 3 أيام",
    duration: "24:15",
    youtubeId: "dQw4w9WgXcQ",
    thumb: "https://picsum.photos/seed/mc1/480/270",
  },
  {
    id: 2,
    title: "تحدي السرفايفل 100 يوم بدون موت ☠️",
    category: "survival",
    views: "1.8M",
    date: "منذ أسبوع",
    duration: "1:05:32",
    youtubeId: "dQw4w9WgXcQ",
    thumb: "https://picsum.photos/seed/mc2/480/270",
  },
  {
    id: 3,
    title: "كيف تصنع أقوى سلاح في الريدستون ⚡",
    category: "tutorial",
    views: "950K",
    date: "منذ 10 أيام",
    duration: "18:47",
    youtubeId: "dQw4w9WgXcQ",
    thumb: "https://picsum.photos/seed/mc3/480/270",
  },
  {
    id: 4,
    title: "تحدي البناء في 10 دقائق فقط 🔥",
    category: "challenge",
    views: "3.1M",
    date: "منذ أسبوعين",
    duration: "12:30",
    youtubeId: "dQw4w9WgXcQ",
    thumb: "https://picsum.photos/seed/mc4/480/270",
  },
  {
    id: 5,
    title: "بناء مدينة كاملة من الصفر 🌆",
    category: "build",
    views: "1.2M",
    date: "منذ شهر",
    duration: "45:20",
    youtubeId: "dQw4w9WgXcQ",
    thumb: "https://picsum.photos/seed/mc5/480/270",
  },
  {
    id: 6,
    title: "دروس ماين كرافت للمبتدئين - الجزء الأول 🎓",
    category: "tutorial",
    views: "4.5M",
    date: "منذ شهرين",
    duration: "32:10",
    youtubeId: "dQw4w9WgXcQ",
    thumb: "https://picsum.photos/seed/mc6/480/270",
  },
  {
    id: 7,
    title: "نجاة من أصعب موجة زومبي في التاريخ 🧟",
    category: "survival",
    views: "780K",
    date: "منذ شهر",
    duration: "28:45",
    youtubeId: "dQw4w9WgXcQ",
    thumb: "https://picsum.photos/seed/mc7/480/270",
  },
  {
    id: 8,
    title: "تحدي البناء ضد صديقي - من يفوز؟ 😂",
    category: "challenge",
    views: "2.7M",
    date: "منذ 3 أسابيع",
    duration: "22:15",
    youtubeId: "dQw4w9WgXcQ",
    thumb: "https://picsum.photos/seed/mc8/480/270",
  },
];

/* ─── BADGE MAP ────────────────────────────────────────────── */
const BADGE_MAP = {
  build:     { label: "🏗️ بناء",     cls: "badge-build"     },
  survival:  { label: "⚔️ سرفايفل", cls: "badge-survival"  },
  challenge: { label: "🔥 تحدي",     cls: "badge-challenge" },
  tutorial:  { label: "🎓 درس",      cls: "badge-tutorial"  },
};

/* ─── STATE ─────────────────────────────────────────────────── */
let isSubscribed   = false;
let currentFilter  = "all";
let currentSort    = "newest";
let countersStarted = false;
let subCounterInterval = null;

/* ================================================================
   PAGE NAVIGATION
================================================================ */

/**
 * Show a section by id, hide others, scroll to top
 */
function showSection(sectionId) {
  document.querySelectorAll(".page-section").forEach(s => s.classList.remove("active"));
  const target = document.getElementById(sectionId);
  if (target) {
    target.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Trigger section-specific inits
  if (sectionId === "videos") renderAllVideos();
  if (sectionId === "about") {
    setTimeout(() => {
      animateSkillBars();
      startSubCounter();
      fillSubBar();
    }, 300);
  }

  // Trigger scroll reveals for the new section
  setTimeout(checkReveal, 100);
}

/**
 * Set active nav link by element reference
 */
function setActive(el) {
  document.querySelectorAll(".nav-link").forEach(l => l.classList.remove("active"));
  if (el && el.classList.contains("nav-link")) el.classList.add("active");
}

/**
 * Set active nav by section name (used with button clicks)
 */
function setActiveByName(name) {
  const sectionNames = ["home", "videos", "about", "contact"];
  const links = document.querySelectorAll(".nav-link");
  links.forEach((l, i) => {
    l.classList.toggle("active", sectionNames[i] === name);
  });
}

/* ================================================================
   MOBILE MENU
================================================================ */
function toggleMenu() {
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobile-menu");
  hamburger.classList.toggle("open");
  mobileMenu.classList.toggle("open");
}

function closeMenu() {
  document.getElementById("hamburger").classList.remove("open");
  document.getElementById("mobile-menu").classList.remove("open");
}

/* ================================================================
   SUBSCRIBE LOGIC
================================================================ */
function handleSubscribe(e) {
  e.preventDefault();

  if (isSubscribed) {
    // Unsubscribe
    isSubscribed = false;
    document.querySelectorAll(".btn-subscribe").forEach(b => {
      b.classList.remove("subscribed");
      b.innerHTML = "<span>🔔</span> اشترك";
    });
    return;
  }

  // Subscribe
  isSubscribed = true;
  document.querySelectorAll(".btn-subscribe").forEach(b => {
    b.classList.add("subscribed");
    b.innerHTML = "<span>✅</span> مشترك";
  });

  showToast();
}

/* ================================================================
   TOAST NOTIFICATION
================================================================ */
function showToast() {
  const toast = document.getElementById("toast");
  toast.classList.add("show");
  setTimeout(hideToast, 4000);
}

function hideToast() {
  document.getElementById("toast").classList.remove("show");
}

/* ================================================================
   NAVBAR SCROLL EFFECT
================================================================ */
window.addEventListener("scroll", () => {
  const navbar = document.getElementById("navbar");
  navbar.classList.toggle("scrolled", window.scrollY > 20);
  checkReveal();
  if (!countersStarted && window.scrollY > 100) {
    animateCounters();
    countersStarted = true;
  }
});

/* ================================================================
   VIDEO CARD BUILDER
================================================================ */

/**
 * Creates a video card DOM element
 */
function buildVideoCard(video) {
  const badge = BADGE_MAP[video.category] || { label: "🎮", cls: "" };

  const card = document.createElement("div");
  card.className = "video-card reveal";
  card.dataset.category = video.category;
  card.dataset.views     = video.views.replace(/[^0-9.]/g, "");
  card.dataset.date      = video.id; // use id as proxy for date order

  card.innerHTML = `
    <!-- Thumbnail -->
    <div class="card-thumb" onclick="toggleEmbed(${video.id})">
      <img
        class="card-img"
        src="${video.thumb}"
        alt="${video.title}"
        loading="lazy"
        onerror="this.src='https://picsum.photos/seed/fallback${video.id}/480/270'"
      />
      <div class="card-play">▶</div>
      <span class="card-duration">${video.duration}</span>
      <span class="card-badge ${badge.cls}">${badge.label}</span>
    </div>

    <!-- Embed (hidden until click) -->
    <div class="card-embed" id="embed-${video.id}">
      <iframe
        src="https://www.youtube.com/embed/${video.youtubeId}?autoplay=1"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen
      ></iframe>
    </div>

    <!-- Info -->
    <div class="card-body">
      <p class="card-title">${video.title}</p>
      <div class="card-meta">
        <span>👁️ ${video.views}</span>
        <span>🕒 ${video.date}</span>
      </div>
    </div>
  `;

  return card;
}

/**
 * Toggle YouTube embed on thumbnail click
 */
function toggleEmbed(videoId) {
  const embedEl = document.getElementById(`embed-${videoId}`);
  if (!embedEl) return;

  const isOpen = embedEl.classList.contains("open");

  // Close all other embeds first
  document.querySelectorAll(".card-embed.open").forEach(el => {
    el.classList.remove("open");
    // Stop iframe playback by resetting src
    const iframe = el.querySelector("iframe");
    if (iframe) iframe.src = iframe.src;
  });

  if (!isOpen) {
    embedEl.classList.add("open");
    // Scroll card into view smoothly
    embedEl.closest(".video-card").scrollIntoView({ behavior: "smooth", block: "center" });
  }
}

/* ================================================================
   RENDER LATEST VIDEOS (Home Section)
================================================================ */
function renderLatestVideos() {
  const grid = document.getElementById("latest-videos-grid");
  if (!grid) return;
  grid.innerHTML = "";

  VIDEO_DATA.slice(0, 4).forEach(v => {
    grid.appendChild(buildVideoCard(v));
  });

  checkReveal();
}

/* ================================================================
   RENDER ALL VIDEOS (Videos Section)
================================================================ */
function renderAllVideos() {
  const grid = document.getElementById("all-videos-grid");
  if (!grid) return;
  grid.innerHTML = "";

  let data = [...VIDEO_DATA];

  // Filter
  if (currentFilter !== "all") {
    data = data.filter(v => v.category === currentFilter);
  }

  // Sort
  if (currentSort === "popular") {
    data.sort((a, b) => parseFloat(b.data) - parseFloat(a.data));
  } else if (currentSort === "oldest") {
    data.sort((a, b) => b.id - a.id);
  } else {
    data.sort((a, b) => a.id - b.id);
  }

  data.forEach(v => grid.appendChild(buildVideoCard(v)));
  checkReveal();
}

/* ================================================================
   FILTER + SORT
================================================================ */
function filterVideos(category, btn) {
  currentFilter = category;

  // Update active button style
  document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");

  renderAllVideos();
}

function sortVideos(value) {
  currentSort = value;
  renderAllVideos();
}

/* ================================================================
   ANIMATED STAT COUNTERS (Hero Section)
================================================================ */
function animateCounters() {
  document.querySelectorAll(".stat-num[data-target]").forEach(el => {
    const target = parseInt(el.dataset.target, 10);
    const duration = 2000; // ms
    const start = performance.now();

    function step(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Easing: ease-out quad
      const eased = 1 - (1 - progress) * (1 - progress);
      const current = Math.floor(eased * target);

      // Format large numbers
      el.textContent = formatNumber(current);

      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = formatNumber(target);
    }

    requestAnimationFrame(step);
  });
}

/**
 * Format large numbers: 2400000 → 2.4M, 850 → 850
 */
function formatNumber(n) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1).replace(/\.0$/, "") + "M";
  if (n >= 1_000)     return (n / 1_000).toFixed(1).replace(/\.0$/, "") + "K";
  return n.toString();
}

/* ================================================================
   SUBSCRIBER COUNTER (About Page)
   يزيد عدد مشتركين بشكل تصاعدي مع تأثير عداد حي
================================================================ */
let subCount = 2_400_000;

function startSubCounter() {
  const el = document.getElementById("sub-counter");
  if (!el || subCounterInterval) return;

  // Animate up occasionally (fake live counter feel)
  subCounterInterval = setInterval(() => {
    const jump = Math.floor(Math.random() * 3) + 1;
    subCount += jump;
    el.textContent = subCount.toLocaleString("ar-SA");

    // Flash green briefly
    el.style.color = "#86efac";
    setTimeout(() => { el.style.color = ""; }, 300);
  }, 2500);
}

function fillSubBar() {
  const fill = document.getElementById("sub-bar-fill");
  if (!fill) return;
  // Current / target: 2.4M / 2.5M = 96%
  setTimeout(() => { fill.style.width = "96%"; }, 400);
}

/* ================================================================
   SKILL BAR ANIMATIONS (About Page)
================================================================ */
function animateSkillBars() {
  document.querySelectorAll(".skill-fill[data-w]").forEach(el => {
    const width = el.dataset.w + "%";
    setTimeout(() => { el.style.width = width; }, 300);
  });
}

/* ================================================================
   SCROLL REVEAL (Intersection Observer)
================================================================ */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);

function checkReveal() {
  // Observe all .reveal elements in currently active section
  document.querySelectorAll(".page-section.active .reveal:not(.visible)").forEach(el => {
    revealObserver.observe(el);
  });
}

/* ================================================================
   PARTICLE CANVAS - Falling green sparkles
================================================================ */
function initParticleCanvas() {
  const canvas = document.getElementById("particle-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  // Particle pool
  const particles = Array.from({ length: 40 }, () => createParticle());

  function createParticle(restart = false) {
    return {
      x:       Math.random() * window.innerWidth,
      y:       restart ? -10 : Math.random() * window.innerHeight,
      size:    Math.random() * 3 + 1,
      speed:   Math.random() * 0.6 + 0.3,
      opacity: Math.random() * 0.5 + 0.1,
      color:   Math.random() > 0.5 ? "#4ade80" : "#22c55e",
    };
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {
      ctx.save();
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle   = p.color;
      // Draw tiny pixelated block
      ctx.fillRect(p.x, p.y, p.size * 2, p.size * 2);
      ctx.restore();

      p.y += p.speed;

      if (p.y > canvas.height + 10) {
        Object.assign(p, createParticle(true));
        p.x = Math.random() * canvas.width;
      }
    });

    requestAnimationFrame(draw);
  }

  draw();
}

/* ================================================================
   FALLING BLOCKS ANIMATION (Hero Background)
================================================================ */
function initFallingBlocks() {
  const container = document.getElementById("blocks-rain");
  if (!container) return;

  const EMOJIS = ["⛏", "🪨", "🌿", "💎", "🔥", "⚔️", "🏹", "🧱"];
  const COUNT  = 15;

  for (let i = 0; i < COUNT; i++) {
    const block = document.createElement("div");
    block.className = "block";
    block.textContent = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];

    block.style.cssText = `
      right: ${Math.random() * 100}%;
      --dur:   ${Math.random() * 8 + 6}s;
      --delay: ${Math.random() * 10}s;
      font-size: ${Math.random() * 10 + 12}px;
    `;

    container.appendChild(block);
  }
}

/* ================================================================
   CONTACT FORM
================================================================ */

// Character counter for message textarea
const messageEl = document.getElementById("message");
const charCount  = document.getElementById("char-count");
if (messageEl && charCount) {
  messageEl.addEventListener("input", () => {
    const len = messageEl.value.length;
    charCount.textContent = `${len} / 500`;
    charCount.style.color = len > 450 ? "#f87171" : "";
    if (len > 500) messageEl.value = messageEl.value.slice(0, 500);
  });
}

/**
 * Validate and submit the contact form
 */
function submitForm(e) {
  e.preventDefault();

  const name    = document.getElementById("name")?.value.trim();
  const email   = document.getElementById("email")?.value.trim();
  const message = document.getElementById("message")?.value.trim();

  // Simple validation
  if (!name || !email || !message) {
    shakeForm();
    return;
  }
  if (!isValidEmail(email)) {
    highlightField("email");
    return;
  }

  // Simulate form submission
  const btn = document.querySelector(".submit-btn");
  if (btn) {
    btn.innerHTML = "<span>⏳</span> جاري الإرسال...";
    btn.disabled  = true;
  }

  setTimeout(() => {
    document.getElementById("contact-form").style.display = "none";
    const successEl = document.getElementById("form-success");
    if (successEl) successEl.classList.add("show");
  }, 1500);
}

function resetForm() {
  document.getElementById("contact-form").style.display = "";
  document.getElementById("form-success").classList.remove("show");

  // Reset fields
  ["name", "email", "subject", "message"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = "";
  });
  if (charCount) charCount.textContent = "0 / 500";

  const btn = document.querySelector(".submit-btn");
  if (btn) {
    btn.innerHTML = '<span class="btn-icon">⛏</span><span class="btn-text">إرسال الرسالة</span>';
    btn.disabled  = false;
  }
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function shakeForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;
  form.style.animation = "none";
  form.offsetHeight; // reflow
  form.style.animation = "shakeX 0.4s ease";
  setTimeout(() => { form.style.animation = ""; }, 400);
}

function highlightField(id) {
  const wrapper = document.getElementById(id)?.closest(".input-wrapper");
  if (!wrapper) return;
  wrapper.style.borderColor = "var(--accent-red)";
  wrapper.style.boxShadow   = "0 0 0 3px rgba(239,68,68,0.15)";
  setTimeout(() => {
    wrapper.style.borderColor = "";
    wrapper.style.boxShadow   = "";
  }, 2000);
}

// Add shake keyframes dynamically
const shakeStyle = document.createElement("style");
shakeStyle.textContent = `
  @keyframes shakeX {
    0%,100% { transform: translateX(0); }
    20%      { transform: translateX(-8px); }
    40%      { transform: translateX(8px); }
    60%      { transform: translateX(-5px); }
    80%      { transform: translateX(5px); }
  }
`;
document.head.appendChild(shakeStyle);

/* ================================================================
   SMOOTH HOVER TILT on Video Cards
================================================================ */
document.addEventListener("mousemove", e => {
  const card = e.target.closest(".video-card");
  if (!card) return;

  const rect  = card.getBoundingClientRect();
  const cx    = rect.left + rect.width  / 2;
  const cy    = rect.top  + rect.height / 2;
  const dx    = (e.clientX - cx) / (rect.width  / 2);
  const dy    = (e.clientY - cy) / (rect.height / 2);

  card.style.transform = `
    translateY(-6px)
    perspective(600px)
    rotateY(${dx * 3}deg)
    rotateX(${-dy * 2}deg)
  `;
});

document.addEventListener("mouseleave", e => {
  const card = e.target.closest(".video-card");
  if (card) card.style.transform = "";
}, true);

/* ================================================================
   INIT - Run on DOMContentLoaded
================================================================ */
document.addEventListener("DOMContentLoaded", () => {
  // Build home latest videos
  renderLatestVideos();

  // Start particle canvas
  initParticleCanvas();

  // Start falling blocks in hero
  initFallingBlocks();

  // Trigger counter on home if already visible
  setTimeout(() => {
    if (!countersStarted) {
      animateCounters();
      countersStarted = true;
    }
  }, 500);

  // Initial reveal check
  setTimeout(checkReveal, 200);

  // Close mobile menu on outside click
  document.addEventListener("click", e => {
    const nav  = document.querySelector(".navbar");
    const menu = document.getElementById("mobile-menu");
    if (menu?.classList.contains("open") && !nav.contains(e.target)) {
      closeMenu();
    }
  });
});