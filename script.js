(() => {
  "use strict";

  /* ---------- Preloader ---------- */
  window.addEventListener("load", () => {
    const preloader = document.getElementById("preloader");
    if (!preloader) return;
    setTimeout(() => preloader.classList.add("hidden"), 500);
  });

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Navbar scroll state ---------- */
  const navbar = document.getElementById("navbar");
  const onScroll = () => {
    if (!navbar) return;
    navbar.classList.toggle("scrolled", window.scrollY > 40);
  };
  document.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  const burger = document.getElementById("burger");
  const navMenu = document.getElementById("navMenu");
  if (burger && navMenu) {
    burger.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      burger.classList.toggle("open", isOpen);
      burger.setAttribute("aria-expanded", String(isOpen));
    });
    navMenu.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        navMenu.classList.remove("open");
        burger.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
      })
    );
  }

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in"));
  }

  /* ---------- Mostrador video rail ---------- */
  const reelCards = document.querySelectorAll(".reel-card");

  function loadAndPlay(card) {
    const frame = card.querySelector(".reel-frame");
    const video = card.querySelector("video");
    if (!frame || !video) return;
    if (!video.src) {
      video.src = card.dataset.video;
    }
    const playPromise = video.play();
    if (playPromise && playPromise.catch) playPromise.catch(() => {});
    frame.classList.add("playing");
  }

  function pauseCard(card) {
    const frame = card.querySelector(".reel-frame");
    const video = card.querySelector("video");
    if (!frame || !video) return;
    video.pause();
    frame.classList.remove("playing");
  }

  reelCards.forEach((card) => {
    const frame = card.querySelector(".reel-frame");
    if (!frame) return;
    frame.style.cursor = "pointer";
    frame.addEventListener("click", () => {
      if (frame.classList.contains("playing")) {
        pauseCard(card);
      } else {
        reelCards.forEach((c) => c !== card && pauseCard(c));
        loadAndPlay(card);
      }
    });
  });

  // Autoplay muted preview when a card is well within view (desktop hover-free browsing)
  if ("IntersectionObserver" in window && reelCards.length) {
    const reelObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const card = entry.target;
          if (!entry.isIntersecting) pauseCard(card);
        });
      },
      { threshold: 0.15 }
    );
    reelCards.forEach((card) => reelObserver.observe(card));
  }

  /* ---------- Farmesa filters ---------- */
  const ffButtons = document.querySelectorAll(".ff-btn");
  const fCards = document.querySelectorAll(".fcard");
  ffButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      ffButtons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      const filter = btn.dataset.filter;
      fCards.forEach((card) => {
        const show = filter === "all" || card.dataset.cat === filter;
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  /* ---------- Contact form -> WhatsApp ---------- */
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("cf-name").value.trim();
      const phone = document.getElementById("cf-phone").value.trim();
      const msg = document.getElementById("cf-msg").value.trim();

      if (!name || !msg) {
        contactForm.reportValidity();
        return;
      }

      let text = `Hola Distribución Silva, soy ${name}.`;
      if (phone) text += ` Mi teléfono: ${phone}.`;
      text += ` ${msg}`;

      const url = `https://wa.me/5493815555555?text=${encodeURIComponent(text)}`;
      window.open(url, "_blank", "noopener");
    });
  }
})();
