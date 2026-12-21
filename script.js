(function () {
  // Mobile menu toggle
  const mobileBtn = document.querySelector(".mobile-menu");
  const navMenu = document.querySelector(".nav-menu");

  if (mobileBtn && navMenu) {
    mobileBtn.addEventListener("click", () => {
      navMenu.classList.toggle("open");
      mobileBtn.classList.toggle("open");
    });

    // Close menu when clicking a link
    navMenu.querySelectorAll("a").forEach(a => {
      a.addEventListener("click", () => navMenu.classList.remove("open"));
    });
  }

  // Smooth scroll for anchor links (same-page only)
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  // Header shadow on scroll
  const header = document.querySelector("header");
  if (header) {
    window.addEventListener("scroll", () => {
      header.style.boxShadow = window.scrollY > 100
        ? "0 2px 20px rgba(0,0,0,0.1)"
        : "0 2px 10px rgba(0,0,0,0.05)";
    });
  }

  // Contact form handler
  const form = document.querySelector("form#contact-form");
  if (form) {
    const statusEl = document.querySelector("#form-status");
    const FORM_ENDPOINT = ""; // optional: Formspree or your backend endpoint

    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const data = new FormData(form);

      // If no endpoint, show a success message only (static site friendly)
      if (!FORM_ENDPOINT) {
        if (statusEl) statusEl.textContent = "Thank you. We will contact you within 24–48 hours.";
        alert("Thank you for your inquiry. Our team will contact you within 24–48 hours.");
        form.reset();
        return;
      }

      try {
        const res = await fetch(FORM_ENDPOINT, { method: "POST", body: data, headers: { "Accept": "application/json" } });
        if (res.ok) {
          if (statusEl) statusEl.textContent = "Thank you. Your message has been sent.";
          form.reset();
        } else {
          if (statusEl) statusEl.textContent = "Sorry, something went wrong. Please try again.";
        }
      } catch (err) {
        if (statusEl) statusEl.textContent = "Network error. Please try again later.";
      }
    });
  }
})();
