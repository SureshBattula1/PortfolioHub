(function () {
  const slides = document.querySelectorAll(".slide");
  const total = slides.length;
  let index = 0;

  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const counter = document.getElementById("slideCounter");
  const dotsContainer = document.getElementById("deckDots");
  const viewportBadge = document.getElementById("viewportBadge");

  function updateViewportBadge() {
    const w = window.innerWidth;
    let label = "Desktop";
    if (w < 640) label = "Mobile";
    else if (w < 1024) label = "Laptop / Tablet";
    viewportBadge.textContent = label + " · " + w + "px";
  }

  function goTo(i) {
    index = Math.max(0, Math.min(total - 1, i));
    slides.forEach((s, n) => s.classList.toggle("active", n === index));
    document.querySelectorAll(".deck-dots button").forEach((b, n) => {
      b.classList.toggle("active", n === index);
      b.setAttribute("aria-current", n === index ? "true" : "false");
    });
    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === total - 1;
    counter.textContent = index + 1 + " / " + total;
    const activeBody = slides[index].querySelector(".slide-body");
    if (activeBody) activeBody.scrollTop = 0;
  }

  for (let i = 0; i < total; i++) {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", "Go to slide " + (i + 1));
    dot.addEventListener("click", () => goTo(i));
    dotsContainer.appendChild(dot);
  }

  prevBtn.addEventListener("click", () => goTo(index - 1));
  nextBtn.addEventListener("click", () => goTo(index + 1));

  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") {
      e.preventDefault();
      goTo(index + 1);
    }
    if (e.key === "ArrowLeft" || e.key === "PageUp") {
      e.preventDefault();
      goTo(index - 1);
    }
    if (e.key === "Home") goTo(0);
    if (e.key === "End") goTo(total - 1);
  });

  let touchStartX = 0;
  const viewport = document.querySelector(".slide-viewport");
  viewport.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].screenX;
    },
    { passive: true }
  );
  viewport.addEventListener(
    "touchend",
    (e) => {
      const dx = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(dx) < 50) return;
      if (dx < 0) goTo(index + 1);
      else goTo(index - 1);
    },
    { passive: true }
  );

  window.addEventListener("resize", updateViewportBadge);
  updateViewportBadge();
  goTo(0);
})();