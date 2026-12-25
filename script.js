// ==========================================================================
// Shahul Hameed Khan — Interactive Editorial Portfolio
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initHeroParallax();
  initCursorGlow();
  initScrollEffects();
  initEduCards();
  initSkillFilters();
  initCredTabsAndTilt();
  initOrbitProjects();
  initCardSpotlight();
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

// 2. Subtle Mouse Parallax on Giant Display Name & Full-Bleed Portrait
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
    portraitEl.style.transform = `scale(1.03) translate3d(${x * 10}px, ${y * 6}px, 0)`;
  });

  hero.addEventListener("mouseleave", () => {
    nameEl.style.transform = "";
    portraitEl.style.transform = "";
  });
}

// 3. Ambient Cursor Glow Follower
function initCursorGlow() {
  if (window.matchMedia("(pointer: coarse)").matches) return;
  const glow = document.createElement("div");
  glow.className = "cursor-glow";
  document.body.appendChild(glow);

  let targetX = -500;
  let targetY = -500;
  let curX = -500;
  let curY = -500;

  window.addEventListener("mousemove", e => {
    targetX = e.clientX;
    targetY = e.clientY;
  }, { passive: true });

  function loop() {
    curX += (targetX - curX) * 0.14;
    curY += (targetY - curY) * 0.14;
    glow.style.left = `${curX}px`;
    glow.style.top = `${curY}px`;
    requestAnimationFrame(loop);
  }
  loop();
}

// 4. Scroll Progress, Active Nav Pill, Reveal & Back-to-Top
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

// 5. Interactive Magnetic Skills + Live Inspector
function initSkillFilters() {
  const buttons = document.querySelectorAll(".skills-filter .filter-btn");
  const pills = document.querySelectorAll(".skill-pill");
  const badge = document.getElementById("inspector-badge");
  const text = document.getElementById("inspector-text");

  const selectSkill = pill => {
    pills.forEach(p => p.classList.remove("active-skill"));
    pill.classList.add("active-skill");
    const label = pill.querySelector("span")?.textContent || "SKILL";
    if (badge) badge.textContent = label.toUpperCase();
    if (text) text.textContent = pill.dataset.detail || "";
  };

  if (pills.length > 0) selectSkill(pills[0]);

  pills.forEach(pill => {
    pill.addEventListener("mouseenter", () => selectSkill(pill));
    pill.addEventListener("click", () => selectSkill(pill));
    pill.addEventListener("mousemove", e => {
      const rect = pill.getBoundingClientRect();
      const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
      const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
      pill.style.transform = `translate3d(${dx}px, ${dy - 3}px, 0)`;
    });
    pill.addEventListener("mouseleave", () => {
      pill.style.transform = "";
    });
  });

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;
      let firstVisible = null;
      pills.forEach(pill => {
        const match = filter === "all" || pill.dataset.category === filter;
        pill.classList.toggle("hidden", !match);
        if (match && !firstVisible) firstVisible = pill;
      });
      if (firstVisible) selectSkill(firstVisible);
    });
  });
}

// 6. Interactive 3D Orbiting Projects Carousel
function initOrbitProjects() {
  const stage = document.getElementById("orbit-stage");
  const cards = Array.from(document.querySelectorAll(".orbit-card"));
  const dotsWrap = document.getElementById("orbit-dots");
  const prevBtn = document.getElementById("orbit-prev");
  const nextBtn = document.getElementById("orbit-next");
  const toggleBtn = document.getElementById("orbit-toggle");

  if (!stage || cards.length === 0) return;

  const total = cards.length;
  let activeIndex = 0;
  let autoPlay = true;
  let hovered = false;
  let timer = null;

  // Build pagination dots
  const dots = cards.map((_, idx) => {
    const dot = document.createElement("button");
    dot.className = "orbit-dot";
    dot.type = "button";
    dot.setAttribute("aria-label", `Show project ${idx + 1}`);
    dot.addEventListener("click", () => goTo(idx));
    dotsWrap?.appendChild(dot);
    return dot;
  });

  function render() {
    const compact = window.innerWidth < 760;
    const radiusX = compact ? 155 : 290;
    const radiusZ = compact ? 110 : 190;

    cards.forEach((card, i) => {
      let offset = i - activeIndex;
      if (offset > total / 2) offset -= total;
      if (offset < -total / 2) offset += total;

      const angle = (offset / total) * Math.PI * 2;
      const x = Math.sin(angle) * radiusX;
      const z = Math.cos(angle) * radiusZ - radiusZ;
      const rotateY = -Math.sin(angle) * 26;
      const scale = 0.72 + ((Math.cos(angle) + 1) / 2) * 0.28;
      const opacity = offset === 0 ? 1 : Math.max(0.28, 0.78 - Math.abs(offset) * 0.22);
      const zIndex = Math.round(Math.cos(angle) * 100) + 100;

      card.style.transform = `translate3d(${x}px, 0, ${z}px) rotateY(${rotateY}deg) scale(${scale})`;
      card.style.opacity = `${opacity}`;
      card.style.zIndex = `${zIndex}`;
      card.classList.toggle("is-active", offset === 0);
    });

    dots.forEach((d, i) => d.classList.toggle("active", i === activeIndex));
  }

  function goTo(idx) {
    activeIndex = ((idx % total) + total) % total;
    render();
  }

  function startAuto() {
    stopAuto();
    if (!autoPlay) return;
    timer = setInterval(() => {
      if (!hovered) goTo(activeIndex + 1);
    }, 3200);
  }

  function stopAuto() {
    if (timer) clearInterval(timer);
    timer = null;
  }

  prevBtn?.addEventListener("click", () => { goTo(activeIndex - 1); startAuto(); });
  nextBtn?.addEventListener("click", () => { goTo(activeIndex + 1); startAuto(); });

  toggleBtn?.addEventListener("click", () => {
    autoPlay = !autoPlay;
    const icon = toggleBtn.querySelector("i");
    if (icon) icon.className = autoPlay ? "fas fa-pause" : "fas fa-play";
    if (autoPlay) startAuto();
    else stopAuto();
  });

  // Click side cards to bring them to front
  cards.forEach((card, idx) => {
    card.addEventListener("click", e => {
      if (e.target.closest("a")) return;
      if (idx !== activeIndex) {
        goTo(idx);
        startAuto();
      }
    });
  });

  // Pause on hover
  stage.addEventListener("mouseenter", () => { hovered = true; });
  stage.addEventListener("mouseleave", () => { hovered = false; });

  // Drag / Touch Swipe
  let dragStartX = null;
  stage.addEventListener("pointerdown", e => {
    if (e.target.closest("a")) return;
    dragStartX = e.clientX;
  });
  window.addEventListener("pointerup", e => {
    if (dragStartX === null) return;
    const delta = e.clientX - dragStartX;
    dragStartX = null;
    if (Math.abs(delta) > 40) {
      goTo(delta < 0 ? activeIndex + 1 : activeIndex - 1);
      startAuto();
    }
  });

  window.addEventListener("resize", render);
  render();
  startAuto();
}

// 4b. Interactive Education Cards
function initEduCards() {
  const eduCards = document.querySelectorAll(".edu-card");
  eduCards.forEach(card => {
    card.addEventListener("click", () => {
      eduCards.forEach(c => c.classList.remove("active"));
      card.classList.add("active");
    });
  });
}

// 4c. Interactive 3D Stacked Deck for Certifications & Achievements
function initCredTabsAndTilt() {
  const tabs = document.querySelectorAll(".cred-tab");
  const deckCards = Array.from(document.querySelectorAll(".cred-deck-card"));
  const indexItems = Array.from(document.querySelectorAll(".cred-index-item"));
  const deckStage = document.getElementById("cred-deck-stage");
  const prevBtn = document.getElementById("cred-prev");
  const nextBtn = document.getElementById("cred-next");
  const shuffleBtn = document.getElementById("cred-shuffle");

  if (deckCards.length === 0) return;

  let activeFilter = "all";
  let visibleIndices = deckCards.map((_, i) => i);
  let pos = 0;

  function renderDeck() {
    const len = visibleIndices.length;
    deckCards.forEach((card, i) => {
      const idxInVisible = visibleIndices.indexOf(i);
      if (idxInVisible === -1) {
        card.classList.add("is-hidden");
        return;
      }
      card.classList.remove("is-hidden");

      const depth = (idxInVisible - pos + len) % len;
      if (depth === 0) {
        card.style.transform = "translate3d(0, 0, 0) rotate(0deg) scale(1)";
        card.style.opacity = "1";
        card.style.zIndex = `${len + 10}`;
      } else if (depth <= 3) {
        const y = depth * 12;
        const rot = depth % 2 === 1 ? depth * 1.6 : -depth * 1.4;
        const scale = 1 - depth * 0.045;
        card.style.transform = `translate3d(${depth * 6}px, ${y}px, 0) rotate(${rot}deg) scale(${scale})`;
        card.style.opacity = `${1 - depth * 0.18}`;
        card.style.zIndex = `${len + 10 - depth}`;
      } else {
        card.style.transform = "translate3d(0, 36px, 0) scale(0.84)";
        card.style.opacity = "0";
        card.style.zIndex = "1";
      }
    });

    const activeRealIdx = visibleIndices[pos];
    indexItems.forEach((item, i) => {
      item.classList.toggle("active", i === activeRealIdx);
    });
  }

  function step(delta) {
    const len = visibleIndices.length;
    if (len === 0) return;
    pos = (pos + delta + len) % len;
    renderDeck();
  }

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      activeFilter = tab.dataset.cred;

      visibleIndices = [];
      deckCards.forEach((card, i) => {
        const match = activeFilter === "all" || card.dataset.credType === activeFilter;
        if (match) visibleIndices.push(i);
        indexItems[i]?.classList.toggle("hidden", !match);
      });
      pos = 0;
      renderDeck();
    });
  });

  indexItems.forEach((item, realIdx) => {
    const activate = () => {
      const idxInVis = visibleIndices.indexOf(realIdx);
      if (idxInVis !== -1) {
        pos = idxInVis;
        renderDeck();
      }
    };
    item.addEventListener("click", activate);
    item.addEventListener("mouseenter", activate);
  });

  deckStage?.addEventListener("click", () => step(1));
  prevBtn?.addEventListener("click", () => step(-1));
  nextBtn?.addEventListener("click", () => step(1));
  shuffleBtn?.addEventListener("click", () => step(1));

  renderDeck();
}

// 7. Mouse Spotlight on Cards
function initCardSpotlight() {
  document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("mousemove", e => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });
  });
}

// 8. Copy to Clipboard + Toast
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

// 9. Quick Mailto Contact Form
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
