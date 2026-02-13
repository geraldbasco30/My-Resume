// ==========================
// Modern Web Resume Script
// - Mobile menu dropdown
// - Theme toggle (saved in localStorage)
// - Project filter chips
// - Certificates image modal
// - Contact form mailto
// - Scroll progress
// - Basic "Download PDF" (print-to-pdf)
// ==========================

(function () {
  const qs = (s, el = document) => el.querySelector(s);
  const qsa = (s, el = document) => Array.from(el.querySelectorAll(s));

  // Year
  const yearEl = qs("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Scroll progress
  const progress = qs(".scroll-progress");
  const updateProgress = () => {
    if (!progress) return;
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progress.style.width = `${Math.min(100, Math.max(0, percent))}%`;
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  // Mobile nav toggle
  const navToggle = qs("#navToggle");
  const navLinks = qs("#navLinks");

  const closeNav = () => {
    if (!navToggle || !navLinks) return;
    navLinks.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  };

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Close after clicking a link (mobile)
    qsa(".nav-link", navLinks).forEach((a) => {
      a.addEventListener("click", closeNav);
    });

    // Close if clicking outside
    document.addEventListener("click", (e) => {
      const target = e.target;
      if (!target) return;
      const clickedInside = navLinks.contains(target) || navToggle.contains(target);
      if (!clickedInside) closeNav();
    });
  }

  // Theme toggle
  const themeToggle = qs("#themeToggle");
  const THEME_KEY = "resume_theme";

  const applyTheme = (theme) => {
    if (theme === "light") document.documentElement.setAttribute("data-theme", "light");
    else document.documentElement.removeAttribute("data-theme");
  };

  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme) applyTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      const next = isLight ? "dark" : "light";
      applyTheme(next);
      localStorage.setItem(THEME_KEY, next);
    });
  }

  // Project filters
  const chips = qsa(".chip");
  const projects = qsa(".project");

  function setActiveChip(btn) {
    chips.forEach((c) => c.classList.remove("is-active"));
    btn.classList.add("is-active");
  }

  function filterProjects(type) {
    projects.forEach((card) => {
      const match = type === "all" || card.dataset.type === type;
      card.style.display = match ? "" : "none";
    });
  }

  chips.forEach((btn) => {
    btn.addEventListener("click", () => {
      const type = btn.dataset.filter || "all";
      setActiveChip(btn);
      filterProjects(type);
    });
  });

  // Certificates modal
  const modal = qs("#imgModal");
  const modalImg = qs("#modalImg");

  function openModal(src) {
    if (!modal || !modalImg) return;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    modalImg.src = src;
  }

  function closeModal() {
    if (!modal || !modalImg) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    modalImg.src = "";
  }

  qsa(".open-modal").forEach((btn) => {
    btn.addEventListener("click", () => {
      const img = btn.getAttribute("data-img");
      if (img) openModal(img);
    });
  });

  if (modal) {
    modal.addEventListener("click", (e) => {
      const target = e.target;
      if (!target) return;
      const shouldClose = target.getAttribute("data-close") === "true";
      if (shouldClose) closeModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  // Contact form (mailto)
  const form = qs("#contactForm");
  const note = qs("#formNote");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const fd = new FormData(form);
      const name = String(fd.get("name") || "").trim();
      const email = String(fd.get("email") || "").trim();
      const message = String(fd.get("message") || "").trim();

      if (!name || !email || !message) {
        if (note) note.textContent = "Please fill in all fields.";
        return;
      }

      const subject = encodeURIComponent(`Resume Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      const to = "you@email.com"; // <-- change this to your email

      window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;

      if (note) note.textContent = "Opening your email app...";
    });
  }

  // "Download PDF" (simple print-to-pdf)
  const downloadBtn = qs("#downloadBtn");
  if (downloadBtn) {
    downloadBtn.addEventListener("click", () => {
      window.print();
    });
  }
})();
