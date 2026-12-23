/* =========================================================
   MARY'S 5TH BIRTHDAY — RICH INTERACTIVE SCRIPT
   ========================================================= */

(() => {
  'use strict';

  const TARGET_DATE = new Date('2027-03-18T14:00:00');
  const RSVP_STORAGE_KEY = 'mary_5th_rsvp_v1';
  const VENUE_ADDRESS = '18, Avenue des Jardins de Rose, Quartier des Lumières';

  const envelopeCover = document.getElementById('envelope-cover');
  const envelopeShell = document.getElementById('envelope-shell');
  const waxSealBtn = document.getElementById('wax-seal-btn');
  const butterfly = document.getElementById('envelope-butterfly');
  const invitationPage = document.getElementById('invitation-page');
  const audioToggleBtn = document.getElementById('audio-toggle-btn');
  const audioIconPause = document.getElementById('audio-icon-pause');
  const audioIconPlay = document.getElementById('audio-icon-play');

  const portraitFrame = document.getElementById('portrait-frame');
  const interactiveButterflies = document.querySelectorAll('.interactive-butterfly');
  const interactiveDateCards = document.querySelectorAll('.interactive-date-card');
  const letterEnvelopeWrap = document.getElementById('letter-envelope-wrap');
  const heartClaspBtn = document.getElementById('heart-clasp-btn');
  const timelineItems = document.querySelectorAll('.timeline-item');
  const outfitCards = document.querySelectorAll('.interactive-outfit');

  const cdDays = document.getElementById('cd-days');
  const cdHours = document.getElementById('cd-hours');
  const cdMinutes = document.getElementById('cd-minutes');
  const cdSeconds = document.getElementById('cd-seconds');

  const castleStage = document.getElementById('castle-stage');
  const copyAddressBtn = document.getElementById('copy-address-btn');

  const rsvpModal = document.getElementById('rsvp-modal');
  const openRsvpBtn = document.getElementById('open-rsvp-btn');
  const closeRsvpBtn = document.getElementById('close-rsvp-btn');
  const rsvpBackdrop = document.getElementById('rsvp-backdrop');
  const rsvpForm = document.getElementById('rsvp-form');
  const rsvpSuccess = document.getElementById('rsvp-success');
  const rsvpSuccessMsg = document.getElementById('rsvp-success-msg');
  const rsvpDoneBtn = document.getElementById('rsvp-done-btn');
  const rsvpStatusPill = document.getElementById('rsvp-status-pill');
  const guestsCountField = document.getElementById('guests-count-field');

  /* -------------------------------------------------------
     1. GOLDEN SPARKLE, PETAL & CONFETTI CANVAS
     ------------------------------------------------------- */
  const canvas = document.getElementById('sparkle-canvas');
  const ctx = canvas.getContext('2d');
  const particles = [];
  let ambientTimer = 0;

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function spawnParticle(opts) {
    particles.push({
      x: opts.x,
      y: opts.y,
      vx: opts.vx,
      vy: opts.vy,
      size: opts.size,
      life: opts.life,
      maxLife: opts.life,
      kind: opts.kind || 'star',
      hsl: opts.hsl || '43, 92%, 76%',
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.14,
      gravity: opts.gravity ?? 0.014,
    });
  }

  function burstSparkles(cx, cy, count = 42) {
    for (let i = 0; i < count; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.1 + Math.random() * 4.2;
      spawnParticle({
        x: cx + (Math.random() - 0.5) * 26,
        y: cy + (Math.random() - 0.5) * 26,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.1,
        size: 2.2 + Math.random() * 4.2,
        life: 44 + Math.random() * 34,
        kind: Math.random() > 0.35 ? 'star' : 'dot',
        hsl: Math.random() > 0.32 ? '43, 92%, 76%' : '345, 78%, 85%',
      });
    }
  }

  function burstConfetti(cx, cy, count = 56) {
    const palette = ['43, 92%, 72%', '344, 80%, 82%', '350, 74%, 74%', '46, 95%, 86%'];
    for (let i = 0; i < count; i += 1) {
      const angle = -Math.PI * 0.9 + Math.random() * Math.PI * 0.8;
      const speed = 2.2 + Math.random() * 5.2;
      spawnParticle({
        x: cx + (Math.random() - 0.5) * 40,
        y: cy + (Math.random() - 0.5) * 24,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.6,
        size: 4 + Math.random() * 4.5,
        life: 75 + Math.random() * 40,
        kind: i % 3 === 0 ? 'star' : 'petal',
        hsl: palette[i % palette.length],
        gravity: 0.048,
      });
    }
  }

  function drawStar(x, y, r, alpha, hsl, rot) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.fillStyle = `hsla(${hsl}, ${alpha})`;
    ctx.beginPath();
    for (let i = 0; i < 4; i += 1) {
      const theta = (i * Math.PI) / 2;
      ctx.lineTo(Math.cos(theta) * r * 1.4, Math.sin(theta) * r * 1.4);
      ctx.lineTo(Math.cos(theta + Math.PI / 4) * r * 0.36, Math.sin(theta + Math.PI / 4) * r * 0.36);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawPetal(x, y, r, alpha, hsl, rot) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.fillStyle = `hsla(${hsl}, ${alpha * 0.88})`;
    ctx.beginPath();
    ctx.ellipse(0, 0, r * 0.95, r * 0.52, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function tickParticles() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    ambientTimer += 1;
    if (ambientTimer % 16 === 0 && particles.length < 85) {
      const center = window.innerWidth / 2;
      const spread = Math.min(window.innerWidth, 430) * 0.46;
      const isPetal = ambientTimer % 48 === 0;
      spawnParticle({
        x: center + (Math.random() * 2 - 1) * spread,
        y: isPetal ? -12 : Math.random() * window.innerHeight * 0.65,
        vx: (Math.random() - 0.5) * 0.45,
        vy: isPetal ? 0.65 + Math.random() * 0.45 : -0.25 - Math.random() * 0.35,
        size: isPetal ? 4.2 + Math.random() * 2.5 : 2 + Math.random() * 2.5,
        life: isPetal ? 150 : 75 + Math.random() * 45,
        kind: isPetal ? 'petal' : 'star',
        hsl: isPetal ? '345, 76%, 84%' : '43, 92%, 76%',
        gravity: isPetal ? 0.002 : 0.008,
      });
    }

    for (let i = particles.length - 1; i >= 0; i -= 1) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.rot += p.vRot;
      p.life -= 1;

      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }

      const progress = p.life / p.maxLife;
      const alpha = Math.sin(progress * Math.PI) * 0.92;

      if (p.kind === 'star') {
        drawStar(p.x, p.y, p.size, alpha, p.hsl, p.rot);
      } else if (p.kind === 'petal') {
        drawPetal(p.x, p.y, p.size, alpha, p.hsl, p.rot);
      } else {
        ctx.fillStyle = `hsla(${p.hsl}, ${alpha * 0.85})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 0.58, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    requestAnimationFrame(tickParticles);
  }

  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);
  requestAnimationFrame(tickParticles);

  // Pixie-dust trail on mouse/touch drag
  let lastTrailAt = 0;
  window.addEventListener(
    'pointermove',
    (ev) => {
      const now = performance.now();
      if (now - lastTrailAt < 38 || particles.length > 100) return;
      lastTrailAt = now;
      spawnParticle({
        x: ev.clientX + (Math.random() - 0.5) * 8,
        y: ev.clientY + (Math.random() - 0.5) * 8,
        vx: (Math.random() - 0.5) * 0.5,
        vy: -0.35 - Math.random() * 0.4,
        size: 2.2 + Math.random() * 2.2,
        life: 30 + Math.random() * 16,
        kind: 'star',
        hsl: '43, 94%, 78%',
        gravity: 0.01,
      });
    },
    { passive: true }
  );

  /* -------------------------------------------------------
     2. WHIMSICAL PIANO, MUSIC-BOX MELODY & HARP CHIMES
     ------------------------------------------------------- */
  class FairytaleMusicBox {
    constructor() {
      this.ctx = null;
      this.masterGain = null;
      this.isPlaying = false;
      this.stepIndex = 0;
      this.timerId = null;

      this.melody = [
        [349.23, 261.63],
        [440.00, null],
        [523.25, 349.23],
        [587.33, null],
        [523.25, 293.66],
        [440.00, null],
        [392.00, 261.63],
        [440.00, null],
        [523.25, 329.63],
        [659.25, null],
        [587.33, 293.66],
        [523.25, null],
        [440.00, 261.63],
        [466.16, null],
        [440.00, 233.08],
        [392.00, null],
        [349.23, 261.63],
        [440.00, null],
        [523.25, 349.23],
        [698.46, null],
        [659.25, 329.63],
        [587.33, null],
        [523.25, 261.63],
        [392.00, null],
      ];
    }

    init() {
      if (this.ctx) return;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;

      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.22;

      const delay = this.ctx.createDelay();
      delay.delayTime.value = 0.28;
      const feedback = this.ctx.createGain();
      feedback.gain.value = 0.25;

      this.masterGain.connect(this.ctx.destination);
      this.masterGain.connect(delay);
      delay.connect(feedback);
      feedback.connect(delay);
      delay.connect(this.ctx.destination);
    }

    playTone(freq, duration = 0.9, volume = 0.32, type = 'sine') {
      if (!this.ctx || !freq) return;
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      const now = this.ctx.currentTime;

      const osc = this.ctx.createOscillator();
      const harmonic = this.ctx.createOscillator();
      const env = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);

      harmonic.type = 'triangle';
      harmonic.frequency.setValueAtTime(freq * 2, now);

      const harmonicGain = this.ctx.createGain();
      harmonicGain.gain.value = 0.14;

      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(volume, now + 0.025);
      env.gain.exponentialRampToValueAtTime(0.0008, now + duration);

      osc.connect(env);
      harmonic.connect(harmonicGain);
      harmonicGain.connect(env);
      env.connect(this.masterGain);

      osc.start(now);
      harmonic.start(now);
      osc.stop(now + duration + 0.04);
      harmonic.stop(now + duration + 0.04);
    }

    playChime(freq = 783.99) {
      this.init();
      this.playTone(freq, 0.75, 0.24, 'sine');
    }

    playArpeggio(freqs = [523.25, 659.25, 783.99, 1046.5]) {
      this.init();
      freqs.forEach((f, idx) => {
        window.setTimeout(() => this.playTone(f, 0.85, 0.2, 'sine'), idx * 85);
      });
    }

    start() {
      this.init();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      if (this.isPlaying) return;

      this.isPlaying = true;
      const tick = () => {
        if (!this.isPlaying) return;
        const [lead, bass] = this.melody[this.stepIndex % this.melody.length];
        this.playTone(lead, 1.05, 0.3, 'sine');
        if (bass) {
          this.playTone(bass, 1.25, 0.15, 'triangle');
        }
        this.stepIndex += 1;
        this.timerId = window.setTimeout(tick, 440);
      };
      tick();
    }

    pause() {
      this.isPlaying = false;
      if (this.timerId) {
        clearTimeout(this.timerId);
        this.timerId = null;
      }
    }

    toggle() {
      if (this.isPlaying) {
        this.pause();
      } else {
        this.start();
      }
      return this.isPlaying;
    }
  }

  const musicBox = new FairytaleMusicBox();

  function syncAudioUi(playing) {
    audioIconPause.hidden = !playing;
    audioIconPlay.hidden = playing;
    audioToggleBtn.setAttribute(
      'aria-label',
      playing ? 'Pause background music' : 'Play background music'
    );
  }

  audioToggleBtn.addEventListener('click', () => {
    const playing = musicBox.toggle();
    syncAudioUi(playing);
  });

  /* -------------------------------------------------------
     3. ENVELOPE 3D PARALLAX & UNSEAL REVEAL
     ------------------------------------------------------- */
  if (envelopeShell) {
    envelopeShell.addEventListener('pointermove', (ev) => {
      if (envelopeCover.classList.contains('is-opening')) return;
      const rect = envelopeShell.getBoundingClientRect();
      const nx = (ev.clientX - rect.left) / rect.width - 0.5;
      const ny = (ev.clientY - rect.top) / rect.height - 0.5;
      envelopeShell.style.setProperty('--tilt-y', `${(nx * 7).toFixed(2)}deg`);
      envelopeShell.style.setProperty('--tilt-x', `${(-ny * 7).toFixed(2)}deg`);
    });

    envelopeShell.addEventListener('pointerleave', () => {
      envelopeShell.style.setProperty('--tilt-x', '0deg');
      envelopeShell.style.setProperty('--tilt-y', '0deg');
    });
  }

  let hasOpened = false;

  function openInvitation() {
    if (hasOpened) return;
    hasOpened = true;

    const sealRect = waxSealBtn.getBoundingClientRect();
    const cx = sealRect.left + sealRect.width / 2;
    const cy = sealRect.top + sealRect.height / 2;

    burstSparkles(cx, cy, 66);
    burstConfetti(cx, cy, 32);

    butterfly.classList.add('is-flying');
    envelopeCover.classList.add('is-opening');

    musicBox.start();
    audioToggleBtn.hidden = false;
    syncAudioUi(true);

    window.setTimeout(() => {
      document.body.classList.remove('is-locked');
      invitationPage.setAttribute('aria-hidden', 'false');
      envelopeCover.classList.add('is-revealed');
      revealVisibleSections();
      updateCastleDoors();
    }, 1450);
  }

  waxSealBtn.addEventListener('click', openInvitation);

  /* -------------------------------------------------------
     4. INTERACTIVE HERO, DATE CARDS, LETTER & TIMELINE
     ------------------------------------------------------- */
  function burstFromElement(el, count = 24) {
    const r = el.getBoundingClientRect();
    burstSparkles(r.left + r.width / 2, r.top + r.height / 2, count);
  }

  if (portraitFrame) {
    portraitFrame.addEventListener('click', () => {
      portraitFrame.classList.remove('is-sparkled');
      void portraitFrame.offsetWidth;
      portraitFrame.classList.add('is-sparkled');
      burstFromElement(portraitFrame, 34);
      musicBox.playArpeggio([587.33, 698.46, 880]);
    });
  }

  interactiveButterflies.forEach((btn, index) => {
    btn.addEventListener('click', (ev) => {
      ev.stopPropagation();
      btn.classList.remove('is-fluttering');
      void btn.offsetWidth;
      btn.classList.add('is-fluttering');
      burstFromElement(btn, 22);
      musicBox.playChime(index === 0 ? 880 : 1046.5);
    });
  });

  interactiveDateCards.forEach((card) => {
    card.addEventListener('click', () => {
      card.classList.remove('is-chimed');
      void card.offsetWidth;
      card.classList.add('is-chimed');
      burstFromElement(card, 20);
      const freq = parseFloat(card.dataset.note || '523.25');
      musicBox.playChime(freq);
    });
  });

  if (heartClaspBtn && letterEnvelopeWrap) {
    heartClaspBtn.addEventListener('click', () => {
      const pulled = letterEnvelopeWrap.classList.toggle('is-pulled');
      burstFromElement(heartClaspBtn, 26);
      musicBox.playChime(pulled ? 783.99 : 587.33);
    });
  }

  timelineItems.forEach((item) => {
    item.addEventListener('click', () => {
      const wasExpanded = item.classList.contains('is-expanded');

      timelineItems.forEach((other) => {
        other.classList.remove('is-expanded');
        const extraEl = other.querySelector('.timeline-extra');
        if (extraEl) extraEl.hidden = true;
      });

      if (!wasExpanded) {
        item.classList.add('is-expanded');
        const extraEl = item.querySelector('.timeline-extra');
        if (extraEl) {
          extraEl.textContent = item.dataset.detail || '';
          extraEl.hidden = false;
        }
        const iconEl = item.querySelector('.timeline-icon') || item;
        burstFromElement(iconEl, 18);
        musicBox.playChime(698.46);
      }
    });
  });

  outfitCards.forEach((card, index) => {
    card.addEventListener('click', () => {
      outfitCards.forEach((c) => c.classList.remove('is-highlighted'));
      card.classList.add('is-highlighted');
      burstFromElement(card, 24);
      musicBox.playChime(index === 0 ? 783.99 : 659.25);
    });
  });

  /* -------------------------------------------------------
     5. SCROLL REVEAL & LIVE COUNTDOWN TIMER
     ------------------------------------------------------- */
  const revealSections = document.querySelectorAll('.reveal-section');

  function revealVisibleSections() {
    const vh = window.innerHeight || 800;
    revealSections.forEach((sec) => {
      const rect = sec.getBoundingClientRect();
      if (rect.top < vh * 0.94) {
        sec.classList.add('is-visible');
      }
    });
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealSections.forEach((sec) => observer.observe(sec));
  } else {
    revealSections.forEach((sec) => sec.classList.add('is-visible'));
  }

  function pad2(val) {
    return String(Math.max(0, val)).padStart(2, '0');
  }

  let lastSecondStr = '';

  function updateCountdown() {
    const now = Date.now();
    const diff = Math.max(0, TARGET_DATE.getTime() - now);

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    cdDays.textContent = pad2(days);
    cdHours.textContent = pad2(hours);
    cdMinutes.textContent = pad2(minutes);

    const secStr = pad2(seconds);
    if (secStr !== lastSecondStr) {
      lastSecondStr = secStr;
      cdSeconds.textContent = secStr;
      cdSeconds.classList.remove('countdown-num--tick');
      void cdSeconds.offsetWidth;
      cdSeconds.classList.add('countdown-num--tick');
    }
  }

  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  /* -------------------------------------------------------
     6. SCROLL-DRIVEN 3D CASTLE DOORS
     ------------------------------------------------------- */
  let manualDoorOverride = null;
  let castleChimePlayed = false;

  function updateCastleDoors() {
    if (!castleStage) return;

    let ratio;
    if (manualDoorOverride !== null) {
      ratio = manualDoorOverride;
    } else {
      const rect = castleStage.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const startY = vh * 0.85;
      const endY = vh * 0.34;
      const raw = (startY - rect.top) / (startY - endY);
      ratio = Math.max(0, Math.min(1, raw));
    }

    castleStage.style.setProperty('--door-open', ratio.toFixed(3));

    if (ratio >= 0.82 && !castleChimePlayed && hasOpened) {
      castleChimePlayed = true;
      burstFromElement(castleStage, 30);
      musicBox.playArpeggio([523.25, 659.25, 783.99]);
    }
  }

  let scrollTickPending = false;
  window.addEventListener(
    'scroll',
    () => {
      manualDoorOverride = null;
      if (!scrollTickPending) {
        scrollTickPending = true;
        requestAnimationFrame(() => {
          revealVisibleSections();
          updateCastleDoors();
          scrollTickPending = false;
        });
      }
    },
    { passive: true }
  );

  castleStage.addEventListener('click', () => {
    const current = parseFloat(
      getComputedStyle(castleStage).getPropertyValue('--door-open') || '0'
    );
    manualDoorOverride = current > 0.5 ? 0 : 1;
    updateCastleDoors();
    burstFromElement(castleStage, 24);
    musicBox.playArpeggio(manualDoorOverride === 1 ? [523.25, 659.25, 783.99] : [659.25, 523.25]);
  });

  /* -------------------------------------------------------
     7. COPY ADDRESS & RSVP MODAL
     ------------------------------------------------------- */
  if (copyAddressBtn) {
    copyAddressBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(VENUE_ADDRESS);
      } catch {
        const tmp = document.createElement('textarea');
        tmp.value = VENUE_ADDRESS;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        tmp.remove();
      }
      copyAddressBtn.textContent = 'Copied!';
      burstFromElement(copyAddressBtn, 16);
      musicBox.playChime(880);
      window.setTimeout(() => {
        copyAddressBtn.textContent = 'Copy Address';
      }, 2000);
    });
  }

  function loadSavedRsvp() {
    try {
      const saved = localStorage.getItem(RSVP_STORAGE_KEY);
      if (!saved) return;
      const data = JSON.parse(saved);
      if (data && data.guestName) {
        rsvpStatusPill.textContent =
          data.attending === 'yes'
            ? `Confirmed: ${data.guestName} (${data.guestCount})`
            : `Declined: ${data.guestName}`;
        rsvpStatusPill.hidden = false;
      }
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
  }

  function openRsvpModal() {
    rsvpForm.hidden = false;
    rsvpSuccess.hidden = true;
    rsvpModal.hidden = false;
    document.getElementById('guest-name').focus();
  }

  function closeRsvpModal() {
    rsvpModal.hidden = true;
  }

  openRsvpBtn.addEventListener('click', openRsvpModal);
  closeRsvpBtn.addEventListener('click', closeRsvpModal);
  rsvpBackdrop.addEventListener('click', closeRsvpModal);
  rsvpDoneBtn.addEventListener('click', closeRsvpModal);

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !rsvpModal.hidden) {
      closeRsvpModal();
    }
  });

  rsvpForm.addEventListener('change', (event) => {
    if (event.target.name === 'attending') {
      guestsCountField.hidden = event.target.value !== 'yes';
    }
  });

  rsvpForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(rsvpForm);
    const guestName = String(formData.get('guestName') || '').trim();
    const attending = String(formData.get('attending') || 'yes');
    const guestCount = String(formData.get('guestCount') || '1');
    const guestNote = String(formData.get('guestNote') || '').trim();

    if (!guestName) return;

    const record = { guestName, attending, guestCount, guestNote };
    try {
      localStorage.setItem(RSVP_STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage errors
    }

    rsvpForm.hidden = true;
    rsvpSuccess.hidden = false;
    rsvpSuccessMsg.textContent =
      attending === 'yes'
        ? `We can't wait to celebrate Mary's 5th Birthday with ${guestName} (${guestCount} ${
            guestCount === '1' ? 'guest' : 'guests'
          })!`
        : `Thank you for letting us know, ${guestName}. Mary sends royal hugs!`;

    loadSavedRsvp();
    burstConfetti(window.innerWidth / 2, window.innerHeight / 2, 64);
    musicBox.playArpeggio([523.25, 659.25, 783.99, 1046.5]);
  });

  loadSavedRsvp();
})();
