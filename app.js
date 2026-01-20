(() => {
  const header = document.getElementById("rbHeader");
  const burger = document.getElementById("rbBurger");
  const mobile = document.getElementById("rbMobile");

  // Mobile menu toggle
  if (burger && mobile) {
    burger.addEventListener("click", () => {
      const open = burger.getAttribute("aria-expanded") === "true";
      burger.setAttribute("aria-expanded", String(!open));
      mobile.hidden = open;
    });

    mobile.addEventListener("click", (e) => {
      const a = e.target.closest("a");
      if (!a) return;
      mobile.hidden = true;
      burger.setAttribute("aria-expanded", "false");
    });
  }

  // Smooth scroll
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute("href");
    const el = document.querySelector(id);
    if (!el) return;

    e.preventDefault();
    el.scrollIntoView({ behavior: "smooth", block: "start" });

    if (mobile && !mobile.hidden) {
      mobile.hidden = true;
      burger && burger.setAttribute("aria-expanded", "false");
    }
  });

  // Header hide on scroll down, show on scroll up
  let lastY = window.scrollY;
  let ticking = false;

  const onScroll = () => {
    const y = window.scrollY;

    // Don't hide near top
    if (y < 80) {
      header && header.classList.remove("is-hidden");
      lastY = y;
      ticking = false;
      return;
    }

    const goingDown = y > lastY;

    if (header) {
      if (goingDown) header.classList.add("is-hidden");
      else header.classList.remove("is-hidden");
    }

    lastY = y;
    ticking = false;
  };

  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(onScroll);
      ticking = true;
    }
  }, { passive: true });

  // CTA form feedback
  const form = document.getElementById("rbForm");
  const msg = document.getElementById("rbFormMsg");

  if (form && msg) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const topic = (new FormData(form).get("topic") || "").toString().trim();

      if (topic.length < 3) {
        msg.textContent = "Zu schwammig. Schreib dein Hauptthema klarer. Eins.";
        return;
      }

      msg.textContent = `Okay. Hauptthema steht: „${topic}“. Nächster Schritt: 3–5 Unterthemen + 5–10 Keywords festnageln.`;
      form.reset();
    });
  }
})();
