/**
 * FARHAN SAEED PORTFOLIO — MAIN SCRIPT
 * Sections: Loader, Cursor, Lenis, Navigation, Hero, About Reveal,
 * Skills 3D Flip, Projects, Experience, Education, Services, Contact
 */

document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const loader = document.getElementById("loader");

  // Guard in case CDN scripts fail to load
  if (typeof gsap === "undefined") {
    document.body.classList.add("no-gsap");
    if (loader) loader.style.display = "none";
    document.body.style.overflow = "auto";
    initNavigation();
    initContactForm();
    initCardFlipFallback();
    return;
  }

  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

  // ─── Smooth Scroll (Lenis) ───────────────────────────────────────────────
  let lenis = null;
  if (typeof Lenis !== "undefined" && !prefersReducedMotion) {
    lenis = new Lenis({ lerp: 0.08, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // ─── Custom Cursor (Fine-Pointer Desktop Only) ───────────────────────────
  const isFinePointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)",
  ).matches;
  const dot = document.querySelector(".cursor-dot");
  const circle = document.querySelector(".cursor-circle");

  if (isFinePointer && !prefersReducedMotion && dot && circle) {
    document.body.classList.add("custom-cursor-ready");
    gsap.set([dot, circle], { xPercent: -50, yPercent: -50 });

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const mouse = { x: pos.x, y: pos.y };
    const speed = 0.22;
    const xSet = gsap.quickSetter(circle, "x", "px");
    const ySet = gsap.quickSetter(circle, "y", "px");

    window.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      gsap.to(dot, { duration: 0.08, x: e.clientX, y: e.clientY });
    });

    gsap.ticker.add(() => {
      const dt = 1 - Math.pow(1 - speed, gsap.ticker.deltaRatio());
      pos.x += (mouse.x - pos.x) * dt;
      pos.y += (mouse.y - pos.y) * dt;
      xSet(pos.x);
      ySet(pos.y);
    });

    document
      .querySelectorAll(
        "a, button, .service-card, .tool-item, .project-card, .project-featured-card, .skill-cat-card, .card",
      )
      .forEach((el) => {
        el.addEventListener("mouseenter", () =>
          circle.classList.add("hovered"),
        );
        el.addEventListener("mouseleave", () =>
          circle.classList.remove("hovered"),
        );
      });
  }

  // ─── Initial Hero States (Only When Animating) ───────────────────────────
  if (!prefersReducedMotion) {
    gsap.set(
      [
        ".hero-eyebrow",
        ".hero-role-bar",
        ".hero-desc",
        ".hero-terminal",
        ".hero-cta",
        ".hero-stats",
      ],
      { opacity: 0, y: 24 },
    );
    gsap.set(".title-line", { opacity: 0, y: "100%" });
    gsap.set(".hero-visual .main-img", { opacity: 0, scale: 0.94 });
    gsap.set(".hero-floating-badge", { opacity: 0, y: 16 });
  }

  // ─── LOADER ──────────────────────────────────────────────────────────────
  if (prefersReducedMotion) {
    if (loader) loader.style.display = "none";
    document.body.style.overflow = "auto";
  } else if (loader) {
    const loaderNum = document.getElementById("loader-num");
    const words = document.querySelectorAll(".loader-word");
    const loaderLine = document.querySelector(".loader-line");
    const loaderCounter = document.querySelector(".loader-counter");
    const loaderLineWrap = document.querySelector(".loader-line-wrap");

    document.body.style.overflowY = "hidden";

    gsap.to(
      { val: 0 },
      {
        val: 100,
        duration: 1.35,
        ease: "power1.inOut",
        onUpdate() {
          if (loaderNum) {
            loaderNum.textContent = Math.round(this.targets()[0].val);
          }
        },
      },
    );

    const loaderTl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflowY = "";
        initHeroAnimation();
        ScrollTrigger.refresh();
      },
    });

    loaderTl
      .to(
        loaderLine,
        { width: "100%", duration: 1.35, ease: "power1.inOut" },
        0,
      )
      .to(loaderCounter, { opacity: 1, duration: 0.3 }, 0)
      .to(
        words,
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.14,
          ease: "power3.out",
        },
        0.15,
      )
      .to(
        [loaderLineWrap, loaderCounter],
        { opacity: 0, duration: 0.25, ease: "power2.inOut" },
        1.35,
      )
      .set([loaderLineWrap, loaderCounter], { display: "none" })
      .to(
        words[0],
        { y: "-110%", opacity: 0, duration: 0.45, ease: "power2.in" },
        "+=0.05",
      )
      .to(
        words[2],
        { y: "110%", opacity: 0, duration: 0.45, ease: "power2.in" },
        "<",
      )
      .to(
        words[1],
        { scale: 18, opacity: 0, duration: 0.55, ease: "power2.in" },
        "-=0.22",
      )
      .to(loader, { opacity: 0, duration: 0.25, pointerEvents: "none" }, "-=0.1")
      .set(loader, { display: "none" });
  } else {
    initHeroAnimation();
  }

  function initHeroAnimation() {
    const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
    heroTl
      .to(".hero-eyebrow", { opacity: 1, y: 0, duration: 0.45 })
      .to(
        ".title-line",
        { opacity: 1, y: 0, duration: 0.65, stagger: 0.1 },
        "-=0.2",
      )
      .to(".hero-role-bar", { opacity: 1, y: 0, duration: 0.45 }, "-=0.35")
      .to(".hero-desc", { opacity: 1, y: 0, duration: 0.45 }, "-=0.3")
      .to(".hero-terminal", { opacity: 1, y: 0, duration: 0.45 }, "-=0.3")
      .to(".hero-cta", { opacity: 1, y: 0, duration: 0.45 }, "-=0.25")
      .to(".hero-stats", { opacity: 1, y: 0, duration: 0.45 }, "-=0.25")
      .to(
        ".hero-visual .main-img",
        { opacity: 1, scale: 1, duration: 0.7 },
        "-=0.55",
      )
      .to(
        ".hero-floating-badge",
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.12 },
        "-=0.4",
      );
  }

  // ─── NAVIGATION & SMOOTH ANCHOR SCROLLING ────────────────────────────────
  initNavigation(lenis);

  // ─── ABOUT TEXT CLIP-PATH REVEAL ─────────────────────────────────────────
  gsap.utils.toArray(".reveal-text").forEach((el) => {
    const lines = [
      { text: "Building practical", class: "line-white" },
      { text: "Python backends", class: "line-accent" },
      { text: "and data apps.", class: "line-white" },
    ];

    el.innerHTML = "";
    lines.forEach((line) => {
      const span = document.createElement("span");
      span.className = line.class;
      span.setAttribute("data-text", line.text);
      span.textContent = line.text;
      gsap.set(span, {
        "--clip-value": prefersReducedMotion ? "0%" : "100%",
      });
      el.appendChild(span);
    });

    if (!prefersReducedMotion) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          end: "bottom 48%",
          scrub: true,
        },
      });

      el.querySelectorAll("span").forEach((span) => {
        tl.to(span, { "--clip-value": "0%", ease: "none" }, ">");
      });
    }
  });

  // ─── SKILLS 3D FLIP CARDS (Desktop >= 1000px) ─────────────────────────────
  if (!prefersReducedMotion) {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1000px)", () => {
      const cardsWrapper = document.querySelector(".card-container");
      const cardElements = document.querySelectorAll(".card");
      if (!cardsWrapper || !cardElements.length) return;

      const masterTl = gsap.timeline({
        scrollTrigger: {
          trigger: ".skills-section",
          start: "top top",
          end: `+=${window.innerHeight * 1.6}px`,
          pin: true,
          pinSpacing: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });

      masterTl
        .to(cardsWrapper, { width: "94%", duration: 1 })
        .to(cardsWrapper, { gap: 24, duration: 1 }, "+=0.15")
        .to("#card-1", { x: -16, duration: 1 }, "<")
        .to("#card-3", { x: 16, duration: 1 }, "<")
        .to(cardElements, { borderRadius: "20px", duration: 1 }, "<")
        .to(
          ".card",
          {
            rotationY: 180,
            duration: 1.4,
            ease: "power2.inOut",
            stagger: 0.12,
            transformOrigin: "center center",
          },
          "+=0.15",
        )
        .to(
          ["#card-1", "#card-3"],
          {
            y: 16,
            rotationZ: (i) => (i === 0 ? -3.5 : 3.5),
            duration: 1.4,
            ease: "power2.inOut",
          },
          "<",
        );

      return () => masterTl.kill();
    });

    // ─── SERVICES MARQUEE CROSS-SCROLL ─────────────────────────────────────
    ScrollTrigger.create({
      trigger: ".services-section",
      start: "top 90%",
      end: "bottom 10%",
      scrub: 1.4,
      onUpdate: (self) => {
        const p = self.progress;
        gsap.set(".row-left", { x: `${0 - p * 35}%` });
        gsap.set(".row-right", { x: `${-30 + p * 35}%` });
      },
    });

    // ─── SECTION ENTRANCE REVEALS ──────────────────────────────────────────
    const revealGroups = [
      { selector: ".skill-cat-card", trigger: ".skills-categories-grid" },
      { selector: ".project-featured-card", trigger: ".project-featured-card" },
      { selector: ".project-card", trigger: ".projects-grid" },
      { selector: ".experience-card", trigger: ".experience-section" },
      { selector: ".edu-card, .training-panel", trigger: ".education-grid" },
      { selector: ".service-card", trigger: ".services-grid" },
    ];

    revealGroups.forEach(({ selector, trigger }) => {
      const targets = document.querySelectorAll(selector);
      if (!targets.length) return;

      gsap.from(targets, {
        opacity: 0,
        y: 32,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger,
          start: "top 85%",
          once: true,
        },
      });
    });
  }

  // ─── CONTACT FORM & CLIPBOARD ────────────────────────────────────────────
  initContactForm();
  initCardFlipFallback();

  window.addEventListener("load", () => ScrollTrigger.refresh());
});

function initCardFlipFallback() {
  document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("click", () => {
      if (window.matchMedia("(max-width: 999px)").matches) return;
      if (typeof gsap !== "undefined" && !document.body.classList.contains("no-gsap")) {
        const current = Number(gsap.getProperty(card, "rotationY")) || 0;
        gsap.to(card, {
          rotationY: current > 90 ? 0 : 180,
          duration: 0.65,
          ease: "power2.inOut",
        });
      } else {
        card.classList.toggle("is-flipped");
      }
    });
  });
}

function initNavigation(lenis = null) {
  const menuIcon = document.getElementById("menuIcon");
  const navSlideout = document.getElementById("navSlideout");

  if (menuIcon && navSlideout) {
    const closeMenu = () => {
      menuIcon.classList.remove("open");
      navSlideout.classList.remove("open");
      menuIcon.setAttribute("aria-expanded", "false");
    };

    menuIcon.addEventListener("click", () => {
      const isOpen = navSlideout.classList.toggle("open");
      menuIcon.classList.toggle("open", isOpen);
      menuIcon.setAttribute("aria-expanded", String(isOpen));
    });

    document.querySelectorAll(".slideout-link").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && navSlideout.classList.contains("open")) {
        closeMenu();
      }
    });
  }

  // Smooth scrolling for all internal hash links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const id = anchor.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;

      e.preventDefault();
      if (lenis) {
        lenis.scrollTo(target, { offset: -70 });
      } else if (typeof gsap !== "undefined") {
        gsap.to(window, {
          duration: 0.85,
          scrollTo: { y: target, offsetY: 70 },
          ease: "power3.out",
        });
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
}

function initContactForm() {
  const form = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");
  const copyBtn = document.getElementById("copyEmailBtn");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("contactName")?.value.trim() || "";
      const email = document.getElementById("contactEmail")?.value.trim() || "";
      const subject =
        document.getElementById("contactSubject")?.value.trim() ||
        "Portfolio Inquiry";
      const message =
        document.getElementById("contactMessage")?.value.trim() || "";

      if (!name || !email || !message) {
        if (feedback) {
          feedback.textContent =
            "Please enter your name, email address, and message.";
          feedback.classList.add("error");
        }
        return;
      }

      const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
      const mailtoUrl = `mailto:farhansaeedweb@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      if (feedback) {
        feedback.classList.remove("error");
        feedback.textContent =
          "Opening your default email client with your message pre-filled...";
      }
      window.location.href = mailtoUrl;
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const emailAddress = "farhansaeedweb@gmail.com";
      try {
        await navigator.clipboard.writeText(emailAddress);
        if (feedback) {
          feedback.classList.remove("error");
          feedback.textContent = `Copied ${emailAddress} to clipboard.`;
        }
      } catch {
        if (feedback) {
          feedback.classList.remove("error");
          feedback.textContent = `Email: ${emailAddress}`;
        }
      }
    });
  }
}
