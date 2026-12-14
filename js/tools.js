window.addEventListener("load", () => {
  const grid = document.querySelector(".tools-grid");
  if (!grid || typeof gsap === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const totalWidth = grid.scrollWidth;
  if (!totalWidth) return;

  const tween = gsap.to(grid, {
    x: -totalWidth / 2,
    duration: 32,
    ease: "none",
    repeat: -1,
  });

  grid.addEventListener("mouseenter", () => {
    gsap.to(tween, { timeScale: 0.12, duration: 0.5, ease: "power2.out" });
  });

  grid.addEventListener("mouseleave", () => {
    gsap.to(tween, { timeScale: 1, duration: 0.5, ease: "power2.out" });
  });
});
