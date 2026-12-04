(function () {
  const SLIDE_TITLES = [
    "School Management System",
    "What is BigBridz?",
    "Why schools need this",
    "How the system works",
    "What the product covers",
    "Student journey",
    "Homework & assignments",
    "Student groups",
    "Attendance & timetable",
    "Holidays, events & leaves",
    "Communications",
    "Fees & finance",
    "Exams & progress cards",
    "Transport, library & ID",
    "Security & roles",
    "Capability list",
    "Live demo script",
    "Thank you",
  ];

  const slides = document.querySelectorAll(".slide");
  const total = slides.length;
  let index = 0;

  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const mPrevBtn = document.getElementById("mPrevBtn");
  const mNextBtn = document.getElementById("mNextBtn");
  const counter = document.getElementById("slideCounter");
  const mCounter = document.getElementById("mCounter");
  const dotsContainer = document.getElementById("deckDots");
  const toolbarTitle = document.getElementById("toolbarTitle");
  const slideMenu = document.getElementById("slideMenu");
  const slideMenuList = document.getElementById("slideMenuList");
  const menuBtn = document.getElementById("menuBtn");
  const mMenuBtn = document.getElementById("mMenuBtn");
  const closeMenuBtn = document.getElementById("closeMenuBtn");
  const menuBackdrop = document.getElementById("menuBackdrop");
  const fullscreenBtn = document.getElementById("fullscreenBtn");

  function setMenuOpen(open) {
    slideMenu.classList.toggle("open", open);
    slideMenu.setAttribute("aria-hidden", open ? "false" : "true");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBackdrop.hidden = !open;
    document.body.classList.toggle("menu-open", open);
  }

  function goTo(i) {
    index = Math.max(0, Math.min(total - 1, i));
    slides.forEach((s, n) => s.classList.toggle("active", n === index));
    document.querySelectorAll(".deck-dots button").forEach((b, n) => {
      b.classList.toggle("active", n === index);
      b.setAttribute("aria-current", n === index ? "true" : "false");
    });
    document.querySelectorAll(".slide-menu-list button").forEach((b, n) => {
      b.classList.toggle("active", n === index);
    });

    const label = index + 1 + " / " + total;
    counter.textContent = label;
    mCounter.textContent = label;
    toolbarTitle.textContent = SLIDE_TITLES[index] || "BigBridz Demo";

    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === total - 1;
    mPrevBtn.disabled = index === 0;
    mNextBtn.disabled = index === total - 1;

    const activeBody = slides[index].querySelector(".slide-body");
    if (activeBody) activeBody.scrollTop = 0;
    setMenuOpen(false);
  }

  for (let i = 0; i < total; i++) {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", "Go to slide " + (i + 1));
    dot.addEventListener("click", () => goTo(i));
    dotsContainer.appendChild(dot);

    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.innerHTML = "<span class='sn'>" + (i + 1) + "</span> " + (SLIDE_TITLES[i] || "Slide " + (i + 1));
    btn.addEventListener("click", () => goTo(i));
    li.appendChild(btn);
    slideMenuList.appendChild(li);
  }

  prevBtn.addEventListener("click", () => goTo(index - 1));
  nextBtn.addEventListener("click", () => goTo(index + 1));
  mPrevBtn.addEventListener("click", () => goTo(index - 1));
  mNextBtn.addEventListener("click", () => goTo(index + 1));
  menuBtn.addEventListener("click", () => setMenuOpen(!slideMenu.classList.contains("open")));
  mMenuBtn.addEventListener("click", () => setMenuOpen(true));
  closeMenuBtn.addEventListener("click", () => setMenuOpen(false));
  menuBackdrop.addEventListener("click", () => setMenuOpen(false));

  fullscreenBtn.addEventListener("click", async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (_) {
      /* unsupported */
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenuOpen(false);
    if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") {
      if (e.target.closest(".slide-menu")) return;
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
      if (slideMenu.classList.contains("open")) return;
      const dx = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(dx) < 50) return;
      if (dx < 0) goTo(index + 1);
      else goTo(index - 1);
    },
    { passive: true }
  );

  goTo(0);
})();