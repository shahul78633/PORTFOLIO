// Smooth scroll for navigation links
document.querySelectorAll('nav a[href^="#"]').forEach(link => {
  link.addEventListener("click", function(e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// Highlight nav link on scroll
window.addEventListener("scroll", () => {
  const sections = document.querySelectorAll("main section[id]");
  const scrollPos = window.scrollY + 120;
  sections.forEach(section => {
    const navLink = document.querySelector(`nav a[href="#${section.id}"]`);
    if (
      navLink &&
      section.offsetTop <= scrollPos &&
      section.offsetTop + section.offsetHeight > scrollPos
    ) {
      document.querySelectorAll("nav a").forEach(a => a.classList.remove("active"));
      navLink.classList.add("active");
    }
  });
});

// Add hover effect to project cards (for extra feedback)
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.transform = 'translateY(-8px) scale(1.04)';
    card.style.boxShadow = '0 12px 32px rgba(44,62,80,0.18)';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.boxShadow = '';
  });
});