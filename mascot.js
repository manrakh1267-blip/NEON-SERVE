/* ============================================================
   NEONSERVE SCROLL MASCOT — JS
   ============================================================ */
(function () {
  'use strict';

  const mascot    = document.getElementById('ns-mascot');
  const mascotImg = document.getElementById('ns-mascot-img');
  const mascotZzz = document.getElementById('ns-mascot-zzz');

  if (!mascot) return;

  const IMAGES = {
    laugh: 'assets/moscot-laugh.jpeg',
    sleep: 'assets/moscot-sleep.jpeg',
    fly:   'assets/moscot-fly.jpeg',
  };

  // Preload images
  Object.values(IMAGES).forEach(src => { const i = new Image(); i.src = src; });

  let currentPhase = 'hidden';
  let flyTriggered = false;

  function setPhase(phase) {
    if (currentPhase === phase) return;
    currentPhase = phase;

    // Reset all phase classes
    mascot.classList.remove('phase-laugh', 'phase-sleep', 'phase-fly', 'phase-hidden');
    mascotZzz.style.opacity = '0';

    if (phase === 'hidden') {
      mascot.classList.add('phase-hidden');
      return;
    }

    if (phase === 'laugh') {
      mascotImg.src = IMAGES.laugh;
      mascot.classList.add('phase-laugh');
    }

    if (phase === 'sleep') {
      mascotImg.src = IMAGES.sleep;
      mascot.classList.add('phase-sleep');
      // Slight delay before showing Zzz
      setTimeout(() => { mascotZzz.style.opacity = '1'; }, 500);
    }

    if (phase === 'fly') {
      mascotImg.src = IMAGES.fly;
      mascot.classList.add('phase-fly');
      flyTriggered = true;
    }
  }

  function onScroll() {
    const scrollY  = window.scrollY;
    const vh       = window.innerHeight;

    // Phase 1: After scrolling ~25% of the viewport height → show laughing
    const phase1Start = vh * 0.25;

    // Phase 2: When services section is in view → switch to sleep
    const servicesEl = document.getElementById('services');
    const phase2Start = servicesEl ? servicesEl.offsetTop - vh * 0.4 : vh * 1.2;

    // Phase 3: When testimonials section is in view → fly away
    const testimonialsEl = document.getElementById('testimonials');
    const phase3Start = testimonialsEl ? testimonialsEl.offsetTop - vh * 0.3 : vh * 2.5;

    if (flyTriggered) return; // once flown, don't re-trigger

    if (scrollY >= phase3Start) {
      setPhase('fly');
      // After fly animation, hide permanently
      setTimeout(() => { setPhase('hidden'); }, 2400);
    } else if (scrollY >= phase2Start) {
      setPhase('sleep');
    } else if (scrollY >= phase1Start) {
      setPhase('laugh');
    } else {
      setPhase('hidden');
    }
  }

  // Reset on page top
  window.addEventListener('scroll', onScroll, { passive: true });

  // If user scrolls back to top (after fly), reset fly state
  window.addEventListener('scroll', () => {
    if (window.scrollY < 100 && flyTriggered) {
      flyTriggered = false;
      setPhase('hidden');
    }
  }, { passive: true });

  // Initial check
  onScroll();
})();
