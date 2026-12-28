/* ==========================================================================
   دعوة زفاف عائلة حمزة بورمة — Famille Hamza Bourma
   Interactive logic: Countdown, Particles, Motion toggle, Lightbox, ICS, Share
   ========================================================================== */

(() => {
  "use strict";

  const WEDDING_TARGET_ISO = "2027-01-08T15:00:00+01:00"; // Algeria (CET / UTC+1)
  const MAPS_URL = "https://maps.app.goo.gl/ox5CwoiTQB13AG9A7?g_st=aw";
  const ADDRESS_TEXT = "قاعة إيمان الذهبية (Iman D'or) — درارية، طريق سبالة (Draria, Route de Sebala)";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ------------------------------------------------------------------------
     Toast Helper
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 3200);
  }

  /* ------------------------------------------------------------------------
     Live Countdown Timer
     ------------------------------------------------------------------------ */
  const targetMs = new Date(WEDDING_TARGET_ISO).getTime();
  const cdDays = document.getElementById("cdDays");
  const cdHours = document.getElementById("cdHours");
  const cdMinutes = document.getElementById("cdMinutes");
  const cdSeconds = document.getElementById("cdSeconds");
  const countdownTimer = document.getElementById("countdownTimer");
  const countdownDone = document.getElementById("countdownDone");

  function pad2(value) {
    return String(value).padStart(2, "0");
  }

  function updateCountdown() {
    const now = Date.now();
    const diff = targetMs - now;

    if (diff <= 0) {
      if (countdownTimer) countdownTimer.hidden = true;
      if (countdownDone) countdownDone.hidden = false;
      return false;
    }

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    if (cdDays) cdDays.textContent = String(days);
    if (cdHours) cdHours.textContent = pad2(hours);
    if (cdMinutes) cdMinutes.textContent = pad2(minutes);
    if (cdSeconds) cdSeconds.textContent = pad2(seconds);
    return true;
  }

  if (updateCountdown()) {
    const intervalId = setInterval(() => {
      if (!updateCountdown()) {
        clearInterval(intervalId);
      }
    }, 1000);
  }

  /* ------------------------------------------------------------------------
     Ambient Golden Dust Particles + Motion Toggle (WCAG 2.2.2)
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById("goldParticles");
  const motionToggle = document.getElementById("motionToggle");
  const motionToggleLabel = document.getElementById("motionToggleLabel");

  let motionPaused = prefersReducedMotion.matches;
  let rafId = null;
  let particles = [];
  let ctx = null;

  function applyMotionState() {
    if (motionPaused) {
      document.documentElement.dataset.motion = "paused";
      if (motionToggleLabel) motionToggleLabel.textContent = "تشغيل التأثيرات";
      stopParticles();
    } else {
      delete document.documentElement.dataset.motion;
      if (motionToggleLabel) motionToggleLabel.textContent = "إيقاف التأثيرات";
      startParticles();
    }
  }

  function resizeCanvas() {
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }

  function createParticles(count, width, height) {
    return Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.9 + Math.random() * 2.1,
      vy: 0.14 + Math.random() * 0.32,
      vx: (Math.random() - 0.5) * 0.18,
      alpha: 0.22 + Math.random() * 0.5,
      phase: Math.random() * Math.PI * 2,
    }));
  }

  function drawParticles() {
    if (!canvas || !ctx || motionPaused) {
      rafId = null;
      return;
    }
    const width = canvas.getBoundingClientRect().width;
    const height = canvas.getBoundingClientRect().height;
    ctx.clearRect(0, 0, width, height);

    const t = performance.now() * 0.0012;
    for (const p of particles) {
      p.y -= p.vy;
      p.x += p.vx + Math.sin(t + p.phase) * 0.12;
      if (p.y < -6) {
        p.y = height + 6;
        p.x = Math.random() * width;
      }
      if (p.x < -6) p.x = width + 6;
      if (p.x > width + 6) p.x = -6;

      const twinkle = 0.65 + 0.35 * Math.sin(t * 2 + p.phase);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(230, 203, 136, ${(p.alpha * twinkle).toFixed(3)})`;
      ctx.fill();
    }

    rafId = requestAnimationFrame(drawParticles);
  }

  function startParticles() {
    if (!canvas || motionPaused || rafId !== null) return;
    if (!ctx) ctx = canvas.getContext("2d");
    if (!ctx) return;
    resizeCanvas();
    const rect = canvas.getBoundingClientRect();
    const count = rect.width < 640 ? 22 : 38;
    particles = createParticles(count, rect.width, rect.height);
    rafId = requestAnimationFrame(drawParticles);
  }

  function stopParticles() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    if (canvas && ctx) {
      const rect = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);
    }
  }

  if (motionToggle) {
    motionToggle.addEventListener("click", () => {
      motionPaused = !motionPaused;
      applyMotionState();
    });
  }

  prefersReducedMotion.addEventListener("change", (event) => {
    motionPaused = event.matches;
    applyMotionState();
  });

  window.addEventListener("resize", () => {
    if (!motionPaused && canvas) {
      resizeCanvas();
    }
  }, { passive: true });

  applyMotionState();

  /* ------------------------------------------------------------------------
     Scroll-Driven Reveal Fallback (Modern Web Guidance)
     ------------------------------------------------------------------------ */
  const hasNativeScrollTimeline =
    window.CSS &&
    typeof CSS.supports === "function" &&
    CSS.supports("(animation-timeline: view()) and (animation-range: entry)");

  if (!hasNativeScrollTimeline && !prefersReducedMotion.matches) {
    const revealNodes = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.14 }
      );
      revealNodes.forEach((node) => {
        node.classList.add("reveal-fallback");
        observer.observe(node);
      });
    }
  }

  /* ------------------------------------------------------------------------
     Native Lightbox Dialog with Modern Top-Layer Exit & Safari Fallbacks
     ------------------------------------------------------------------------ */
  const dialog = document.getElementById("lightboxDialog");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaptionAr = document.getElementById("lightboxCaptionAr");
  const lightboxCaptionFr = document.getElementById("lightboxCaptionFr");
  const lightboxClose = document.getElementById("lightboxClose");

  let supportsDisplayTransition;
  function canTransitionDisplay() {
    if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
    if (!window.CSS?.supports?.("transition-behavior", "allow-discrete") || !document.body) {
      return false;
    }
    const probe = document.createElement("div");
    probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = "none";
    supportsDisplayTransition = getComputedStyle(probe).display === "block";
    probe.remove();
    return supportsDisplayTransition;
  }

  function supportsTopLayerExit() {
    return Boolean(window.CSS?.supports?.("overlay", "auto") && canTransitionDisplay());
  }

  async function closeTopLayer(element) {
    if (!element || !element.open) return;
    if (!supportsTopLayerExit()) {
      element.setAttribute("data-closing", "");
      const animations = element.getAnimations ? element.getAnimations({ subtree: true }) : [];
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((resolve) => setTimeout(resolve, 600)),
        ]);
      }
      if (!element.hasAttribute("data-closing")) return;
      element.removeAttribute("data-closing");
    }
    element.close();
  }

  if (dialog) {
    document.querySelectorAll(".gallery-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const src = btn.getAttribute("data-full") || "";
        const capAr = btn.getAttribute("data-caption-ar") || "";
        const capFr = btn.getAttribute("data-caption-fr") || "";
        if (lightboxImg) {
          lightboxImg.src = src;
          lightboxImg.alt = capAr;
        }
        if (lightboxCaptionAr) lightboxCaptionAr.textContent = capAr;
        if (lightboxCaptionFr) lightboxCaptionFr.textContent = capFr;
        dialog.removeAttribute("data-closing");
        dialog.showModal();
      });
    });

    if (lightboxClose) {
      lightboxClose.addEventListener("click", () => closeTopLayer(dialog));
    }

    dialog.addEventListener("cancel", (event) => {
      event.preventDefault();
      closeTopLayer(dialog);
    });

    // Fallback for browsers without <dialog closedby="any"> support (e.g. Safari)
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      dialog.addEventListener("click", (event) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const isInsideContent =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (isInsideContent) return;
        closeTopLayer(dialog);
      });
    }
  }

  /* ------------------------------------------------------------------------
     Calendar (.ics) Download
     ------------------------------------------------------------------------ */
  const downloadIcsBtn = document.getElementById("downloadIcsBtn");
  if (downloadIcsBtn) {
    downloadIcsBtn.addEventListener("click", () => {
      const icsContent = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Famille Hamza Bourma//Wedding Invitation//AR",
        "CALSCALE:GREGORIAN",
        "METHOD:PUBLISH",
        "BEGIN:VEVENT",
        "UID:hamza-bourma-wedding-20270108@alikaci.github.io",
        "DTSTAMP:20261228T120000Z",
        "DTSTART:20270108T140000Z",
        "DTEND:20270108T210000Z",
        "SUMMARY:حفل زفاف عائلة حمزة بورمة — Mariage Famille Hamza Bourma",
        "LOCATION:قاعة إيمان الذهبية (Iman D'or)\\, درارية\\, طريق سبالة\\, Draria\\, Route de Sebala",
        `DESCRIPTION:بكل المحبة والفرح\\, تتشرف عائلة حمزة بورمة بدعوتكم لمشاركتها فرحة هذه المناسبة السعيدة. رابط القاعة: ${MAPS_URL}`,
        `URL:${MAPS_URL}`,
        "END:VEVENT",
        "END:VCALENDAR",
      ].join("\r\n");

      const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "hamza-bourma-wedding-2027.ics";
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast("تم تحميل موعد الحفل لإضافته إلى التقويم");
    });
  }

  /* ------------------------------------------------------------------------
     Clipboard Helper
     ------------------------------------------------------------------------ */
  async function copyText(text, successMessage) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        showToast(successMessage);
        return true;
      }
    } catch {
      // Fall through to legacy textarea copy
    }

    const helper = document.createElement("textarea");
    helper.value = text;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.opacity = "0";
    document.body.appendChild(helper);
    helper.select();
    try {
      document.execCommand("copy");
      showToast(successMessage);
      return true;
    } catch {
      showToast("تعذّر النسخ تلقائياً، يرجى النسخ يدوياً");
      return false;
    } finally {
      helper.remove();
    }
  }

  /* ------------------------------------------------------------------------
     Share Invitation & Copy Address
     ------------------------------------------------------------------------ */
  const shareInviteBtn = document.getElementById("shareInviteBtn");
  if (shareInviteBtn) {
    shareInviteBtn.addEventListener("click", async () => {
      const shareUrl = window.location.href;
      const shareData = {
        title: "دعوة زفاف عائلة حمزة بورمة",
        text: "بكل المحبة والفرح، تتشرف عائلة حمزة بورمة بدعوتكم لحضور حفل الزفاف يوم الجمعة 8 جانفي 2027 على الساعة 15h00 بقاعة إيمان الذهبية (Iman D'or).",
        url: shareUrl,
      };
      if (navigator.share) {
        try {
          await navigator.share(shareData);
          return;
        } catch (err) {
          if (err && err.name === "AbortError") return;
        }
      }
      await copyText(shareUrl, "تم نسخ رابط الدعوة للمشاركة");
    });
  }

  const copyAddressBtn = document.getElementById("copyAddressBtn");
  if (copyAddressBtn) {
    copyAddressBtn.addEventListener("click", () => {
      copyText(ADDRESS_TEXT, "تم نسخ عنوان القاعة بنجاح");
    });
  }
})();
