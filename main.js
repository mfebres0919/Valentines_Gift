  window.addEventListener("DOMContentLoaded", () => {
    const noBtn = document.querySelector(".btn-2");
    if (!noBtn) return;

    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!canHover) return;

    const SAFE_DISTANCE = 200;  // how close before it runs
    const EDGE_PADDING  = 16;
    const COOLDOWN_MS   = 220;  // helps avoid jitter

    let lastMoveTime = 0;
    let running = false;

    function clamp(n, min, max){ return Math.max(min, Math.min(max, n)); }

    function moveNoButtonSmooth() {
      const now = Date.now();
      if (now - lastMoveTime < COOLDOWN_MS) return;
      lastMoveTime = now;

      // first time it runs: lock its current visual position, then switch to fixed
      if (!running) {
        const r = noBtn.getBoundingClientRect();
        noBtn.classList.add("is-running");
        noBtn.style.left = `${r.left + r.width / 2}px`;
        noBtn.style.top  = `${r.top + r.height / 2}px`;
        running = true;
      }

      const r = noBtn.getBoundingClientRect();

      const maxX = window.innerWidth  - r.width  - EDGE_PADDING;
      const maxY = window.innerHeight - r.height - EDGE_PADDING;

      const x = EDGE_PADDING + Math.random() * Math.max(0, maxX);
      const y = EDGE_PADDING + Math.random() * Math.max(0, maxY);

      noBtn.style.left = `${clamp(x + r.width / 2, EDGE_PADDING, window.innerWidth - EDGE_PADDING)}px`;
      noBtn.style.top  = `${clamp(y + r.height / 2, EDGE_PADDING, window.innerHeight - EDGE_PADDING)}px`;
    }

    document.addEventListener("mousemove", (e) => {
      const r = noBtn.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top  + r.height / 2;

      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);

      if (dist < SAFE_DISTANCE) moveNoButtonSmooth();
    }, { passive: true });

    // backup triggers
    noBtn.addEventListener("mouseenter", moveNoButtonSmooth);
    window.addEventListener("resize", () => { if (running) moveNoButtonSmooth(); });
    window.addEventListener("scroll", () => { if (running) moveNoButtonSmooth(); }, { passive: true });
  });




  //TRANSITIONS CODE 
document.addEventListener("DOMContentLoaded", () => {
  const items = document.querySelectorAll(".fade-on-load");
  if (!items.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const el = entry.target;
      const section = el.closest(".fade-section");

      // Stagger everything inside the section when it hits the screen
      if (section) {
        const group = section.querySelectorAll(".fade-on-load");
        group.forEach((node, i) => {
          node.style.animationDelay = `${i * 120}ms`;
          node.classList.add("in-view");
        });
        group.forEach((node) => io.unobserve(node));
      } else {
        // Single element fallback
        el.style.animationDelay = "0ms";
        el.classList.add("in-view");
        io.unobserve(el);
      }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -10% 0px" });

  items.forEach((el) => io.observe(el));
});
