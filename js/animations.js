/* ============================================================
   SANKI MUSIC — ANIMATION LAYER (shared by every page)
   Marquee ticker, scroll-reveal slide/fade with stagger,
   hero mouse-glow parallax, scroll progress bar.
   Progressive enhancement: if this file fails to load,
   all content stays visible (CSS entrance animations settle
   on their own). Respects prefers-reduced-motion.
   ============================================================ */
(() => {
  "use strict";

  document.documentElement.classList.add("anim-js");

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  function init() {
    addTicker();
    addProgressBar();
    initReveal();
    initHeroGlow();
  }

  /* ---------- 1. Sliding marquee ticker after the hero ---------- */
  function addTicker() {
    if (document.querySelector(".anim-ticker")) return;

    const hero = document.querySelector(
      ".ts-hero, .hero, .about-hero, .journey-hero"
    );
    const main = document.querySelector("main");
    if (!hero && !main) return;

    const phrase =
      "<span>TERA <b>SANKI</b> <i>✦</i> SANKI MUSIC <i>✦</i> " +
      "GURDASPUR · PUNJAB <i>✦</i> NO SHORTCUTS <i>✦</i></span>";
    const half = phrase.repeat(4);

    const ticker = document.createElement("div");
    ticker.className = "anim-ticker";
    ticker.setAttribute("aria-hidden", "true");
    ticker.innerHTML =
      '<div class="anim-ticker-track">' + half + half + "</div>";

    if (hero && hero.parentNode) {
      hero.parentNode.insertBefore(ticker, hero.nextSibling);
    } else {
      main.insertBefore(ticker, main.firstChild);
    }
  }

  /* ---------- 2. Scroll progress bar (homepage already has one) ---------- */
  function addProgressBar() {
    if (document.getElementById("tsProgress")) return;
    if (document.querySelector(".anim-progress")) return;

    const bar = document.createElement("div");
    bar.className = "anim-progress";
    bar.setAttribute("aria-hidden", "true");
    document.body.appendChild(bar);

    let ticking = false;
    const update = () => {
      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
      bar.style.width = pct + "%";
      ticking = false;
    };
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(update);
        }
      },
      { passive: true }
    );
    update();
  }

  /* ---------- 3. Scroll-reveal: slide + fade, staggered ---------- */
  function initReveal() {
    const selectors = [
      ".section",
      ".card",
      ".notice",
      ".upcoming",
      ".ts-release",
      ".about-section",
      ".about-genre",
      ".about-fact",
      ".about-highlight",
      ".about-identity",
      ".about-closing",
      ".journey-section",
      ".journey-card",
      ".journey-quote",
      ".journey-artist",
      ".journey-final",
      ".timeline-item",
      ".cine-section",
      ".gallery-section"
    ].join(",");

    const items = Array.from(document.querySelectorAll(selectors)).filter(
      el =>
        !el.classList.contains("ts-reveal") &&
        !el.classList.contains("gallery-item") &&
        !el.closest(".hero, .ts-hero, .about-hero, .journey-hero")
    );
    if (!items.length) return;

    /* Alternate slide direction for card-like items, stagger
       siblings that share a parent. */
    const siblingCount = new Map();
    items.forEach(el => {
      const parent = el.parentElement || document.body;
      const index = siblingCount.get(parent) || 0;
      siblingCount.set(parent, index + 1);

      el.classList.add("anim-reveal");
      if (
        el.matches(".card, .ts-release, .about-genre, .journey-card, .about-fact")
      ) {
        el.classList.add(index % 2 ? "anim-from-right" : "anim-from-left");
      }
      el.style.transitionDelay = Math.min(index, 5) * 110 + "ms";
    });

    const reveal = el => {
      el.classList.add("anim-in");
      const delay = parseFloat(el.style.transitionDelay) || 0;
      window.setTimeout(() => {
        el.style.transitionDelay = "0ms";
        el.classList.add("anim-done");
      }, 1000 + delay);
    };

    if (reducedMotion || !("IntersectionObserver" in window)) {
      items.forEach(reveal);
      return;
    }

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            reveal(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    items.forEach(el => observer.observe(el));

    /* Safety net: anything already on screen must never stay hidden,
       even if the observer somehow misses it. Below-fold items keep
       waiting for their scroll moment. */
    window.setTimeout(() => {
      items.forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight) {
          reveal(el);
          observer.unobserve(el);
        }
      });
    }, 3500);
  }

  /* ---------- 4. Hero glow follows the mouse (fine pointers) ---------- */
  function initHeroGlow() {
    if (reducedMotion) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const heroes = document.querySelectorAll(
      ".hero, .ts-hero, .about-hero, .journey-hero"
    );

    heroes.forEach(hero => {
      let ticking = false;
      hero.addEventListener(
        "mousemove",
        event => {
          if (ticking) return;
          ticking = true;
          window.requestAnimationFrame(() => {
            const rect = hero.getBoundingClientRect();
            const x = ((event.clientX - rect.left) / rect.width - 0.5) * 46;
            const y = ((event.clientY - rect.top) / rect.height - 0.5) * 30;
            hero.style.setProperty("--mx", x.toFixed(1) + "px");
            hero.style.setProperty("--my", y.toFixed(1) + "px");
            ticking = false;
          });
        },
        { passive: true }
      );
      hero.addEventListener("mouseleave", () => {
        hero.style.setProperty("--mx", "0px");
        hero.style.setProperty("--my", "0px");
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
