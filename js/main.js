/* ==========================================================================
   MinTay Events — main.js
   Vanilla JS: nav toggle, sticky header, scroll reveal, image fallback,
   gallery lightbox, testimonial carousel. No dependencies.
   ========================================================================== */
(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Sticky header state ---------- */
  var header = document.getElementById("site-header");
  function updateHeaderState() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 40);
  }
  updateHeaderState();
  window.addEventListener("scroll", updateHeaderState, { passive: true });

  /* ---------- Mobile nav toggle ---------- */
  var navToggle = document.getElementById("nav-toggle");
  var primaryNav = document.getElementById("primary-nav");

  function closeNav() {
    if (!navToggle || !primaryNav) return;
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
    primaryNav.classList.remove("is-open");
  }

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", function () {
      var isOpen = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Open menu" : "Close menu");
      primaryNav.classList.toggle("is-open", !isOpen);
    });

    primaryNav.querySelectorAll(".nav-link").forEach(function (link) {
      link.addEventListener("click", closeNav);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeNav();
    });
  }

  /* ---------- Smooth scroll w/ header offset (data-scroll links) ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
      var id = link.getAttribute("href");
      if (!id || id === "#") return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var headerEl = document.getElementById("site-header");
      var offset = headerEl ? headerEl.offsetHeight : 0;
      var top = target.getBoundingClientRect().top + window.scrollY - offset + 1;
      window.scrollTo({ top: top, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  });

  /* ---------- Image fallback: missing photos degrade to styled frames ---------- */
  document.querySelectorAll(".media-frame img").forEach(function (img) {
    function markFallback() {
      var frame = img.closest(".media-frame");
      if (frame) frame.classList.add("is-fallback");
    }
    img.addEventListener("img:error", markFallback);
    img.addEventListener("error", markFallback);
    if (img.complete && img.naturalWidth === 0) markFallback();
  });

  /* ---------- Scroll reveal via IntersectionObserver ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Gallery lightbox ---------- */
  var galleryItems = Array.prototype.slice.call(document.querySelectorAll(".gallery__item"));
  var lightbox = document.getElementById("lightbox");
  var lightboxFigure = document.getElementById("lightbox-figure");
  var lightboxImg = document.getElementById("lightbox-img");
  var lightboxCaption = document.getElementById("lightbox-caption");
  var lightboxClose = document.getElementById("lightbox-close");
  var lightboxPrev = document.getElementById("lightbox-prev");
  var lightboxNext = document.getElementById("lightbox-next");
  var currentIndex = 0;
  var lastFocusedEl = null;

  function openLightbox(index) {
    if (!lightbox || !galleryItems.length) return;
    currentIndex = (index + galleryItems.length) % galleryItems.length;
    var item = galleryItems[currentIndex];
    var img = item.querySelector("img");
    var caption = item.getAttribute("data-caption") || "";
    var isFallback = item.classList.contains("is-fallback");

    lightboxImg.src = img.getAttribute("src");
    lightboxImg.alt = img.getAttribute("alt") || "";
    lightboxCaption.textContent = caption;
    if (lightboxFigure) lightboxFigure.classList.toggle("is-fallback", isFallback);

    lastFocusedEl = document.activeElement;
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    lightboxImg.src = "";
    if (lastFocusedEl) lastFocusedEl.focus();
  }

  galleryItems.forEach(function (item, index) {
    var trigger = item.querySelector(".gallery__trigger");
    if (trigger) {
      trigger.addEventListener("click", function () { openLightbox(index); });
    }
  });

  if (lightboxImg) {
    lightboxImg.addEventListener("error", function () {
      if (lightboxFigure) lightboxFigure.classList.add("is-fallback");
    });
  }

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener("click", function () { openLightbox(currentIndex - 1); });
  if (lightboxNext) lightboxNext.addEventListener("click", function () { openLightbox(currentIndex + 1); });

  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", function (e) {
      if (!lightbox.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") openLightbox(currentIndex + 1);
      if (e.key === "ArrowLeft") openLightbox(currentIndex - 1);
    });
  }

  /* ---------- Testimonial carousel ---------- */
  var track = document.getElementById("carousel-track");
  var slides = track ? Array.prototype.slice.call(track.querySelectorAll(".carousel__slide")) : [];
  var dotsWrap = document.getElementById("carousel-dots");
  var prevBtn = document.getElementById("carousel-prev");
  var nextBtn = document.getElementById("carousel-next");
  var carouselEl = document.getElementById("carousel");
  var slideIndex = 0;
  var autoplayTimer = null;
  var AUTOPLAY_MS = 7000;

  function renderDots() {
    if (!dotsWrap) return;
    dotsWrap.innerHTML = "";
    slides.forEach(function (_, i) {
      var dot = document.createElement("button");
      dot.type = "button";
      dot.className = "carousel__dot" + (i === slideIndex ? " is-active" : "");
      dot.setAttribute("role", "tab");
      dot.setAttribute("aria-label", "Show testimonial " + (i + 1));
      dot.addEventListener("click", function () { goToSlide(i); resetAutoplay(); });
      dotsWrap.appendChild(dot);
    });
  }

  function goToSlide(index) {
    if (!slides.length) return;
    slideIndex = (index + slides.length) % slides.length;
    slides.forEach(function (slide, i) {
      var active = i === slideIndex;
      slide.classList.toggle("is-active", active);
      slide.setAttribute("aria-hidden", String(!active));
    });
    if (dotsWrap) {
      Array.prototype.forEach.call(dotsWrap.children, function (dot, i) {
        dot.classList.toggle("is-active", i === slideIndex);
      });
    }
  }

  function startAutoplay() {
    if (prefersReducedMotion || slides.length < 2) return;
    stopAutoplay();
    autoplayTimer = window.setInterval(function () { goToSlide(slideIndex + 1); }, AUTOPLAY_MS);
  }
  function stopAutoplay() {
    if (autoplayTimer) window.clearInterval(autoplayTimer);
  }
  function resetAutoplay() { stopAutoplay(); startAutoplay(); }

  if (slides.length) {
    goToSlide(0);
    renderDots();
    startAutoplay();

    if (prevBtn) prevBtn.addEventListener("click", function () { goToSlide(slideIndex - 1); resetAutoplay(); });
    if (nextBtn) nextBtn.addEventListener("click", function () { goToSlide(slideIndex + 1); resetAutoplay(); });

    if (carouselEl) {
      carouselEl.addEventListener("mouseenter", stopAutoplay);
      carouselEl.addEventListener("mouseleave", startAutoplay);
      carouselEl.addEventListener("focusin", stopAutoplay);
      carouselEl.addEventListener("focusout", startAutoplay);
    }
  }

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
