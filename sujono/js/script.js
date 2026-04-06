// script.js — Jono Balon (Final Version)
 
document.addEventListener("DOMContentLoaded", () => {
 
  /* ===============================
     SCROLL PROGRESS BAR
  =============================== */
  const progressBar = document.getElementById("scroll-progress");
 
  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (progressBar) progressBar.style.width = pct + "%";
  });
 
  /* ===============================
     NAVBAR SCROLL EFFECT
  =============================== */
  const navbar = document.getElementById("navbar");
 
  function handleNavScroll() {
    if (!navbar) return;
    navbar.classList.toggle("scrolled", window.scrollY > 60);
  }
 
  window.addEventListener("scroll", handleNavScroll, { passive: true });
  handleNavScroll();
 
  /* ===============================
     HAMBURGER MENU
  =============================== */
  const navToggle = document.getElementById("nav-toggle");
  const navMenu   = document.getElementById("nav-menu");
 
  navToggle?.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.classList.toggle("open", isOpen);
    navToggle.setAttribute("aria-expanded", isOpen);
  });
 
  // Close menu on nav link click
  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
      navMenu?.classList.remove("open");
      navToggle?.classList.remove("open");
      navToggle?.setAttribute("aria-expanded", "false");
    });
  });
 
  // Close menu on outside click
  document.addEventListener("click", e => {
    if (
      navMenu?.classList.contains("open") &&
      !navMenu.contains(e.target) &&
      !navToggle.contains(e.target)
    ) {
      navMenu.classList.remove("open");
      navToggle.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
 
  /* ===============================
     ACTIVE NAV LINK ON SCROLL
  =============================== */
  const sections = document.querySelectorAll("main section[id]");
  const navLinks  = document.querySelectorAll(".nav-link");
 
  function highlightNav() {
    const scrollPos = window.scrollY + 120;
 
    sections.forEach(section => {
      const top    = section.offsetTop;
      const height = section.offsetHeight;
      const id     = section.getAttribute("id");
 
      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(a => {
          a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
        });
      }
    });
  }
 
  window.addEventListener("scroll", highlightNav, { passive: true });
 
  /* ===============================
     SMOOTH SCROLL
  =============================== */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", e => {
      const target = document.querySelector(anchor.getAttribute("href"));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: "smooth" });
      }
    });
  });
 
  /* ===============================
     SCROLL REVEAL ANIMATION
  =============================== */
  const revealObserver = new IntersectionObserver(
    entries => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // Stagger delay based on index within parent
          const siblings = Array.from(entry.target.parentElement.children);
          const idx = siblings.indexOf(entry.target);
          entry.target.style.transitionDelay = (idx * 80) + "ms";
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
 
  document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));
 
  /* ===============================
     BACK TO TOP BUTTON
  =============================== */
  const backTop = document.getElementById("backToTop");
 
  window.addEventListener("scroll", () => {
    backTop?.classList.toggle("visible", window.scrollY > 400);
  }, { passive: true });
 
  backTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
 
  /* ===============================
     FLOATING WHATSAPP VISIBILITY
  =============================== */
  const waFloat = document.querySelector(".wa-float");
 
  window.addEventListener("scroll", () => {
    waFloat?.classList.toggle("visible", window.scrollY > 200);
  }, { passive: true });
 
  /* ===============================
     GALLERY LIGHTBOX
  =============================== */
  const lightbox      = document.getElementById("lightbox");
  const lightboxImg   = document.getElementById("lightbox-img");
  const lightboxClose = document.getElementById("lightboxClose");
 
  document.querySelectorAll(".gallery-item img").forEach(img => {
    img.addEventListener("click", () => {
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.classList.add("show");
      document.body.style.overflow = "hidden";
    });
  });
 
  function closeLightbox() {
    lightbox?.classList.remove("show");
    document.body.style.overflow = "";
  }
 
  lightboxClose?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", e => {
    if (e.target === lightbox) closeLightbox();
  });
 
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeLightbox();
  });
 
  /* ===============================
     WHATSAPP ORDER FORM
  =============================== */
  const orderForm = document.getElementById("wa-order-form");
 
  orderForm?.addEventListener("submit", function(e) {
    e.preventDefault();
 
    const nama    = document.getElementById("nama")?.value.trim();
    const telp    = document.getElementById("telepon")?.value.trim();
    const acara   = document.getElementById("acara")?.value;
    const tanggal = document.getElementById("tanggal")?.value;
    const alamat  = document.getElementById("alamat")?.value.trim();
    const catatan = document.getElementById("catatan")?.value.trim();
 
    // Simple validation
    if (!nama || !telp || !acara || !tanggal || !alamat) {
      alert("⚠️ Mohon lengkapi semua field yang wajib diisi (*).");
      return;
    }
 
    // Format date
    let tanggalFormatted = tanggal;
    if (tanggal) {
      const d = new Date(tanggal);
      tanggalFormatted = d.toLocaleDateString("id-ID", {
        weekday: "long", year: "numeric", month: "long", day: "numeric"
      });
    }
 
    const nomorWA = "6282332270466";
 
    const pesan =
`Halo Jono Balon 👋
 
Saya ingin memesan dekorasi balon dengan detail berikut:
 
👤 *Nama*: ${nama}
📞 *WhatsApp*: ${telp}
🎉 *Jenis Acara*: ${acara}
📅 *Tanggal Acara*: ${tanggalFormatted}
📍 *Alamat*: ${alamat}
📝 *Catatan/Tema*: ${catatan || "-"}
 
Mohon info ketersediaan dan estimasi harganya. Terima kasih! 🙏`;
 
    const url = `https://wa.me/${nomorWA}?text=${encodeURIComponent(pesan)}`;
    window.open(url, "_blank");
  });
 
  /* ===============================
     CURRENT YEAR IN FOOTER (auto-update)
  =============================== */
  const yearEl = document.querySelector(".footer-bottom");
  if (yearEl) {
    const year = new Date().getFullYear();
    yearEl.innerHTML = yearEl.innerHTML.replace(/\d{4}/, year);
  }
 
});