// ==========================================================================
// Shahul Hameed Khan — Editorial Portfolio Interactions
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initHeroParallax();
  initScrollEffects();
  initSkillFilters();
  initProjectTiltAndSpotlight();
  initCopyButtons();
  initContactForm();
});

// 1. Mobile Nav & Smooth Scroll
function initNavbar() {
  const menuBtn = document.getElementById("menu-toggle");
  const navWrap = document.getElementById("nav-pill-wrap");

  menuBtn?.addEventListener("click", () => {
    navWrap?.classList.toggle("open");
  });

  document.querySelectorAll('#nav-links a[href^="#"]').forEach(link => {
    link.addEventListener("click", e => {
      const href = link.getAttribute("href");
      if (href === "#top") {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
        navWrap?.classList.remove("open");
        return;
      }
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
        navWrap?.classList.remove("open");
      }
    });
  });
}

// 2. Subtle Mouse Parallax on Giant Display Name & Portrait
function initHeroParallax() {
  const hero = document.querySelector(".hero");
  const nameEl = document.getElementById("hero-display-name");
  const portraitEl = document.getElementById("hero-portrait-wrap");
  if (!hero || !nameEl || !portraitEl) return;

  hero.addEventListener("mousemove", e => {
    if (window.innerWidth < 900) return;
    const rect = hero.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    nameEl.style.transform = `translate3d(${x * -14}px, ${y * -8}px, 0)`;
    portraitEl.style.transform = `translate3d(${x * 18}px, ${y * 12}px, 0)`;
  });

  hero.addEventListener("mouseleave", () => {
    nameEl.style.transform = "";
    portraitEl.style.transform = "";
  });
}

// 3. Scroll Progress, Active Nav Pill, Reveal & Back-to-Top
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
      backToTop.classList.toggle("visible", scrollTop > 400);
    }

    if (scrollTop < 220) {
      navItems.forEach(a => a.classList.remove("active"));
      document.querySelector('#nav-links a[href="#top"]')?.classList.add("active");
      return;
    }

    const scrollPos = scrollTop + 160;
    sections.forEach(sec => {
      if (sec.offsetTop <= scrollPos && sec.offsetTop + sec.offsetHeight > scrollPos) {
        navItems.forEach(a => a.classList.remove("active"));
        document.querySelector(`#nav-links a[href="#${sec.id}"]`)?.classList.add("active");
      }
    });
  };

  window.addEventListener("scroll", updateOnScroll, { passive: true });
  updateOnScroll();

  backToTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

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

// 4. Skill Category Filter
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

// 5. 3D Tilt & Spotlight on Project Cards
function initProjectTiltAndSpotlight() {
  const cards = document.querySelectorAll(".project-card");
  cards.forEach(card => {
    card.addEventListener("mousemove", e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);

      const rotateX = ((y / rect.height) - 0.5) * -5;
      const rotateY = ((x / rect.width) - 0.5) * 5;
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

// 6. Copy to Clipboard + Toast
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

// 7. Quick Mailto Contact Form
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
