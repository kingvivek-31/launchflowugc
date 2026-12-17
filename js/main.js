/* ==========================================================================
   LaunchFlow — Vanilla JavaScript
   Handles: scroll progress bar, scroll-triggered reveal animations,
   sticky header elevation, mobile nav toggle, portfolio creator filters,
   lazy video loading, and smooth FAQ accordions.
   ========================================================================== */

document.documentElement.classList.add("js-enabled");

document.addEventListener("DOMContentLoaded", function () {
  initScrollEffects();
  initScrollReveals();
  initMobileNav();
  initPortfolioFilters();
  initLazyVideos();
  initFaqAccordion();
});

/* --------------------------------------------------------------------------
   1. Scroll Progress Bar & Sticky Header Shadow
   -------------------------------------------------------------------------- */
function initScrollEffects() {
  var progressBar = document.querySelector("[data-scroll-progress]");
  var header = document.querySelector(".site-header");
  if (!progressBar && !header) return;

  var ticking = false;

  function updateOnScroll() {
    var scrollTop = window.scrollY || document.documentElement.scrollTop;
    if (header) {
      header.classList.toggle("is-scrolled", scrollTop > 12);
    }
    if (progressBar) {
      var docHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      var pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      progressBar.style.width = pct.toFixed(2) + "%";
    }
    ticking = false;
  }

  window.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        window.requestAnimationFrame(updateOnScroll);
        ticking = true;
      }
    },
    { passive: true }
  );

  updateOnScroll();
}

/* --------------------------------------------------------------------------
   2. Scroll-Triggered Staggered Reveal Animations
   -------------------------------------------------------------------------- */
function initScrollReveals() {
  var elements = document.querySelectorAll("[data-reveal]");
  if (!elements.length) return;

  var prefersReduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReduced || !("IntersectionObserver" in window)) {
    elements.forEach(function (el) {
      el.classList.add("is-visible");
    });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  elements.forEach(function (el) {
    observer.observe(el);
  });
}

/* --------------------------------------------------------------------------
   3. Mobile Navigation Toggle
   -------------------------------------------------------------------------- */
function initMobileNav() {
  var toggle = document.querySelector("[data-nav-toggle]");
  var nav = document.querySelector("[data-site-nav]");
  if (!toggle || !nav) return;

  function closeNav() {
    toggle.setAttribute("aria-expanded", "false");
    nav.classList.remove("is-open");
  }

  toggle.addEventListener("click", function () {
    var expanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!expanded));
    nav.classList.toggle("is-open", !expanded);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      closeNav();
      toggle.focus();
    }
  });

  document.addEventListener("click", function (event) {
    if (
      nav.classList.contains("is-open") &&
      !nav.contains(event.target) &&
      !toggle.contains(event.target)
    ) {
      closeNav();
    }
  });
}

/* --------------------------------------------------------------------------
   4. Portfolio Creator Filter Tabs
   -------------------------------------------------------------------------- */
function initPortfolioFilters() {
  var filterButtons = document.querySelectorAll("[data-filter]");
  var creatorGroups = document.querySelectorAll("[data-creator-group]");
  if (!filterButtons.length || !creatorGroups.length) return;

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var selected = button.getAttribute("data-filter");

      filterButtons.forEach(function (btn) {
        var isActive = btn === button;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
      });

      creatorGroups.forEach(function (group) {
        var groupId = group.getAttribute("data-creator-group");
        var shouldShow = selected === "all" || groupId === selected;
        group.hidden = !shouldShow;

        if (shouldShow) {
          group.querySelectorAll("[data-reveal]").forEach(function (el) {
            el.classList.add("is-visible");
          });
        } else {
          group.querySelectorAll("video").forEach(function (video) {
            if (!video.paused) {
              video.pause();
            }
          });
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   5. Lazy-load Portfolio Videos via IntersectionObserver
   -------------------------------------------------------------------------- */
function initLazyVideos() {
  var lazyVideos = document.querySelectorAll("video[data-lazy-video]");
  if (!lazyVideos.length) return;

  function loadVideo(video) {
    if (video.dataset.loaded === "true") return;
    var sources = video.querySelectorAll("source[data-src]");
    sources.forEach(function (source) {
      source.src = source.getAttribute("data-src");
      source.removeAttribute("data-src");
    });
    video.load();
    video.dataset.loaded = "true";
  }

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            loadVideo(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "220px 0px" }
    );

    lazyVideos.forEach(function (video) {
      observer.observe(video);
    });
  } else {
    lazyVideos.forEach(loadVideo);
  }
}

/* --------------------------------------------------------------------------
   6. Smooth Accessible FAQ Accordion
   -------------------------------------------------------------------------- */
function initFaqAccordion() {
  var triggers = document.querySelectorAll("[data-faq-trigger]");
  if (!triggers.length) return;

  triggers.forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      var item = trigger.closest(".faq-item");
      var isExpanded = trigger.getAttribute("aria-expanded") === "true";
      if (!item) return;

      trigger.setAttribute("aria-expanded", String(!isExpanded));
      item.classList.toggle("is-open", !isExpanded);
    });
  });
}
