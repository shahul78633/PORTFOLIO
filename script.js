// ==========================================================================
// Shahul Hameed Khan — Portfolio Interactive Script
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initNavbar();
  initTypingEffect();
  initScrollEffects();
  initSkillFilters();
  initProjectTiltAndSpotlight();
  initCopyButtons();
  initContactForm();
  initParticleCanvas();
});

// 1. Theme Toggle (Dark / Light)
function initTheme() {
  const toggleBtn = document.getElementById("theme-toggle");
  const icon = toggleBtn?.querySelector("i");
  const saved = localStorage.getItem("portfolio-theme") || "dark";

  if (saved === "light") {
    document.documentElement.setAttribute("data-theme", "light");
    if (icon) icon.className = "fas fa-moon";
  }

  toggleBtn?.addEventListener("click", () => {
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    const next = isLight ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
    if (icon) {
      icon.className = next === "light" ? "fas fa-moon" : "fas fa-sun";
    }
  });
}

// 2. Mobile Menu & Smooth Scroll
function initNavbar() {
  const menuBtn = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");

  menuBtn?.addEventListener("click", () => {
    navLinks?.classList.toggle("open");
  });

  document.querySelectorAll('#nav-links a[href^="#"]').forEach(link => {
    link.addEventListener("click", e => {
      const target = document.querySelector(link.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
        navLinks?.classList.remove("open");
      }
    });
  });
}

// 3. Typing Effect for Hero Subtitle
function initTypingEffect() {
  const target = document.getElementById("typing-text");
  if (!target) return;

  const roles = [
    "AI & Data Science Student",
    "Web Interface Developer",
    "Python & JavaScript Builder",
    "Curious Problem Solver"
  ];

  let roleIdx = 0;
  let charIdx = 0;
  let deleting = false;

  function tick() {
    const current = roles[roleIdx];
    if (!deleting) {
      target.textContent = current.slice(0, ++charIdx);
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(tick, 1700);
        return;
      }
      setTimeout(tick, 70);
    } else {
      target.textContent = current.slice(0, --charIdx);
      if (charIdx === 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(tick, 350);
        return;
      }
      setTimeout(tick, 38);
    }
  }

  tick();
}

// 4. Scroll Progress, Active Nav Highlight, Reveal & Back-to-Top
function initScrollEffects() {
  const progressBar = document.getElementById("scroll-progress");
  const backToTop = document.getElementById("back-to-top");
  const sections = document.querySelectorAll("main section[id]");
  const navItems = document.querySelectorAll("#nav-links a");

  const updateOnScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && docHeight > 0) {
      progressBar.style.width = `${Math.min(100, (scrollTop / docHeight) * 100)}%`;
    }

    if (backToTop) {
      backToTop.classList.toggle("visible", scrollTop > 360);
    }

    const scrollPos = scrollTop + 140;
    sections.forEach(sec => {
      if (sec.offsetTop <= scrollPos && sec.offsetTop + sec.offsetHeight > scrollPos) {
        navItems.forEach(a => a.classList.remove("active"));
        const active = document.querySelector(`#nav-links a[href="#${sec.id}"]`);
        active?.classList.add("active");
      }
    });
  };

  window.addEventListener("scroll", updateOnScroll, { passive: true });
  updateOnScroll();

  backToTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // IntersectionObserver for reveal animations
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
}

// 5. Skill Category Filter
function initSkillFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  const pills = document.querySelectorAll(".skill-pill");

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;
      pills.forEach(pill => {
        const match = filter === "all" || pill.dataset.category === filter;
        pill.classList.toggle("hidden", !match);
      });
    });
  });
}

// 6. 3D Tilt & Mouse Spotlight on Project Cards
function initProjectTiltAndSpotlight() {
  const cards = document.querySelectorAll(".project-card");
  cards.forEach(card => {
    card.addEventListener("mousemove", e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);

      const rotateX = ((y / rect.height) - 0.5) * -7;
      const rotateY = ((x / rect.width) - 0.5) * 7;
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

// 7. Copy to Clipboard + Toast
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove("show"), 2400);
}

function initCopyButtons() {
  document.querySelectorAll(".copy-btn").forEach(btn => {
    btn.addEventListener("click", async () => {
      const text = btn.dataset.copy;
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        showToast(`Copied: ${text}`);
      } catch {
        showToast("Could not copy automatically.");
      }
    });
  });
}

// 8. Quick Mailto Contact Form
function initContactForm() {
  const form = document.getElementById("contact-form");
  form?.addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("sender-name").value.trim();
    const subject = document.getElementById("sender-subject").value.trim();
    const message = document.getElementById("sender-message").value.trim();

    const mailSubject = encodeURIComponent(subject || `Portfolio Inquiry from ${name}`);
    const mailBody = encodeURIComponent(`Hi Shahul,\n\n${message}\n\nBest,\n${name}`);
    window.location.href = `mailto:shahulhameedkhanm@gmail.com?subject=${mailSubject}&body=${mailBody}`;
    showToast("Opening your email client...");
  });
}

// 9. Subtle Interactive Particle Network Canvas
function initParticleCanvas() {
  const canvas = document.getElementById("bg-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let particles = [];
  let width = 0;
  let height = 0;

  const resize = () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    const count = Math.min(55, Math.floor((width * height) / 24000));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.8 + 0.8
    }));
  };

  window.addEventListener("resize", resize);
  resize();

  function draw() {
    ctx.clearRect(0, 0, width, height);
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    const dotColor = isLight ? "rgba(14, 165, 233, 0.35)" : "rgba(56, 189, 248, 0.4)";
    const lineColor = isLight ? "rgba(79, 70, 229, 0.08)" : "rgba(129, 140, 248, 0.1)";

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = dotColor;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = lineColor;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }

  draw();
}
