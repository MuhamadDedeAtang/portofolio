// ===== Year =====
document.getElementById("year").textContent = new Date().getFullYear();

// ===== Theme toggle =====
const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
const iconSun = document.getElementById("icon-sun");
const iconMoon = document.getElementById("icon-moon");

function applyTheme(theme) {
  if (theme === "light") {
    root.classList.remove("dark");
    iconSun.classList.remove("hidden");
    iconMoon.classList.add("hidden");
  } else {
    root.classList.add("dark");
    iconMoon.classList.remove("hidden");
    iconSun.classList.add("hidden");
  }
}

function closeModal() {
  if (activeModal) activeModal.classList.add("hidden");
  backdrop.classList.add("hidden");
  document.body.style.overflow = "";
  activeModal = null;
}

const savedTheme = localStorage.getItem("mda-theme");
if (savedTheme) {
  applyTheme(savedTheme);
} else {
  applyTheme("dark"); // dark mode default sesuai PRD
}

themeToggle.addEventListener("click", () => {
  const isDark = root.classList.contains("dark");
  const next = isDark ? "light" : "dark";
  applyTheme(next);
  localStorage.setItem("mda-theme", next);
});

// ===== Mobile menu =====
const menuToggle = document.getElementById("menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");
menuToggle.addEventListener("click", () =>
  mobileMenu.classList.toggle("hidden"),
);
document.querySelectorAll(".nav-link-mobile").forEach((link) => {
  link.addEventListener("click", () => mobileMenu.classList.add("hidden"));
});

// ===== Navbar scroll shrink =====
const navbar = document.getElementById("navbar");
window.addEventListener(
  "scroll",
  () => {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
  },
  { passive: true },
);

// ===== Active section highlight =====
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.dataset.section === id);
        });
      }
    });
  },
  { rootMargin: "-45% 0px -45% 0px" },
);

sections.forEach((section) => observer.observe(section));

// ===== Terminal typing effect =====
const typedEl = document.getElementById("typed-line");
const lines = [
  "github.com/MuhamadDedeAtang",
  "Vibe Coding Prompt Engineering",
  'Web Dev & Business Logic"',
];
let lineIndex = 0,
  charIndex = 0,
  deleting = false;

function typeLoop() {
  const current = lines[lineIndex];
  if (!deleting) {
    charIndex++;
    typedEl.textContent = current.slice(0, charIndex);
    if (charIndex === current.length) {
      deleting = true;
      setTimeout(typeLoop, 1600);
      return;
    }
  } else {
    charIndex--;
    typedEl.textContent = current.slice(0, charIndex);
    if (charIndex === 0) {
      deleting = false;
      lineIndex = (lineIndex + 1) % lines.length;
    }
  }
  setTimeout(typeLoop, deleting ? 28 : 45);
}
typeLoop();

// ===== Project modals =====
const backdrop = document.getElementById("modal-backdrop");
let activeModal = null;

function openModal(id) {
  const modal = document.getElementById(`modal-${id}`);
  if (!modal) return;
  backdrop.classList.remove("hidden");
  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
  activeModal = modal;
  modal.addEventListener("click", (e) => e.stopPropagation());
}

// Menutup modal jika backdrop diklik
backdrop.addEventListener("click", closeModal);

// Menutup modal jika area di luar kotak modal (pada pembungkus .project-modal) diklik
document.querySelectorAll(".project-modal").forEach((modal) => {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });
});

function closeModal() {
  if (activeModal) activeModal.classList.add("hidden");
  backdrop.classList.add("hidden");
  document.body.style.overflow = "";
  activeModal = null;
}

document.querySelectorAll("[data-open-modal]").forEach((btn) => {
  btn.addEventListener("click", () => openModal(btn.dataset.openModal));
});
document.querySelectorAll("[data-close-modal]").forEach((btn) => {
  btn.addEventListener("click", closeModal);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

// ===== Contact form (client-side only — hubungkan ke Formspree/Web3Forms untuk pengiriman nyata) =====
const form = document.getElementById("contact-form");
const formNote = document.getElementById("form-note");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  const subject = encodeURIComponent(`Pesan dari ${name} — Portofolio`);
  const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
  window.location.href = `mailto:muhamaddedeatang@gmail.com?subject=${subject}&body=${body}`;

  formNote.textContent = "Membuka aplikasi email Anda untuk mengirim pesan...";
  formNote.classList.remove("hidden");
});
