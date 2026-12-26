document.getElementById("year").textContent = new Date().getFullYear();

const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
const revealTargets = document.querySelectorAll(
  ".section-heading, .product-card, .comparison-wrap, .drivers-block, .model-card, .team-grid"
);

if (!motionPreference.matches && "IntersectionObserver" in window) {
  document.body.classList.add("motion-ready");

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

  revealTargets.forEach((target) => revealObserver.observe(target));
}

const canvas = document.querySelector(".hero-field");
const context = canvas?.getContext("2d");

if (canvas && context && !motionPreference.matches) {
  const hero = canvas.closest(".hero");
  const pointer = { x: -1000, y: -1000 };
  let particles = [];
  let frame = 0;
  let width = 0;
  let height = 0;
  const spacing = 30;

  const resizeCanvas = () => {
    const bounds = hero.getBoundingClientRect();
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    width = bounds.width + window.innerWidth * 0.14;
    height = bounds.height;
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    particles = [];

    for (let y = 14; y < height; y += spacing) {
      for (let x = 12; x < width; x += spacing) {
        particles.push({ x, y, phase: Math.random() * Math.PI * 2 });
      }
    }
  };

  const drawField = () => {
    context.clearRect(0, 0, width, height);
    const time = frame * 0.012;

    particles.forEach((particle) => {
      const dx = particle.x - pointer.x;
      const dy = particle.y - pointer.y;
      const distance = Math.hypot(dx, dy);
      const influence = Math.max(0, 1 - distance / 190);
      const wave = (Math.sin(time + particle.phase + particle.x * 0.009) + 1) / 2;
      const radius = 0.7 + wave * 1.05 + influence * 1.8;
      const alpha = 0.12 + wave * 0.22 + influence * 0.48;

      context.beginPath();
      context.arc(particle.x, particle.y, radius, 0, Math.PI * 2);
      context.fillStyle = `rgba(168, 213, 184, ${alpha})`;
      context.fill();

      if (influence > 0.08) {
        context.beginPath();
        context.moveTo(particle.x, particle.y);
        context.lineTo(pointer.x, pointer.y);
        context.strokeStyle = `rgba(168, 213, 184, ${influence * 0.12})`;
        context.stroke();
      }
    });

    frame += 1;
    window.requestAnimationFrame(drawField);
  };

  hero.addEventListener("pointermove", (event) => {
    const bounds = canvas.getBoundingClientRect();
    pointer.x = event.clientX - bounds.left;
    pointer.y = event.clientY - bounds.top;
  });
  hero.addEventListener("pointerleave", () => {
    pointer.x = -1000;
    pointer.y = -1000;
  });
  window.addEventListener("resize", resizeCanvas, { passive: true });
  resizeCanvas();
  window.requestAnimationFrame(drawField);
}
