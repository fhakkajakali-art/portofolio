/**
 * Editorial Portfolio — Vanilla JS (Statis tanpa database)
 */

document.addEventListener("DOMContentLoaded", () => {
  initSlideObserver();
  initDocModal();
  initImageLightbox();
  initCopyEmail();
  initStaticContactForm();
  setYear();
});

function initSlideObserver() {
  const slides = document.querySelectorAll("main section.slide[id]");
  const navLinks = document.querySelectorAll(".fnav-link");

  if (!slides.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      });
    },
    { threshold: 0.45 }
  );

  slides.forEach((slide) => observer.observe(slide));
}

function initDocModal() {
  const modal = document.getElementById("doc-modal");
  const openBtn = document.getElementById("open-doc-btn");
  const closeBtn = document.getElementById("close-doc-btn");
  const backdrop = modal?.querySelector("[data-close-modal]");
  const tabs = modal?.querySelectorAll(".doc-tab") || [];
  const panels = modal?.querySelectorAll(".doc-panel") || [];

  if (!modal || !openBtn) return;

  const openModal = () => {
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn?.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
    openBtn.focus();
  };

  openBtn.addEventListener("click", openModal);
  closeBtn?.addEventListener("click", closeModal);
  backdrop?.addEventListener("click", closeModal);

  document.addEventListener("keydown", (event) => {
    const lightbox = document.getElementById("img-lightbox");
    if (event.key === "Escape" && !modal.hidden && (!lightbox || lightbox.hidden)) {
      closeModal();
    }
  });

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.docTab;
      tabs.forEach((t) => {
        const isActive = t === tab;
        t.classList.toggle("active", isActive);
        t.setAttribute("aria-selected", String(isActive));
      });
      panels.forEach((panel) => {
        const isMatch = panel.dataset.docPanel === target;
        panel.hidden = !isMatch;
        panel.classList.toggle("active", isMatch);
      });
    });
  });
}

function initImageLightbox() {
  const lightbox = document.getElementById("img-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const closeBtn = document.getElementById("close-lightbox-btn");
  const backdrop = lightbox?.querySelector("[data-close-lightbox]");
  const triggers = document.querySelectorAll(".mockup-thumb-btn");

  if (!lightbox || !lightboxImg || !triggers.length) return;

  let lastTrigger = null;

  const openLightbox = (trigger) => {
    lastTrigger = trigger;
    lightboxImg.src = trigger.dataset.zoomSrc || "";
    lightboxImg.alt = trigger.dataset.zoomCaption || "";
    if (lightboxCaption) {
      lightboxCaption.textContent = trigger.dataset.zoomCaption || "";
    }
    lightbox.hidden = false;
    closeBtn?.focus();
  };

  const closeLightbox = () => {
    lightbox.hidden = true;
    lightboxImg.src = "";
    lastTrigger?.focus();
  };

  triggers.forEach((btn) => {
    btn.addEventListener("click", () => openLightbox(btn));
  });

  closeBtn?.addEventListener("click", closeLightbox);
  backdrop?.addEventListener("click", closeLightbox);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !lightbox.hidden) {
      closeLightbox();
    }
  });
}

function initCopyEmail() {
  const copyBtn = document.getElementById("copy-email-btn");
  const emailEl = document.getElementById("email-display");
  const statusEl = document.getElementById("copy-status");

  if (!copyBtn || !emailEl || !statusEl) return;

  copyBtn.addEventListener("click", async () => {
    const email = emailEl.textContent?.trim() || "";
    try {
      await navigator.clipboard.writeText(email);
      statusEl.textContent = "Email disalin ke clipboard.";
    } catch {
      statusEl.textContent = `Salin manual: ${email}`;
    }

    setTimeout(() => {
      statusEl.textContent = "";
    }, 3000);
  });
}

function initStaticContactForm() {
  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");
  const targetEmail = document.getElementById("email-display")?.textContent?.trim() || "nama.kamu@email.com";

  if (!form || !statusEl) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("sender-name")?.value.trim() || "";
    const email = document.getElementById("sender-email")?.value.trim() || "";
    const message = document.getElementById("sender-message")?.value.trim() || "";

    if (!name || !email || !message) {
      statusEl.textContent = "Lengkapi semua kolom terlebih dahulu.";
      statusEl.className = "status-msg error";
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      statusEl.textContent = "Format email tidak valid.";
      statusEl.className = "status-msg error";
      return;
    }

    const subject = `Pesan Portofolio dari ${name}`;
    const body = `Nama: ${name}\nEmail: ${email}\n\nPesan:\n${message}`;
    window.location.href = `mailto:${encodeURIComponent(targetEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    statusEl.textContent = "Membuka aplikasi email...";
    statusEl.className = "status-msg";
  });
}

function setYear() {
  const el = document.getElementById("year-now");
  if (el) el.textContent = String(new Date().getFullYear());
}
