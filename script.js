// ==========================================================================
// Shahul Hameed Khan — Interactive ML Engineer Portfolio
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initNavbar();
  initScrambleHeadline();
  initTypingSubtitle();
  initCustomCursorAndMagnetics();
  initNeuralCanvas();
  initScrollRevealAndTimeline();
  initStatCounters();
  initInteractiveTerminal();
  initSkillFilters();
  initOrbitProjectsAndModal();
  initCredentialFlipCards();
  initCopyButtons();
  initContactForm();
});

// 11. Dark / Light Mode Toggle (saved to localStorage)
function initThemeToggle() {
  const btn = document.getElementById("theme-toggle");
  const icon = btn?.querySelector("i");
  const saved = localStorage.getItem("portfolio-theme") || "dark";

  const applyTheme = mode => {
    if (mode === "light") {
      document.documentElement.setAttribute("data-theme", "light");
      if (icon) icon.className = "fas fa-sun";
    } else {
      document.documentElement.removeAttribute("data-theme");
      if (icon) icon.className = "fas fa-moon";
    }
  };

  applyTheme(saved);
  btn?.addEventListener("click", () => {
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    const next = isLight ? "dark" : "light";
    localStorage.setItem("portfolio-theme", next);
    applyTheme(next);
  });
}

// Navbar & Smooth Scroll
function initNavbar() {
  const menuBtn = document.getElementById("menu-toggle");
  const navWrap = document.getElementById("nav-pill-wrap");
  menuBtn?.addEventListener("click", () => navWrap?.classList.toggle("open"));

  document.querySelectorAll('#nav-links a[href^="#"]').forEach(link => {
    link.addEventListener("click", e => {
      const href = link.getAttribute("href");
      e.preventDefault();
      if (href === "#top") window.scrollTo({ top: 0, behavior: "smooth" });
      else document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
      navWrap?.classList.remove("open");
    });
  });
}

// 1a. Scramble Headline Effect
function initScrambleHeadline() {
  const el = document.getElementById("scramble-name");
  if (!el) return;
  const target = el.dataset.text || el.textContent;
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let frame = 0;

  const interval = setInterval(() => {
    el.textContent = target
      .split("")
      .map((ch, idx) => {
        if (ch === " ") return " ";
        if (idx < frame) return target[idx];
        return chars[Math.floor(Math.random() * chars.length)];
      })
      .join("");

    frame += 0.5;
    if (frame >= target.length) {
      el.textContent = target;
      clearInterval(interval);
    }
  }, 30);
}

// 1b. Typing Subtitle
function initTypingSubtitle() {
  const el = document.getElementById("typing-text");
  if (!el) return;
  const roles = [
    "AI & Data Science Developer",
    "Machine Learning Engineer",
    "Offline LLM & Ollama Builder",
    "Computer Vision Explorer"
  ];
  let r = 0, c = 0, del = false;

  function tick() {
    const cur = roles[r];
    if (!del) {
      el.textContent = cur.slice(0, ++c);
      if (c === cur.length) { del = true; setTimeout(tick, 1700); return; }
      setTimeout(tick, 62);
    } else {
      el.textContent = cur.slice(0, --c);
      if (c === 0) { del = false; r = (r + 1) % roles.length; setTimeout(tick, 320); return; }
      setTimeout(tick, 34);
    }
  }
  tick();
}

// 2. Custom Cursor & Magnetic Buttons
function initCustomCursorAndMagnetics() {
  if (window.matchMedia("(pointer: coarse)").matches) return;
  const dot = document.getElementById("cursor-dot");
  const ring = document.getElementById("cursor-ring");
  if (!dot || !ring) return;

  let mx = -100, my = -100, rx = -100, ry = -100;
  window.addEventListener("mousemove", e => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.left = `${mx}px`;
    dot.style.top = `${my}px`;
  }, { passive: true });

  (function loop() {
    rx += (mx - rx) * 0.16;
    ry += (my - ry) * 0.16;
    ring.style.left = `${rx}px`;
    ring.style.top = `${ry}px`;
    requestAnimationFrame(loop);
  })();

  document.querySelectorAll("a, button, .flip-card, .orbit-card").forEach(el => {
    el.addEventListener("mouseenter", () => document.body.classList.add("cursor-hover"));
    el.addEventListener("mouseleave", () => document.body.classList.remove("cursor-hover"));
  });

  document.querySelectorAll(".magnetic").forEach(btn => {
    btn.addEventListener("mousemove", e => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.25;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.25;
      btn.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "";
    });
  });
}

// 3. Lightweight Neural-Network Canvas Reactive to Mouse
function initNeuralCanvas() {
  const canvas = document.getElementById("neural-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let w = 0, h = 0, nodes = [];
  const mouse = { x: -999, y: -999 };

  window.addEventListener("mousemove", e => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });

  const resize = () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    const count = Math.min(48, Math.floor((w * h) / 26000));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.38,
      vy: (Math.random() - 0.5) * 0.38,
      r: Math.random() * 1.8 + 1
    }));
  };
  window.addEventListener("resize", resize);
  resize();

  function draw() {
    ctx.clearRect(0, 0, w, h);
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    const nodeColor = isLight ? "rgba(2, 132, 199, 0.38)" : "rgba(34, 211, 238, 0.45)";
    const lineColor = isLight ? "rgba(15, 23, 42, 0.08)" : "rgba(34, 211, 238, 0.12)";

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > w) n.vx *= -1;
      if (n.y < 0 || n.y > h) n.vy *= -1;

      const md = Math.hypot(n.x - mouse.x, n.y - mouse.y);
      if (md < 140) {
        n.x += (n.x - mouse.x) * 0.012;
        n.y += (n.y - mouse.y) * 0.012;
      }

      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = nodeColor;
      ctx.fill();

      for (let j = i + 1; j < nodes.length; j++) {
        const m = nodes[j];
        if (Math.hypot(n.x - m.x, n.y - m.y) < 130) {
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(m.x, m.y);
          ctx.strokeStyle = lineColor;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
}

// 4 & 8. Scroll Reveals, Nav Scroll-Spy & Animated Vertical Timeline
function initScrollRevealAndTimeline() {
  const progressBar = document.getElementById("scroll-progress");
  const backToTop = document.getElementById("back-to-top");
  const timelineWrap = document.getElementById("timeline-wrapper");
  const timelineFill = document.getElementById("timeline-fill");
  const sections = document.querySelectorAll("main section[id]");
  const navItems = document.querySelectorAll("#nav-links a");

  const onScroll = () => {
    const scrollTop = window.scrollY;
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && docH > 0) progressBar.style.width = `${Math.min(100, (scrollTop / docH) * 100)}%`;
    if (backToTop) backToTop.classList.toggle("visible", scrollTop > 380);

    // Timeline draw progress
    if (timelineWrap && timelineFill) {
      const rect = timelineWrap.getBoundingClientRect();
      const viewCenter = window.innerHeight * 0.72;
      const pct = Math.max(0, Math.min(100, ((viewCenter - rect.top) / rect.height) * 100));
      timelineFill.style.height = `${pct}%`;
    }

    if (scrollTop < 220) {
      navItems.forEach(a => a.classList.remove("active"));
      document.querySelector('#nav-links a[href="#top"]')?.classList.add("active");
      return;
    }

    const pos = scrollTop + 150;
    sections.forEach(sec => {
      if (sec.offsetTop <= pos && sec.offsetTop + sec.offsetHeight > pos) {
        navItems.forEach(a => a.classList.remove("active"));
        document.querySelector(`#nav-links a[href="#${sec.id}"]`)?.classList.add("active");
      }
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  backToTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach(el => obs.observe(el));
}

// 5. Animated Stat Counters
function initStatCounters() {
  const grid = document.getElementById("stats-grid");
  if (!grid) return;
  let ran = false;

  const obs = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !ran) {
      ran = true;
      grid.querySelectorAll(".stat-num").forEach(el => {
        const target = parseInt(el.dataset.target, 10);
        const suffix = el.dataset.suffix || "";
        const duration = 1100;
        const start = performance.now();
        function step(now) {
          const p = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = `${Math.round(target * eased)}${suffix}`;
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      });
      obs.disconnect();
    }
  }, { threshold: 0.3 });

  obs.observe(grid);
}

// 12. Interactive Terminal Panel
function initInteractiveTerminal() {
  const form = document.getElementById("terminal-form");
  const input = document.getElementById("terminal-input");
  const out = document.getElementById("terminal-output");
  if (!form || !input || !out) return;

  const responses = {
    help: "Commands: <code>about</code>, <code>skills</code>, <code>projects</code>, <code>experience</code>, <code>education</code>, <code>contact</code>, <code>clear</code>",
    about: "Shahul Hameed Khan — AI & DS student (2027) building offline LLM assistants, computer vision & ML systems.",
    skills: "Python, TensorFlow, Ollama, OpenCV, Deep Learning, NLP, Kubernetes, Java (JDBC), C/C++, SQL, React.js.",
    projects: "1) ZARA AI Assistant  2) Personal Portfolio  3) Object Inspection  4) 3D Book Model  5) Paradise Restaurant  6) Resume Builder  7) Calculator App",
    experience: "Machine Learning Intern @ Zen1 Technology — data preprocessing, model training & evaluation.",
    education: "B.Sc. CS (AI & DS) @ VET Institute, Erode (2027) | Class XII (2024) & Class X (2022) @ Carmel Matric.",
    contact: "Email: shahulhameedkhanm@gmail.com | Phone: +91-9865757700 | GitHub: github.com/shahul78633"
  };

  form.addEventListener("submit", e => {
    e.preventDefault();
    const cmd = input.value.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === "clear") {
      out.innerHTML = '<div class="term-line">Terminal cleared. Type <code>help</code>.</div>';
      input.value = "";
      return;
    }
    const lineCmd = document.createElement("div");
    lineCmd.innerHTML = `<span class="term-prompt">$</span> ${cmd}`;
    const lineRes = document.createElement("div");
    lineRes.innerHTML = responses[cmd] || `Command not found: <code>${cmd}</code>. Type <code>help</code>.`;
    out.append(lineCmd, lineRes);
    out.scrollTop = out.scrollHeight;
    input.value = "";
  });
}

// 7. Skill Filters
function initSkillFilters() {
  const buttons = document.querySelectorAll(".skills-filter .filter-btn");
  const pills = document.querySelectorAll(".skill-pill");

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter;
      pills.forEach(p => p.classList.toggle("hidden", filter !== "all" && p.dataset.category !== filter));
    });
  });
}

// 6. 3D Orbit Projects + Arrow Keys + Full-Screen Modal
function initOrbitProjectsAndModal() {
  const stage = document.getElementById("orbit-stage");
  const cards = Array.from(document.querySelectorAll(".orbit-card"));
  const dotsWrap = document.getElementById("orbit-dots");
  const prevBtn = document.getElementById("orbit-prev");
  const nextBtn = document.getElementById("orbit-next");
  const toggleBtn = document.getElementById("orbit-toggle");
  const modal = document.getElementById("project-modal");
  const modalClose = document.getElementById("modal-close");

  if (!stage || cards.length === 0) return;

  const total = cards.length;
  let activeIndex = 0, autoPlay = true, hovered = false, timer = null;

  const dots = cards.map((_, idx) => {
    const dot = document.createElement("button");
    dot.className = "orbit-dot";
    dot.type = "button";
    dot.addEventListener("click", () => goTo(idx));
    dotsWrap?.appendChild(dot);
    return dot;
  });

  function render() {
    const compact = window.innerWidth < 760;
    const rx = compact ? 155 : 290;
    const rz = compact ? 110 : 190;

    cards.forEach((card, i) => {
      let off = i - activeIndex;
      if (off > total / 2) off -= total;
      if (off < -total / 2) off += total;

      const angle = (off / total) * Math.PI * 2;
      const x = Math.sin(angle) * rx;
      const z = Math.cos(angle) * rz - rz;
      const rotY = -Math.sin(angle) * 26;
      const scale = 0.72 + ((Math.cos(angle) + 1) / 2) * 0.28;
      const opacity = off === 0 ? 1 : Math.max(0.28, 0.78 - Math.abs(off) * 0.22);

      card.style.transform = `translate3d(${x}px, 0, ${z}px) rotateY(${rotY}deg) scale(${scale})`;
      card.style.opacity = `${opacity}`;
      card.style.zIndex = `${Math.round(Math.cos(angle) * 100) + 100}`;
      card.classList.toggle("is-active", off === 0);
    });
    dots.forEach((d, i) => d.classList.toggle("active", i === activeIndex));
  }

  function goTo(idx) {
    activeIndex = ((idx % total) + total) % total;
    render();
  }

  function startAuto() {
    stopAuto();
    if (autoPlay) timer = setInterval(() => { if (!hovered) goTo(activeIndex + 1); }, 3400);
  }

  function stopAuto() { if (timer) clearInterval(timer); timer = null; }

  prevBtn?.addEventListener("click", () => { goTo(activeIndex - 1); startAuto(); });
  nextBtn?.addEventListener("click", () => { goTo(activeIndex + 1); startAuto(); });
  toggleBtn?.addEventListener("click", () => {
    autoPlay = !autoPlay;
    const icon = toggleBtn.querySelector("i");
    if (icon) icon.className = autoPlay ? "fas fa-pause" : "fas fa-play";
    if (autoPlay) startAuto(); else stopAuto();
  });

  function openModal(card) {
    if (!modal) return;
    document.getElementById("modal-title").textContent = card.dataset.title || "";
    document.getElementById("modal-desc").textContent = card.dataset.details || "";
    const tagsEl = document.getElementById("modal-tags");
    tagsEl.innerHTML = (card.dataset.tags || "").split(",").filter(Boolean).map(t => `<span class="tech-tag">${t}</span>`).join("");

    const actionsEl = document.getElementById("modal-actions");
    actionsEl.innerHTML = "";
    if (card.dataset.live) {
      actionsEl.innerHTML += `<a href="${card.dataset.live}" target="_blank" rel="noopener" class="btn btn-primary">View Live <i class="fas fa-arrow-up-right-from-square"></i></a>`;
    }
    if (card.dataset.repo) {
      actionsEl.innerHTML += `<a href="${card.dataset.repo}" target="_blank" rel="noopener" class="btn btn-outline">GitHub Repo <i class="fab fa-github"></i></a>`;
    }
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    modal?.classList.remove("open");
    modal?.setAttribute("aria-hidden", "true");
  }

  modalClose?.addEventListener("click", closeModal);
  modal?.addEventListener("click", e => { if (e.target === modal) closeModal(); });

  cards.forEach((card, idx) => {
    card.addEventListener("click", e => {
      if (e.target.closest("a")) return;
      if (idx === activeIndex) openModal(card);
      else { goTo(idx); startAuto(); }
    });
  });

  // Keyboard navigation
  window.addEventListener("keydown", e => {
    if (e.key === "Escape") closeModal();
    if (document.activeElement?.tagName === "INPUT" || document.activeElement?.tagName === "TEXTAREA") return;
    if (e.key === "ArrowRight") { goTo(activeIndex + 1); startAuto(); }
    if (e.key === "ArrowLeft") { goTo(activeIndex - 1); startAuto(); }
  });

  stage.addEventListener("mouseenter", () => { hovered = true; });
  stage.addEventListener("mouseleave", () => { hovered = false; });

  let dragX = null;
  stage.addEventListener("pointerdown", e => { if (!e.target.closest("a")) dragX = e.clientX; });
  window.addEventListener("pointerup", e => {
    if (dragX === null) return;
    const d = e.clientX - dragX;
    dragX = null;
    if (Math.abs(d) > 40) { goTo(d < 0 ? activeIndex + 1 : activeIndex - 1); startAuto(); }
  });

  window.addEventListener("resize", render);
  render();
  startAuto();
}

// 9. Credentials Filter + Flip & Tilt
function initCredentialFlipCards() {
  const tabs = document.querySelectorAll(".cred-tab");
  const cards = document.querySelectorAll(".flip-card");

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      const filter = tab.dataset.cred;
      cards.forEach(c => c.classList.toggle("hidden", filter !== "all" && c.dataset.credType !== filter));
    });
  });

  cards.forEach(card => {
    card.addEventListener("click", () => card.classList.toggle("flipped"));
  });
}

// 10. Copy-to-Clipboard & Validated Contact Form
function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove("show"), 2400);
}

function initCopyButtons() {
  document.querySelectorAll(".copy-btn").forEach(btn => {
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        showToast("Copied!");
      } catch {
        showToast("Could not copy automatically.");
      }
    });
  });
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  form?.addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("sender-name").value.trim();
    const subject = document.getElementById("sender-subject").value.trim();
    const message = document.getElementById("sender-message").value.trim();

    document.getElementById("err-name").textContent = name ? "" : "Please enter your name.";
    document.getElementById("err-subject").textContent = subject ? "" : "Please enter a subject.";
    document.getElementById("err-message").textContent = message.length >= 5 ? "" : "Please enter a short message (min 5 chars).";

    if (!name || !subject || message.length < 5) return;

    const mailSubject = encodeURIComponent(subject);
    const mailBody = encodeURIComponent(`Hi Shahul,\n\n${message}\n\nBest,\n${name}`);
    window.location.href = `mailto:shahulhameedkhanm@gmail.com?subject=${mailSubject}&body=${mailBody}`;
    showToast("Opening email client...");
  });
}
