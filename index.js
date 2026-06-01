/* ============================================================
   FASHION UP — index.js
   Refactored & extended JS to match new HTML structure
   ============================================================ */

"use strict";

// ── Selector constants ───────────────────────────────────────
const navbar          = document.getElementById("nav");
const menuToggleBtn   = document.getElementById("menu-toggle");
const navbarMenu      = document.getElementById("navbar-menu");
const slides          = document.querySelectorAll("#slider .slide");
const dots            = document.querySelectorAll("#slider-dots .dot");
const nextBtn         = document.getElementById("next-btn");
const prevBtn         = document.getElementById("prev-btn");
const filterTabs      = document.querySelectorAll(".filter-tab");
const filterableItems = document.querySelectorAll(".filterable-item");
const backToTop       = document.getElementById("back-to-top");
const galleryMain     = document.querySelector(".product-gallery__main");
const galleryThumbs   = document.querySelectorAll(".product-gallery__thumbs img");


// ── 1. Sticky nav — adds .scrolled class after 80px ─────────
window.addEventListener("scroll", () => {
  if (window.scrollY > 80) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

  // Back-to-top visibility
  if (backToTop) {
    if (window.scrollY > 400) {
      backToTop.classList.add("visible");
    } else {
      backToTop.classList.remove("visible");
    }
  }
}, { passive: true });


// ── 2. Mobile navigation drawer ──────────────────────────────
if (menuToggleBtn && navbarMenu) {
  menuToggleBtn.addEventListener("click", () => {
    const isOpen = navbarMenu.classList.toggle("active");
    menuToggleBtn.classList.toggle("open", isOpen);
    menuToggleBtn.setAttribute("aria-expanded", String(isOpen));
  });

  // Close drawer when a link is tapped
  navbarMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navbarMenu.classList.remove("active");
      menuToggleBtn.classList.remove("open");
      menuToggleBtn.setAttribute("aria-expanded", "false");
    });
  });

  // Close drawer on outside click
  document.addEventListener("click", (e) => {
    if (!navbar.contains(e.target)) {
      navbarMenu.classList.remove("active");
      menuToggleBtn.classList.remove("open");
      menuToggleBtn.setAttribute("aria-expanded", "false");
    }
  });
}


// ── 3. Hero slider ───────────────────────────────────────────
let currentSlide = 0;
let autoplayTimer = null;

function goToSlide(index) {
  // Wrap around
  if (index < 0) index = slides.length - 1;
  if (index >= slides.length) index = 0;

  // Update slides
  slides[currentSlide].classList.remove("active");
  slides[index].classList.add("active");

  // Update dots
  if (dots.length) {
    dots[currentSlide].classList.remove("active");
    dots[currentSlide].setAttribute("aria-selected", "false");
    dots[index].classList.add("active");
    dots[index].setAttribute("aria-selected", "true");
  }

  currentSlide = index;
}

function startAutoplay() {
  stopAutoplay();
  autoplayTimer = setInterval(() => goToSlide(currentSlide + 1), 5000);
}

function stopAutoplay() {
  if (autoplayTimer) {
    clearInterval(autoplayTimer);
    autoplayTimer = null;
  }
}

if (slides.length > 0) {
  // Arrow buttons
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      goToSlide(currentSlide + 1);
      startAutoplay(); // reset timer on manual interaction
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      goToSlide(currentSlide - 1);
      startAutoplay();
    });
  }

  // Dot buttons
  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      goToSlide(i);
      startAutoplay();
    });
  });

  // Keyboard accessibility for slider
  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") goToSlide(currentSlide + 1);
    if (e.key === "ArrowLeft")  goToSlide(currentSlide - 1);
  });

  startAutoplay();
}


// ── 4. Product filter tabs ───────────────────────────────────
if (filterTabs.length > 0 && filterableItems.length > 0) {

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.dataset.filter;

      // Update active tab state
      filterTabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-pressed", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-pressed", "true");

      // Show / hide cards with a fade
      filterableItems.forEach((item) => {
        const match = filter === "all" || item.dataset.category === filter;
        if (match) {
          item.classList.remove("hidden");
        } else {
          item.classList.add("hidden");
        }
      });
    });
  });
}


// ── 5. Product detail — thumbnail switcher ───────────────────
if (galleryMain && galleryThumbs.length > 0) {
  galleryThumbs.forEach((thumb) => {
    thumb.addEventListener("click", () => {
      // Swap main image src & alt
      galleryMain.src = thumb.src;
      galleryMain.alt = thumb.alt;

      // Update active thumb style
      galleryThumbs.forEach((t) => t.classList.remove("active"));
      thumb.classList.add("active");
    });
  });
}


// ── 6. Smooth back-to-top ────────────────────────────────────
if (backToTop) {
  backToTop.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}