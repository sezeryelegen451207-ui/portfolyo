// ===== THEME =====
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const metaTheme = document.querySelector('meta[name="theme-color"]');

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeIcon.textContent = theme === "light" ? "☀️" : "🌙";
  metaTheme.setAttribute("content", theme === "light" ? "#f8fafc" : "#0a0e1a");
}

applyTheme(localStorage.getItem("theme") || "dark");

themeToggle.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
  applyTheme(next);
  localStorage.setItem("theme", next);
});

// ===== TYPING EFFECT =====
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const roles = [
  "Web Developer",
  "Frontend Developer",
  "React Developer",
  "Freelance Developer",
];
let roleIndex = 0;
let charIndex = 0;
let deleting = false;
const typedEl = document.getElementById("typed");

function type() {
  const current = roles[roleIndex];
  typedEl.textContent = current.slice(0, charIndex);

  let delay = deleting ? 45 : 110;

  if (!deleting && charIndex === current.length) {
    delay = 1800;
    deleting = true;
  } else if (deleting && charIndex === 0) {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 400;
  } else {
    charIndex += deleting ? -1 : 1;
  }

  setTimeout(type, delay);
}

if (typedEl) type();

// ===== NAVBAR SCROLL & PROGRESS =====
const navbar = document.getElementById("navbar");
const backToTop = document.getElementById("backToTop");
const progressBar = document.getElementById("scrollProgress");

window.addEventListener(
  "scroll",
  () => {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
    backToTop.classList.toggle("show", window.scrollY > 500);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
  },
  { passive: true }
);

// ===== MOBILE MENU =====
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("open");
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    hamburger.classList.remove("open");
    navLinks.classList.remove("open");
  })
);

// ===== REVEAL ON SCROLL =====
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// ===== ACTIVE NAV LINK =====
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navAnchors.forEach((link) =>
        link.classList.toggle(
          "active",
          link.getAttribute("href") === `#${entry.target.id}`
        )
      );
    });
  },
  { rootMargin: "-40% 0px -55% 0px" }
);

document.querySelectorAll("main section[id]").forEach((s) => sectionObserver.observe(s));

// ===== ANIMATED COUNTERS =====
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = +el.dataset.count;
      const duration = 1400;
      const start = performance.now();

      function update(now) {
        const progress = Math.min((now - start) / duration, 1);
        el.textContent = Math.floor(progress * target);
        if (progress < 1) requestAnimationFrame(update);
        else el.textContent = target;
      }

      requestAnimationFrame(update);
      counterObserver.unobserve(el);
    });
  },
  { threshold: 0.6 }
);

document.querySelectorAll(".stat-num").forEach((el) => counterObserver.observe(el));

// ===== PROJECT FILTERS =====
const filterBtns = document.querySelectorAll(".filter-btn");

filterBtns.forEach((btn) =>
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    document.querySelectorAll(".project-card").forEach((card) => {
      card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
    });
  })
);

// ===== 3D TILT CARDS =====
const canTilt = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

if (canTilt && !prefersReducedMotion) {
  document.querySelectorAll(".project-card, .code-window").forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.transition = "transform 0.08s linear, box-shadow 0.3s ease";
      el.style.transform = `perspective(800px) rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg) translateY(-6px)`;
    });

    el.addEventListener("mouseleave", () => {
      el.style.transition = "transform 0.5s ease, box-shadow 0.3s ease";
      el.style.transform = "";
    });
  });
}

// ===== CONTACT FORM (mailto) =====
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  const subject = encodeURIComponent(`Yeni İletişim Mesajı — ${name}`);
  const body = encodeURIComponent(`Ad: ${name}\nE-posta: ${email}\n\n${message}`);

  window.location.href = `mailto:ornek@mail.com?subject=${subject}&body=${body}`;

  const note = document.getElementById("formNote");
  note.textContent = "✅ Mail uygulamanız açıldı — göndermeyi unutmayın!";
  note.classList.add("success");
  contactForm.reset();
});

// ===== YEAR =====
document.getElementById("year").textContent = new Date().getFullYear();
