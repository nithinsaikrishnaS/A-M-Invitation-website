document.addEventListener("DOMContentLoaded", () => {
  const cfg = typeof WEDDING_CONFIG !== "undefined" ? WEDDING_CONFIG : null;
  if (!cfg) return;

  // Helpers
  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el && value !== undefined) el.textContent = value;
  };
  const setHtml = (id, value) => {
    const el = document.getElementById(id);
    if (el && value !== undefined) el.innerHTML = value;
  };
  const buildGoogleCalendarUrl = (ev) => {
    const base = "https://calendar.google.com/calendar/render?action=TEMPLATE";
    const text = encodeURIComponent(`${ev.title} — ${cfg.groomName} & ${cfg.brideName}`);
    const dates = `${ev.calendarStart}/${ev.calendarEnd}`;
    const details = encodeURIComponent(
      [
        `${cfg.openingPhrase} — ${cfg.groomName} & ${cfg.brideName}`,
        ev.note || "",
        ev.dressCode ? `Dress code: ${ev.dressCode}` : ""
      ]
        .filter(Boolean)
        .join("\n")
    );
    const location = encodeURIComponent(`${ev.venueName}, ${ev.address}`);
    return `${base}&text=${text}&dates=${dates}&details=${details}&location=${location}`;
  };

  const escapeHtml = (str) =>
    String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  // Toast notification
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  const showToast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  };

  // ---------------- OPENING REVEAL: PALACE DOORS & WAX SEAL ----------------
  const overlay = document.getElementById("invite-overlay");
  const waxSealBtn = document.getElementById("wax-seal-btn");
  const replayIntroBtn = document.getElementById("replay-intro-btn");
  const revealCfg = cfg.openingReveal;
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (overlay && revealCfg && revealCfg.enabled !== false) {
    setText("overlay-bismillah", cfg.bismillahArabic);
    setText("overlay-greeting", revealCfg.greeting);
    setText("overlay-subtitle", revealCfg.subtitle);
    setText("overlay-couple-first", revealCfg.coupleFirst);
    setText("overlay-couple-second", revealCfg.coupleSecond);
    setText("overlay-hint", revealCfg.buttonHint);

    let overlayTimer = null;

    const showOverlay = () => {
      clearTimeout(overlayTimer);
      window.scrollTo({ top: 0, behavior: "auto" });
      overlay.classList.remove("is-hidden", "is-opening");
      document.body.classList.add("overlay-locked");
      waxSealBtn?.focus({ preventScroll: true });
    };

    const openInvitation = (skipConfetti = false) => {
      if (overlay.classList.contains("is-opening") || overlay.classList.contains("is-hidden")) return;
      overlay.classList.add("is-opening");
      document.body.classList.remove("overlay-locked");

      if (!skipConfetti && !prefersReducedMotion && typeof confetti === "function") {
        setTimeout(() => {
          confetti({
            particleCount: 90,
            spread: 85,
            colors: ["#E1B664", "#F3D999", "#FFFDF7", "#7DB9BD"],
            origin: { y: 0.52 }
          });
        }, 320);
      }

      clearTimeout(overlayTimer);
      const delay = prefersReducedMotion ? 50 : 1280;
      overlayTimer = setTimeout(() => {
        overlay.classList.add("is-hidden");
      }, delay);
    };

    // Start locked behind the ornate doors on page load
    document.body.classList.add("overlay-locked");

    if (waxSealBtn) waxSealBtn.addEventListener("click", () => openInvitation(false));
    if (replayIntroBtn) replayIntroBtn.addEventListener("click", showOverlay);

    // Allow Escape key to skip intro smoothly
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !overlay.classList.contains("is-hidden")) {
        openInvitation(true);
      }
    });
  } else if (overlay) {
    overlay.classList.add("is-hidden");
    if (replayIntroBtn) replayIntroBtn.hidden = true;
  }

  // ---------------- POPULATE HERO & STATIC TEXT ----------------
  document.title = cfg.pageTitle;
  setText("hero-bismillah-ar", cfg.bismillahArabic);
  setText("hero-opening", cfg.openingPhrase);
  setText("hero-event-banner", cfg.eventBanner);
  setText("hero-groom", cfg.groomName);
  setText("hero-bride", cfg.brideName);
  setText("hero-date", cfg.heroDateLine);
  setHtml("hero-venue", cfg.heroVenueLine);
  setText("countdown-label", cfg.countdownLabel);

  const heroCalBtn = document.getElementById("hero-calendar-btn");
  if (heroCalBtn && cfg.events.length > 0) {
    const primaryEvent = cfg.events.find((e) => e.id === "nikah") || cfg.events[0];
    heroCalBtn.href = buildGoogleCalendarUrl(primaryEvent);
    heroCalBtn.textContent = "Add to Calendar";
  }

  // Verse & Families
  setText("verse-arabic", cfg.verseArabic);
  setText("verse-translation", cfg.verseTranslation);
  setText("verse-ref", cfg.verseReference);
  setText("invited-by-label", cfg.invitedByLabel || "Invited By");
  setText("invited-by-names", cfg.invitedByNames || "Our Families");
  setText("families-intro", cfg.familiesIntro);

  const setOptionalText = (id, value) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (value && String(value).trim()) {
      el.textContent = value;
      el.hidden = false;
    } else {
      el.textContent = "";
      el.hidden = true;
    }
  };

  setText("groom-badge", cfg.groomFamily.heading);
  setText("groom-full-name", cfg.groomFamily.name);
  setText("groom-relation", cfg.groomFamily.relation);
  setText("groom-parents", cfg.groomFamily.parents);
  setOptionalText("groom-city", cfg.groomFamily.city);

  setText("bride-badge", cfg.brideFamily.heading);
  setText("bride-full-name", cfg.brideFamily.name);
  setText("bride-relation", cfg.brideFamily.relation);
  setText("bride-parents", cfg.brideFamily.parents);
  setOptionalText("bride-city", cfg.brideFamily.city);

  // ---------------- RENDER EVENTS ----------------
  const eventsContainer = document.getElementById("events-container");
  if (eventsContainer) {
    eventsContainer.innerHTML = cfg.events
      .map(
        (ev) => `
        <article class="glass-card event-card reveal">
          ${ev.arabicSubtitle ? `<p class="event-arabic" dir="rtl" lang="ar">${escapeHtml(ev.arabicSubtitle)}</p>` : ""}
          <h3>${escapeHtml(ev.title)}</h3>
          <img class="ornament-divider" src="assets/images/image_divider.svg" alt="" aria-hidden="true">
          <ul class="event-meta">
            <li>
              <span class="meta-label">Date</span>
              <strong>${escapeHtml(ev.dateGregorian)}</strong>
              ${ev.dateHijri ? `<div class="event-hijri">${escapeHtml(ev.dateHijri)}</div>` : ""}
            </li>
            <li>
              <span class="meta-label">Time</span>
              ${escapeHtml(ev.time)}
            </li>
            <li>
              <span class="meta-label">Venue</span>
              <strong>${escapeHtml(ev.venueName)}</strong><br>
              <span>${escapeHtml(ev.address)}</span>
            </li>
          </ul>
          ${ev.dressCode ? `<div class="dress-pill">Dress Code: ${escapeHtml(ev.dressCode)}</div>` : ""}
          ${ev.note ? `<p class="event-note">${escapeHtml(ev.note)}</p>` : ""}
          <div class="event-actions">
            <a class="btn btn-gold btn-sm" href="${escapeHtml(ev.mapsUrl)}" target="_blank" rel="noopener noreferrer">
              Google Maps
            </a>
            <a class="btn btn-outline btn-sm" href="${escapeHtml(buildGoogleCalendarUrl(ev))}" target="_blank" rel="noopener noreferrer">
              Add to Calendar
            </a>
          </div>
        </article>`
      )
      .join("");
  }

  // ---------------- RENDER VENUES & MAP QR CODE(S) ----------------
  const venuesContainer = document.getElementById("venues-container");
  if (venuesContainer) {
    venuesContainer.innerHTML = cfg.events
      .map(
        (ev) => `
        <article class="glass-card venue-card reveal">
          <span class="venue-event-tag">${escapeHtml(ev.title)}</span>
          <h3>${escapeHtml(ev.venueName)}</h3>
          <p class="venue-address">${escapeHtml(ev.address)}<br>${escapeHtml(ev.dateGregorian)} • ${escapeHtml(ev.time)}</p>
          ${
            ev.mapEmbedUrl
              ? `<iframe class="venue-map-frame" src="${escapeHtml(ev.mapEmbedUrl)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Map for ${escapeHtml(ev.venueName)}"></iframe>`
              : ""
          }
          <a class="btn btn-outline btn-sm" href="${escapeHtml(ev.mapsUrl)}" target="_blank" rel="noopener noreferrer">
            Open in Google Maps &rarr;
          </a>
        </article>`
      )
      .join("");
  }

  // Deduplicate venues by mapsUrl so identical venues share one clean QR card
  const qrContainer = document.getElementById("qr-container");
  if (qrContainer && typeof qrcode === "function") {
    const uniqueVenues = [];
    const seenUrls = new Set();
    cfg.events.forEach((ev) => {
      if (ev.mapsUrl && !seenUrls.has(ev.mapsUrl)) {
        seenUrls.add(ev.mapsUrl);
        uniqueVenues.push({
          venueName: ev.venueName,
          address: ev.address,
          mapsUrl: ev.mapsUrl
        });
      }
    });

    const buildQrSvg = (url) => {
      const qr = qrcode(0, "M");
      qr.addData(url);
      qr.make();
      const count = qr.getModuleCount();
      const margin = 2;
      const size = count + margin * 2;
      let rects = "";
      for (let r = 0; r < count; r++) {
        for (let c = 0; c < count; c++) {
          if (qr.isDark(r, c)) {
            rects += `<rect x="${c + margin}" y="${r + margin}" width="1" height="1" rx="0.12"/>`;
          }
        }
      }
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" role="img" aria-label="QR code for Google Maps location" shape-rendering="crispEdges">
        <rect width="${size}" height="${size}" fill="#FFFDF7"/>
        <g fill="#052224">${rects}</g>
      </svg>`;
    };

    qrContainer.innerHTML = uniqueVenues
      .map(
        (v) => `
        <article class="glass-card qr-card reveal">
          <div class="qr-frame" aria-label="Google Maps QR code for ${escapeHtml(v.venueName)}">
            ${buildQrSvg(v.mapsUrl)}
          </div>
          <div class="qr-details">
            <p class="qr-eyebrow">Scan for Directions</p>
            <h3>${escapeHtml(v.venueName)}</h3>
            <p class="qr-address">${escapeHtml(v.address)}<br>Point any phone camera at this QR code to open Google Maps instantly.</p>
            <div class="qr-actions">
              <a class="btn btn-gold btn-sm" href="${escapeHtml(v.mapsUrl)}" target="_blank" rel="noopener noreferrer">
                Open Map &rarr;
              </a>
            </div>
          </div>
        </article>`
      )
      .join("");
  }

  const arrivalCard = document.getElementById("arrival-note-card");
  if (cfg.arrivalNote) {
    setText("arrival-note-text", cfg.arrivalNote);
  } else if (arrivalCard) {
    arrivalCard.hidden = true;
  }

  // ---------------- SCRATCH TO REVEAL CARD ----------------
  const scCfg = cfg.scratchCard;
  const scratchCanvas = document.getElementById("scratch-canvas");
  const scratchWrapper = document.getElementById("scratch-wrapper");
  const scratchRevealBtn = document.getElementById("scratch-reveal-btn");
  const scratchResetBtn = document.getElementById("scratch-reset-btn");

  if (scCfg) {
    setText("scratch-eyebrow", scCfg.eyebrow);
    setText("scratch-heading", scCfg.heading);
    setText("scratch-instruction", scCfg.instruction);
    setText("scratch-reveal-heading", scCfg.revealHeading);
    setText("scratch-reveal-couple", scCfg.coupleLine);
    setText("scratch-reveal-date", scCfg.dateLine);
    setText("scratch-reveal-message", scCfg.message);
  }

  if (scratchCanvas && scratchWrapper) {
    const sCtx = scratchCanvas.getContext("2d", { willReadFrequently: true });
    let isDrawing = false;
    let isRevealed = false;
    let lastPos = null;
    let moveCounter = 0;

    const drawGoldFoil = () => {
      const rect = scratchWrapper.getBoundingClientRect();
      const width = Math.max(280, Math.round(rect.width));
      const height = Math.max(320, Math.round(rect.height));

      scratchCanvas.width = width;
      scratchCanvas.height = height;
      sCtx.globalCompositeOperation = "source-over";

      // Brushed champagne-gold metallic gradient (matches emerald & gold palette)
      const grad = sCtx.createLinearGradient(0, 0, width, height);
      grad.addColorStop(0, "#B79A54");
      grad.addColorStop(0.28, "#D9C07A");
      grad.addColorStop(0.5, "#C1A25A");
      grad.addColorStop(0.75, "#E3CB87");
      grad.addColorStop(1, "#A88A44");
      sCtx.fillStyle = grad;
      sCtx.fillRect(0, 0, width, height);

      // Subtle diagonal sheen streak
      const sheen = sCtx.createLinearGradient(0, height * 0.15, width, height * 0.65);
      sheen.addColorStop(0, "rgba(255, 250, 220, 0)");
      sheen.addColorStop(0.5, "rgba(255, 250, 220, 0.22)");
      sheen.addColorStop(1, "rgba(255, 250, 220, 0)");
      sCtx.fillStyle = sheen;
      sCtx.fillRect(0, 0, width, height);

      // Fine metallic grain speckles
      for (let i = 0; i < 650; i++) {
        const sx = Math.random() * width;
        const sy = Math.random() * height;
        const r = Math.random() * 1.15;
        sCtx.fillStyle =
          Math.random() > 0.5 ? "rgba(255, 248, 210, 0.28)" : "rgba(92, 70, 24, 0.18)";
        sCtx.fillRect(sx, sy, r, r);
      }

      // Subtle inner embossed border frame
      const inset = 14;
      sCtx.strokeStyle = "rgba(105, 80, 28, 0.35)";
      sCtx.lineWidth = 1.5;
      sCtx.beginPath();
      if (sCtx.roundRect) {
        sCtx.roundRect(inset, inset, width - inset * 2, height - inset * 2, 18);
      } else {
        sCtx.rect(inset, inset, width - inset * 2, height - inset * 2);
      }
      sCtx.stroke();

      // Engraved central heart motif (matches reference)
      const cx = width / 2;
      const cy = height / 2 - 4;
      const hs = Math.min(width, height) * 0.145;
      sCtx.save();
      sCtx.translate(cx, cy);
      sCtx.fillStyle = "rgba(128, 102, 42, 0.52)";
      sCtx.beginPath();
      sCtx.moveTo(0, hs * 0.95);
      sCtx.bezierCurveTo(-hs * 1.35, hs * 0.18, -hs * 1.35, -hs * 0.88, -hs * 0.58, -hs * 0.88);
      sCtx.bezierCurveTo(-hs * 0.22, -hs * 0.88, -hs * 0.05, -hs * 0.62, 0, -hs * 0.48);
      sCtx.bezierCurveTo(hs * 0.05, -hs * 0.62, hs * 0.22, -hs * 0.88, hs * 0.58, -hs * 0.88);
      sCtx.bezierCurveTo(hs * 1.35, -hs * 0.88, hs * 1.35, hs * 0.18, 0, hs * 0.95);
      sCtx.closePath();
      sCtx.fill();
      sCtx.restore();

      isRevealed = false;
      scratchCanvas.classList.remove("revealed");
      if (scratchRevealBtn) scratchRevealBtn.hidden = false;
      if (scratchResetBtn) scratchResetBtn.hidden = true;
    };

    const getCanvasPos = (e) => {
      const rect = scratchCanvas.getBoundingClientRect();
      return {
        x: ((e.clientX - rect.left) / rect.width) * scratchCanvas.width,
        y: ((e.clientY - rect.top) / rect.height) * scratchCanvas.height
      };
    };

    const completeReveal = () => {
      if (isRevealed) return;
      isRevealed = true;
      scratchCanvas.classList.add("revealed");
      if (scratchRevealBtn) scratchRevealBtn.hidden = true;
      if (scratchResetBtn) scratchResetBtn.hidden = false;
      if (typeof confetti === "function") {
        confetti({
          particleCount: 85,
          spread: 70,
          colors: ["#E1B664", "#F3D999", "#FFFDF7", "#7DB9BD"],
          origin: { y: 0.62 }
        });
      }
    };

    const checkScratchProgress = () => {
      if (isRevealed) return;
      try {
        const pixels = sCtx.getImageData(0, 0, scratchCanvas.width, scratchCanvas.height).data;
        let cleared = 0;
        let sampled = 0;
        const step = 16; // sample every 4th pixel for speed
        for (let i = 3; i < pixels.length; i += step) {
          sampled++;
          if (pixels[i] === 0) cleared++;
        }
        if (sampled > 0 && cleared / sampled > 0.38) {
          completeReveal();
        }
      } catch {
        // Ignore if image data unavailable
      }
    };

    const scratchAt = (pos) => {
      if (isRevealed) return;
      sCtx.globalCompositeOperation = "destination-out";
      sCtx.lineCap = "round";
      sCtx.lineJoin = "round";
      sCtx.lineWidth = 46;
      sCtx.beginPath();
      if (lastPos) {
        sCtx.moveTo(lastPos.x, lastPos.y);
        sCtx.lineTo(pos.x, pos.y);
        sCtx.stroke();
      }
      sCtx.arc(pos.x, pos.y, 23, 0, Math.PI * 2);
      sCtx.fill();
      lastPos = pos;

      moveCounter++;
      if (moveCounter % 6 === 0) checkScratchProgress();
    };

    scratchCanvas.addEventListener("pointerdown", (e) => {
      if (isRevealed) return;
      isDrawing = true;
      lastPos = null;
      scratchCanvas.setPointerCapture?.(e.pointerId);
      scratchAt(getCanvasPos(e));
    });

    scratchCanvas.addEventListener("pointermove", (e) => {
      if (!isDrawing || isRevealed) return;
      scratchAt(getCanvasPos(e));
    });

    const endScratch = () => {
      if (!isDrawing) return;
      isDrawing = false;
      lastPos = null;
      checkScratchProgress();
    };

    scratchCanvas.addEventListener("pointerup", endScratch);
    scratchCanvas.addEventListener("pointercancel", endScratch);
    scratchCanvas.addEventListener("pointerleave", endScratch);

    if (scratchRevealBtn) scratchRevealBtn.addEventListener("click", completeReveal);
    if (scratchResetBtn) scratchResetBtn.addEventListener("click", drawGoldFoil);

    drawGoldFoil();
    let resizeTimer = null;
    window.addEventListener("resize", () => {
      if (isRevealed) return;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(drawGoldFoil, 220);
    });
  }

  // ---------------- FOOTER & SHARE ----------------
  setText("footer-dua-ar", cfg.duaArabic);
  setText("footer-dua-en", cfg.duaTranslation);
  setText("footer-closing", cfg.closingLine);
  setText("footer-couple", `${cfg.groomName} & ${cfg.brideName}`);

  const waShareBtn = document.getElementById("whatsapp-share-btn");
  if (waShareBtn) {
    const shareText = `${cfg.shareMessage}\n${window.location.href}`;
    waShareBtn.href = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
  }

  const copyLinkBtn = document.getElementById("copy-link-btn");
  if (copyLinkBtn) {
    copyLinkBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(window.location.href);
        showToast("Invitation link copied!");
      } catch {
        showToast("Copy the link from your browser address bar.");
      }
    });
  }

  // ---------------- LIVE COUNTDOWN ----------------
  const endTime = new Date(cfg.countdownTarget).getTime();
  const daysEl = document.querySelector(".days > p:first-child");
  const hoursEl = document.querySelector(".hours > p:first-child");
  const minsEl = document.querySelector(".minutes > p:first-child");
  const secsEl = document.querySelector(".seconds > p:first-child");
  const pad = (n) => (n < 10 ? "0" + n : String(n));

  let celebrationDone = false;
  const triggerConfetti = () => {
    if (typeof confetti !== "function") return;
    confetti({
      particleCount: 110,
      spread: 80,
      colors: ["#E1B664", "#F3D999", "#7DB9BD", "#FFFFFF"],
      origin: { y: 0.6 }
    });
  };

  const setTickValue = (el, nextVal) => {
    if (!el) return;
    if (el.textContent !== nextVal) {
      el.textContent = nextVal;
      const col = el.closest(".timer_col");
      if (col && !prefersReducedMotion) {
        col.classList.remove("tick");
        void col.offsetWidth; // restart crisp CSS pulse
        col.classList.add("tick");
      }
    }
  };

  const updateCountdown = () => {
    if (!daysEl || isNaN(endTime)) return;
    const diff = endTime - Date.now();
    if (diff <= 0) {
      daysEl.textContent = "00";
      hoursEl.textContent = "00";
      minsEl.textContent = "00";
      secsEl.textContent = "00";
      setText("countdown-label", "Alhamdulillah — The Celebration Has Begun!");
      if (!celebrationDone) {
        celebrationDone = true;
        triggerConfetti();
      }
      return false;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    setTickValue(daysEl, pad(days));
    setTickValue(hoursEl, pad(hours));
    setTickValue(minsEl, pad(minutes));
    setTickValue(secsEl, pad(seconds));
    return true;
  };

  if (updateCountdown()) {
    const intervalId = setInterval(() => {
      if (!updateCountdown()) clearInterval(intervalId);
    }, 1000);
  }

  // ---------------- SCROLL PROGRESS & SUBTLE HERO PARALLAX ----------------
  const scrollProgressEl = document.getElementById("scroll-progress");
  const heroCardEl = document.querySelector(".section_card");
  const topHeaderEl = document.querySelector(".top_header");
  let scrollTicking = false;

  const updateScrollEffects = () => {
    const scrollY = window.scrollY || 0;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (scrollProgressEl) {
      scrollProgressEl.style.transform = `scaleX(${Math.min(1, Math.max(0, scrollY / maxScroll))})`;
    }
    if (!prefersReducedMotion && scrollY < window.innerHeight * 1.2) {
      if (heroCardEl) {
        heroCardEl.style.transform = `translate3d(0, ${(scrollY * 0.08).toFixed(1)}px, 0)`;
      }
      if (topHeaderEl) {
        topHeaderEl.style.transform = `translate3d(0, ${(scrollY * 0.14).toFixed(1)}px, 0)`;
      }
    }
    scrollTicking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        window.requestAnimationFrame(updateScrollEffects);
        scrollTicking = true;
      }
    },
    { passive: true }
  );
  updateScrollEffects();

  // ---------------- AMBIENT GOLD DUST PARTICLES (60 FPS MOBILE-SAFE) ----------------
  const particleCanvas = document.getElementById("gold-particles");
  if (particleCanvas && !prefersReducedMotion) {
    const pCtx = particleCanvas.getContext("2d");
    const count = window.innerWidth < 768 ? 16 : 32;
    let pw = 0;
    let ph = 0;
    let particles = [];
    let rafId = null;

    const resizeParticles = () => {
      pw = particleCanvas.width = window.innerWidth;
      ph = particleCanvas.height = window.innerHeight;
    };

    const seedParticles = () => {
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * pw,
        y: Math.random() * ph,
        r: Math.random() * 2 + 0.8,
        vy: -(Math.random() * 0.28 + 0.08),
        vx: (Math.random() - 0.5) * 0.16,
        alpha: Math.random() * 0.45 + 0.15,
        phase: Math.random() * Math.PI * 2,
        phaseSpeed: Math.random() * 0.018 + 0.008
      }));
    };

    const renderParticles = () => {
      pCtx.clearRect(0, 0, pw, ph);
      for (let i = 0; i < particles.length; i++) {
        const pt = particles[i];
        pt.y += pt.vy;
        pt.x += pt.vx + Math.sin(pt.phase) * 0.1;
        pt.phase += pt.phaseSpeed;

        if (pt.y < -10) {
          pt.y = ph + 10;
          pt.x = Math.random() * pw;
        }
        if (pt.x < -10) pt.x = pw + 10;
        if (pt.x > pw + 10) pt.x = -10;

        const twinkle = 0.55 + 0.45 * Math.sin(pt.phase);
        const a = pt.alpha * twinkle;
        const grad = pCtx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, pt.r * 3.2);
        grad.addColorStop(0, `rgba(248, 228, 168, ${a.toFixed(3)})`);
        grad.addColorStop(0.45, `rgba(225, 182, 100, ${(a * 0.4).toFixed(3)})`);
        grad.addColorStop(1, "rgba(225, 182, 100, 0)");
        pCtx.fillStyle = grad;
        pCtx.beginPath();
        pCtx.arc(pt.x, pt.y, pt.r * 3.2, 0, Math.PI * 2);
        pCtx.fill();
      }
      rafId = window.requestAnimationFrame(renderParticles);
    };

    const startParticles = () => {
      if (!rafId) rafId = window.requestAnimationFrame(renderParticles);
    };
    const stopParticles = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    resizeParticles();
    seedParticles();
    startParticles();

    window.addEventListener("resize", () => {
      resizeParticles();
    }, { passive: true });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stopParticles();
      else startParticles();
    });
  }

  // ---------------- SCROLL REVEAL & ACTIVE NAV ----------------
  const homeNavLink = document.querySelector('.quick-nav a[href="#home"]');
  if (homeNavLink) {
    homeNavLink.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealItems.forEach((el) => revealObs.observe(el));

    const navLinks = Array.from(document.querySelectorAll(".quick-nav a"));
    const sectionObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
            });
          }
        });
      },
      { rootMargin: "-40% 0px -45% 0px" }
    );
    ["home", "blessings", "events", "venue", "scratch"].forEach((id) => {
      const sec = document.getElementById(id);
      if (sec) sectionObs.observe(sec);
    });
  } else {
    revealItems.forEach((el) => el.classList.add("visible"));
  }
});
