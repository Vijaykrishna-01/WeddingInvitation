import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

// ─── Lenis Smooth Scroll ─────────────────────────────────────────────────────
let lenis;

function initLenis() {
  lenis = new Lenis({
    duration: 1.4,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smooth: true,
  });

  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });

  gsap.ticker.lagSmoothing(0);
}

// ─── Custom Cursor ────────────────────────────────────────────────────────────
function initCursor() {
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');
  if (!cursor || !follower) return;

  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    gsap.to(cursor, { x: mouseX, y: mouseY, duration: 0.1 });
  });

  function animateFollower() {
    followerX += (mouseX - followerX) * 0.08;
    followerY += (mouseY - followerY) * 0.08;
    gsap.set(follower, { x: followerX, y: followerY });
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  document.querySelectorAll('a, button, .event-card, .gallery-item').forEach(el => {
    el.addEventListener('mouseenter', () => {
      gsap.to(cursor, { scale: 2.5, duration: 0.3 });
      gsap.to(follower, { scale: 1.5, borderColor: 'rgba(212,168,71,0.8)', duration: 0.3 });
    });
    el.addEventListener('mouseleave', () => {
      gsap.to(cursor, { scale: 1, duration: 0.3 });
      gsap.to(follower, { scale: 1, borderColor: 'rgba(212,168,71,0.4)', duration: 0.3 });
    });
  });
}

// ─── Scroll Progress ──────────────────────────────────────────────────────────
function initScrollProgress() {
  const bar = document.getElementById('scrollProgress');
  if (!bar) return;

  gsap.to(bar, {
    scaleX: 1,
    ease: 'none',
    scrollTrigger: {
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.3,
    }
  });
}

// ─── Loading Screen ───────────────────────────────────────────────────────────
function initLoadingScreen() {
  const screen = document.getElementById('loadingScreen');
  if (!screen) return;

  const tl = gsap.timeline();
  tl.to(screen, {
    opacity: 0,
    duration: 1,
    delay: 1.8,
    ease: 'power2.inOut',
    onComplete: () => {
      screen.style.display = 'none';
      initPageAnimations();
    }
  });
}

// ─── Hero Animations ──────────────────────────────────────────────────────────
function initHeroAnimations() {
  const tl = gsap.timeline({ delay: 0.3 });

  tl.from('#hero-tagline', {
    opacity: 0, y: 30, duration: 1, ease: 'power3.out'
  })
  .from('#hero-names', {
    opacity: 0, y: 50, duration: 1.2, ease: 'power3.out'
  }, '-=0.5')
  .from('#hero-ampersand', {
    opacity: 0, scale: 0.5, duration: 1, ease: 'back.out(1.7)'
  }, '-=0.8')
  .from('#hero-date', {
    opacity: 0, y: 20, duration: 0.8, ease: 'power2.out'
  }, '-=0.4')
  .from('#hero-divider', {
    scaleX: 0, duration: 1, ease: 'power2.inOut'
  }, '-=0.4')
  .from('#hero-cta', {
    opacity: 0, y: 20, duration: 0.8, ease: 'power2.out'
  }, '-=0.3')
  .from('#hero-scroll-hint', {
    opacity: 0, duration: 0.8
  }, '-=0.2');

  // Parallax on scroll
  gsap.to('#hero-bg', {
    yPercent: 30,
    ease: 'none',
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 1,
    }
  });

  // Floating particles
  document.querySelectorAll('.hero-particle').forEach((p, i) => {
    gsap.to(p, {
      y: -40 - i * 10,
      x: (i % 2 === 0 ? 1 : -1) * 20,
      opacity: 0.6,
      duration: 3 + i * 0.5,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
      delay: i * 0.4,
    });
  });
}

// ─── Timeline / Story Section ─────────────────────────────────────────────────
function initTimelineAnimations() {
  const cards = document.querySelectorAll('.story-card');
  cards.forEach((card, i) => {
    const isLeft = i % 2 === 0;
    gsap.fromTo(card,
      { opacity: 0, x: isLeft ? -80 : 80, y: 20 },
      {
        opacity: 1, x: 0, y: 0,
        duration: 1.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        }
      }
    );
  });

  // Timeline line draw
  gsap.fromTo('#timeline-line',
    { scaleY: 0, transformOrigin: 'top center' },
    {
      scaleY: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: '#story-section',
        start: 'top 60%',
        end: 'bottom 40%',
        scrub: 1,
      }
    }
  );
}

// ─── Events Section ───────────────────────────────────────────────────────────
function initEventsAnimations() {
  document.querySelectorAll('.event-card').forEach((card, i) => {
    gsap.fromTo(card,
      { opacity: 0, y: 60, scale: 0.95 },
      {
        opacity: 1, y: 0, scale: 1,
        duration: 0.9,
        delay: i * 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#events-section',
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        }
      }
    );
  });
}

// ─── Countdown Timer ──────────────────────────────────────────────────────────
function initCountdown() {
  const weddingTimestamp = Date.parse('2026-12-12T09:00:00+05:30');
  if (Number.isNaN(weddingTimestamp)) return;

  const wedding = new Date(weddingTimestamp);
  let intervalId;

  function update() {
    const now = new Date();
    const diff = wedding - now;

    if (diff <= 0) {
      clearInterval(intervalId);
      document.getElementById('countdown-container')?.remove();
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((diff % (1000 * 60)) / 1000);

    const set = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = String(val).padStart(2, '0');
    };

    set('cd-days', days);
    set('cd-hours', hours);
    set('cd-mins', mins);
    set('cd-secs', secs);
  }

  update();
  intervalId = window.setInterval(update, 1000);

  // Animate in
  gsap.fromTo('#countdown-container',
    { opacity: 0, y: 40 },
    {
      opacity: 1, y: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '#countdown-section',
        start: 'top 75%',
      }
    }
  );
}

// ─── Gallery Animations ───────────────────────────────────────────────────────
function initGalleryAnimations() {
  document.querySelectorAll('.gallery-item').forEach((item, i) => {
    gsap.fromTo(item,
      { opacity: 0, scale: 0.9, y: 30 },
      {
        opacity: 1, scale: 1, y: 0,
        duration: 0.8,
        delay: (i % 3) * 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: item,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        }
      }
    );
  });
}

// ─── Venue Animation ──────────────────────────────────────────────────────────
function initVenueAnimation() {
  gsap.fromTo('#venue-content',
    { opacity: 0, x: -60 },
    {
      opacity: 1, x: 0,
      duration: 1.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '#venue-section',
        start: 'top 70%',
      }
    }
  );

  gsap.fromTo('#venue-map',
    { opacity: 0, x: 60 },
    {
      opacity: 1, x: 0,
      duration: 1.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '#venue-section',
        start: 'top 70%',
      }
    }
  );
}

// ─── RSVP Animation ───────────────────────────────────────────────────────────
function initRSVPAnimation() {
  gsap.fromTo('#rsvp-form',
    { opacity: 0, y: 60 },
    {
      opacity: 1, y: 0,
      duration: 1.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '#rsvp-section',
        start: 'top 70%',
      }
    }
  );
}

// ─── Section headings reveal ──────────────────────────────────────────────────
function initHeadingReveals() {
  document.querySelectorAll('.section-heading').forEach(el => {
    gsap.fromTo(el,
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
        }
      }
    );
  });
}

// ─── RSVP Form Submit ─────────────────────────────────────────────────────────
function initRSVPForm() {
  const form = document.getElementById('rsvp-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    btn.textContent = 'Received with love ♥';
    btn.style.background = 'linear-gradient(135deg, #6b1a1a, #8b2020)';

    gsap.from(btn, { scale: 0.95, duration: 0.3, ease: 'back.out(2)' });
    setTimeout(() => {
      btn.textContent = originalText;
      btn.style.background = '';
      form.reset();
    }, 4000);
  });
}

// ─── Music Toggle ─────────────────────────────────────────────────────────────
function initMusicToggle() {
  const btn = document.getElementById('musicToggle');
  const audio = document.getElementById('bgMusic');
  if (!btn || !audio) return;

  let playing = false;
  btn.addEventListener('click', () => {
    if (playing) {
      audio.pause();
      btn.style.borderColor = 'rgba(212,168,71,0.4)';
      btn.style.boxShadow = '';
    } else {
      audio.play().catch(() => {});
      btn.style.borderColor = 'rgba(212,168,71,0.9)';
      btn.style.boxShadow = '0 0 20px rgba(212,168,71,0.5)';
    }
    playing = !playing;
  });
}

// ─── Main Init ────────────────────────────────────────────────────────────────
function initPageAnimations() {
  initLenis();
  initCursor();
  initScrollProgress();
  initHeroAnimations();
  initTimelineAnimations();
  initEventsAnimations();
  initCountdown();
  initGalleryAnimations();
  initVenueAnimation();
  initRSVPAnimation();
  initHeadingReveals();
  initRSVPForm();
  initMusicToggle();
}

// Start loading sequence
document.addEventListener('DOMContentLoaded', () => {
  initLoadingScreen();
});
