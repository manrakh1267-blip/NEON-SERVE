/* ============================================================

   NEONSERVE — app.js

   Three.js 3D particles + all interactivity

   ============================================================ */



'use strict';



/* ── 1. LOADING SCREEN ────────────────────────────────────── */

const loader = document.getElementById('loader');

window.addEventListener('load', () => {

  setTimeout(() => {

    loader.classList.add('hidden');

    // Trigger hero animations

    document.querySelectorAll('.animate-in').forEach(el => el.classList.add('visible'));

    // Start counter

    animateCounters();

  }, 2000);

});



/* ── 2. THREE.JS PARTICLE FIELD ──────────────────────────── */

(function initThree() {

  const canvas = document.getElementById('three-canvas');

  if (!canvas || typeof THREE === 'undefined') return;



  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  renderer.setSize(window.innerWidth, window.innerHeight);



  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);

  camera.position.z = 5;



  /* Particles */

  const COUNT = 260;

  const geometry = new THREE.BufferGeometry();

  const positions = new Float32Array(COUNT * 3);

  const colors = new Float32Array(COUNT * 3);

  const sizes = new Float32Array(COUNT);



  const palette = [

    new THREE.Color('#00f5ff'),

    new THREE.Color('#00ff88'),

    new THREE.Color('#7b61ff'),

  ];



  for (let i = 0; i < COUNT; i++) {

    positions[i * 3]     = (Math.random() - 0.5) * 18;

    positions[i * 3 + 1] = (Math.random() - 0.5) * 12;

    positions[i * 3 + 2] = (Math.random() - 0.5) * 8;



    const c = palette[Math.floor(Math.random() * palette.length)];

    colors[i * 3]     = c.r;

    colors[i * 3 + 1] = c.g;

    colors[i * 3 + 2] = c.b;



    sizes[i] = Math.random() * 2 + 0.5;

  }



  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));



  /* Custom shader material for circular glowing points */

  const material = new THREE.ShaderMaterial({

    uniforms: { time: { value: 0 } },

    vertexShader: `

      attribute float size;

      attribute vec3 color;

      varying vec3 vColor;

      uniform float time;

      void main() {

        vColor = color;

        vec3 p = position;

        p.y += sin(time * 0.4 + position.x * 0.5) * 0.15;

        p.x += cos(time * 0.3 + position.z * 0.4) * 0.1;

        vec4 mv = modelViewMatrix * vec4(p, 1.0);

        gl_Position = projectionMatrix * mv;

        gl_PointSize = size * (280.0 / -mv.z);

      }

    `,

    fragmentShader: `

      varying vec3 vColor;

      void main() {

        float d = length(gl_PointCoord - vec2(0.5));

        if (d > 0.5) discard;

        float alpha = smoothstep(0.5, 0.1, d) * 0.75;

        gl_FragColor = vec4(vColor, alpha);

      }

    `,

    transparent: true,

    depthWrite: false,

    blending: THREE.AdditiveBlending,

    vertexColors: true,

  });



  const particles = new THREE.Points(geometry, material);

  scene.add(particles);



  /* Mouse parallax */

  let mx = 0, my = 0;

  document.addEventListener('mousemove', e => {

    mx = (e.clientX / window.innerWidth - 0.5) * 2;

    my = (e.clientY / window.innerHeight - 0.5) * 2;

  });



  /* Resize */

  window.addEventListener('resize', () => {

    camera.aspect = window.innerWidth / window.innerHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(window.innerWidth, window.innerHeight);

  });



  /* Render loop - optimized to pause when offscreen */
  const clock = new THREE.Clock();
  let isHeroVisible = true;

  if ('IntersectionObserver' in window) {
    const heroEl = document.getElementById('hero');
    if (heroEl) {
      const heroObs = new IntersectionObserver(([entry]) => {
        isHeroVisible = entry.isIntersecting;
      }, { threshold: 0.05 });
      heroObs.observe(heroEl);
    }
  }

  function animate() {
    requestAnimationFrame(animate);
    if (!isHeroVisible) return; // Save battery & GPU when scrolled down

    const t = clock.getElapsedTime();
    material.uniforms.time.value = t;
    particles.rotation.y = t * 0.025 + mx * 0.08;
    particles.rotation.x = my * 0.04;
    renderer.render(scene, camera);
  }

  animate();
})();



/* ── 3. NAVBAR SCROLL BEHAVIOUR ──────────────────────────── */

const navbar = document.getElementById('navbar');

const SCROLL_THRESHOLD = 60;



const updateNavbar = () => {

  if (window.scrollY > SCROLL_THRESHOLD) {

    navbar.classList.add('scrolled');

  } else {

    navbar.classList.remove('scrolled');

  }

};

window.addEventListener('scroll', updateNavbar, { passive: true });

updateNavbar();



/* ── 4. HAMBURGER MOBILE MENU ────────────────────────────── */

const hamburger = document.getElementById('hamburger');

const navLinks  = document.getElementById('nav-links');



hamburger.addEventListener('click', () => {

  const open = navLinks.classList.toggle('open');

  hamburger.setAttribute('aria-expanded', String(open));

  // Animate hamburger → X

  const spans = hamburger.querySelectorAll('span');

  if (open) {

    spans[0].style.transform = 'rotate(45deg) translate(5px, 6px)';

    spans[1].style.opacity   = '0';

    spans[2].style.transform = 'rotate(-45deg) translate(5px, -6px)';

  } else {

    spans[0].style.transform = '';

    spans[1].style.opacity   = '';

    spans[2].style.transform = '';

  }

});



// Close on link click

navLinks.querySelectorAll('.nav-link').forEach(link => {

  link.addEventListener('click', () => {

    navLinks.classList.remove('open');

    hamburger.setAttribute('aria-expanded', 'false');

    const spans = hamburger.querySelectorAll('span');

    spans[0].style.transform = '';

    spans[1].style.opacity   = '';

    spans[2].style.transform = '';

  });

});



/* ── 4b. LOGIN DROPDOWN ──────────────────────────────────── */

const loginDropdown = document.getElementById('login-dropdown');

const loginToggle   = document.getElementById('login-toggle');

const loginMenu     = document.getElementById('login-menu');



if (loginToggle && loginDropdown) {

  loginToggle.addEventListener('click', (e) => {

    e.stopPropagation();

    const isOpen = loginDropdown.classList.toggle('open');

    loginToggle.setAttribute('aria-expanded', String(isOpen));

  });



  // Close when clicking outside

  document.addEventListener('click', (e) => {

    if (!loginDropdown.contains(e.target)) {

      loginDropdown.classList.remove('open');

      loginToggle.setAttribute('aria-expanded', 'false');

    }

  });



  // Close on Escape

  document.addEventListener('keydown', (e) => {

    if (e.key === 'Escape') {

      loginDropdown.classList.remove('open');

      loginToggle.setAttribute('aria-expanded', 'false');

    }

  });

}



/* ── 5. DARK / LIGHT MODE TOGGLE ─────────────────────────── */

const themeToggle = document.getElementById('theme-toggle');

const html = document.documentElement;



// Persist preference

const savedTheme = localStorage.getItem('ns-theme') || 'light';

html.setAttribute('data-theme', savedTheme);



themeToggle.addEventListener('click', () => {

  const current = html.getAttribute('data-theme');

  const next = current === 'dark' ? 'light' : 'dark';

  html.setAttribute('data-theme', next);

  localStorage.setItem('ns-theme', next);

});



/* ── 6. VIDEO PLAY / PAUSE CONTROL ───────────────────────── */

const video    = document.getElementById('hero-video');

const videoBtn = document.getElementById('video-ctrl');

const videoIcon = document.getElementById('video-ctrl-icon');



const pauseSVG = `<path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd"/>`;

const playSVG  = `<path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clip-rule="evenodd"/>`;



if (video && videoBtn) {

  videoBtn.addEventListener('click', () => {

    if (video.paused) {

      video.play();

      videoIcon.innerHTML = pauseSVG;

      videoBtn.setAttribute('aria-label', 'Pause video');

    } else {

      video.pause();

      videoIcon.innerHTML = playSVG;

      videoBtn.setAttribute('aria-label', 'Play video');

    }

  });

}



// Loop the last second of the video
if (video) {
  const runLoop = () => {
    if (!video.duration) return;
    const loopStartTime = Math.max(0, video.duration - 1.0);
    video.currentTime = loopStartTime;
    video.play().catch(() => {});
  };

  video.addEventListener('timeupdate', () => {
    if (!video.duration) return;
    const loopStartTime = Math.max(0, video.duration - 1.0);
    if (video.currentTime >= video.duration - 0.25) {
      video.currentTime = loopStartTime;
      video.play().catch(() => {});
    }
  });

  video.addEventListener('ended', runLoop);
}



/* ── 7. MOUSE PARALLAX FOR FLOATING ICONS ────────────────── */

const floatIcons = document.querySelectorAll('.float-icon');

let rafParallax;



document.addEventListener('mousemove', e => {

  cancelAnimationFrame(rafParallax);

  rafParallax = requestAnimationFrame(() => {

    const cx = window.innerWidth  / 2;

    const cy = window.innerHeight / 2;

    const dx = (e.clientX - cx) / cx;

    const dy = (e.clientY - cy) / cy;



    floatIcons.forEach(icon => {

      const depth = parseFloat(icon.dataset.depth || 0.3);

      const tx = dx * depth * 28;

      const ty = dy * depth * 16;

      icon.style.transform = `translate(${tx}px, ${ty}px)`;

    });

  });

});



/* ── 8. 3D CARD TILT EFFECT ──────────────────────────────── */

const tiltCards = document.querySelectorAll('.tilt-card');



tiltCards.forEach(card => {

  card.addEventListener('mousemove', e => {

    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left - rect.width  / 2;

    const y = e.clientY - rect.top  - rect.height / 2;

    const rotY =  (x / (rect.width  / 2)) * 8;

    const rotX = -(y / (rect.height / 2)) * 8;

    card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(4px) translateY(-6px)`;

  });



  card.addEventListener('mouseleave', () => {

    card.style.transform = '';

    card.style.transition = 'transform 0.5s cubic-bezier(0.4,0,0.2,1)';

    setTimeout(() => { card.style.transition = ''; }, 500);

  });

});



/* ── 9. INTERSECTION OBSERVER — SCROLL REVEALS ───────────── */

const revealItems = document.querySelectorAll('.reveal-card, .reveal-step, .service-card');



const revealObserver = new IntersectionObserver(entries => {

  entries.forEach((entry, i) => {

    if (entry.isIntersecting) {

      const delay = entry.target.dataset.revealDelay || 0;

      setTimeout(() => {

        entry.target.classList.add('revealed');

      }, delay);

      revealObserver.unobserve(entry.target);

    }

  });

}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });



// Stagger cards in grid

document.querySelectorAll('.services-grid .service-card').forEach((card, i) => {

  card.dataset.revealDelay = i * 80;

});

document.querySelectorAll('.testimonials-carousel-container .testimonial-card').forEach((card, i) => {

  card.dataset.revealDelay = i * 100;

});



revealItems.forEach(el => revealObserver.observe(el));



/* ── 10. HERO STAT COUNTER ANIMATION ─────────────────────── */

function animateCounters() {

  document.querySelectorAll('.stat-num').forEach(el => {

    const target = parseInt(el.dataset.target, 10);

    if (isNaN(target)) return;



    let start = 0;

    const duration = 1800;

    const startTime = performance.now();



    function tick(now) {

      const progress = Math.min((now - startTime) / duration, 1);

      const eased = 1 - Math.pow(1 - progress, 3);

      el.textContent = Math.floor(eased * target);

      if (progress < 1) requestAnimationFrame(tick);

      else el.textContent = target;

    }

    requestAnimationFrame(tick);

  });

}



/* ── 11. BOOKING FORM → AUTH GATE ────────────────────────── */



// Store pending booking data

let pendingBooking = null;





/* ── 12. TOAST HELPER ────────────────────────────────────── */

function showToast(message, type = 'success') {

  const toast = document.getElementById('toast');

  toast.textContent = message;

  toast.className = `toast ${type}`;

  toast.classList.add('show');

  setTimeout(() => toast.classList.remove('show'), 4000);

}



/* ── 13. SMOOTH SCROLL FOR HASH LINKS ────────────────────── */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

  anchor.addEventListener('click', e => {

    const target = document.querySelector(anchor.getAttribute('href'));

    if (target) {

      e.preventDefault();

      const top = target.getBoundingClientRect().top + window.scrollY - parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h'), 10);

      window.scrollTo({ top, behavior: 'smooth' });

    }

  });

});



/* ── 14. ACTIVE NAV LINK ON SCROLL ───────────────────────── */

const sections = document.querySelectorAll('section[id]');

const navAnchors = document.querySelectorAll('.nav-link');



const activateNavLink = () => {

  const scrollPos = window.scrollY + parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h'), 10) + 40;

  sections.forEach(section => {

    if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {

      navAnchors.forEach(a => {

        a.classList.toggle('active', a.getAttribute('href') === `#${section.id}`);

      });

    }

  });

};

window.addEventListener('scroll', activateNavLink, { passive: true });



/* ── 15. SET MIN DATE FOR BOOKING INPUT ──────────────────── */

const dateInput = document.getElementById('f-date');

if (dateInput) {

  const today = new Date();

  const yyyy = today.getFullYear();

  const mm = String(today.getMonth() + 1).padStart(2, '0');

  const dd = String(today.getDate()).padStart(2, '0');

  dateInput.min = `${yyyy}-${mm}-${dd}`;

}











/* ── 16. FAQ ACCORDION ───────────────────────────────────── */
document.querySelectorAll('.faq-question').forEach(button => {
  button.addEventListener('click', () => {
    const item = button.parentElement;
    const answer = item.querySelector('.faq-answer');
    
    document.querySelectorAll('.faq-item').forEach(otherItem => {
      if (otherItem !== item) {
        otherItem.classList.remove('active');
        otherItem.querySelector('.faq-answer').style.maxHeight = null;
      }
    });
    item.classList.toggle('active');
    if (item.classList.contains('active')) {
      answer.style.maxHeight = answer.scrollHeight + "px";
    } else {
      answer.style.maxHeight = null;
    }
  });
});

/* ── 17. HOW IT WORKS ZIGZAG TIMELINE ────────────────────── */
function initHowItWorksTimeline() {
  const timeline = document.getElementById('hiw-timeline');
  const svg = document.getElementById('hiw-road-svg');
  const pathBg = document.getElementById('hiw-road-bg');
  const pathFill = document.getElementById('hiw-road-fill');
  const dots = document.querySelectorAll('.hiw-dot');
  const cards = document.querySelectorAll('.hiw-card');
  const steps = document.querySelectorAll('.hiw-step');

  if (!timeline || !svg || !pathBg || !pathFill || dots.length === 0) return;

  let pathLength = 0;

  function drawPath() {
    const timelineRect = timeline.getBoundingClientRect();
    let d = '';

    dots.forEach((dot, index) => {
      const dotRect = dot.getBoundingClientRect();
      const x = dotRect.left - timelineRect.left + (dotRect.width / 2);
      const y = dotRect.top - timelineRect.top + (dotRect.height / 2);

      if (index === 0) {
        d += `M ${x} ${y} `;
      } else {
        const prevDot = dots[index - 1];
        const prevRect = prevDot.getBoundingClientRect();
        const prevX = prevRect.left - timelineRect.left + (prevRect.width / 2);
        const prevY = prevRect.top - timelineRect.top + (prevRect.height / 2);
        
        // Horizontal S-Curve (leaves dot horizontally, enters next dot horizontally)
        const cp1x = prevX + (x - prevX) / 2;
        const cp1y = prevY;
        const cp2x = prevX + (x - prevX) / 2;
        const cp2y = y;
        
        d += `C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${x} ${y} `;
      }
    });

    pathBg.setAttribute('d', d);
    pathFill.setAttribute('d', d);

    pathLength = pathBg.getTotalLength();
    pathFill.style.strokeDasharray = pathLength;
    pathFill.style.strokeDashoffset = pathLength;
  }

  function updateScroll() {
    const timelineRect = timeline.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    
    // Calculate how far down the timeline we've scrolled
    // Start drawing when the top of the timeline is halfway down the screen
    const scrollPos = windowHeight * 0.6 - timelineRect.top;
    let progress = Math.max(0, Math.min(1, scrollPos / timelineRect.height));

    // Update SVG stroke
    const drawLength = pathLength * progress;
    pathFill.style.strokeDashoffset = pathLength - drawLength;

    // Activate dots and cards
    dots.forEach((dot, index) => {
      const dotRect = dot.getBoundingClientRect();
      const dotY = dotRect.top - timelineRect.top + (dotRect.height / 2);
      
      if (scrollPos >= dotY - 5) {
        dot.classList.add('hiw-dot--active');
        if (cards[index]) cards[index].classList.add('hiw-card--visible');
      } else {
        dot.classList.remove('hiw-dot--active');
        if (cards[index]) cards[index].classList.remove('hiw-card--visible');
      }
    });
  }

  // Initial draw and events
  setTimeout(drawPath, 100);
  window.addEventListener('resize', drawPath);
  window.addEventListener('scroll', updateScroll, { passive: true });
}

document.addEventListener('DOMContentLoaded', initHowItWorksTimeline);
window.addEventListener('load', initHowItWorksTimeline);

/* ── 12. TESTIMONIALS 3D ROTATION CAROUSEL ────────────────── */
function initTestimonialsCarousel() {
  const container = document.querySelector('.testimonials-carousel-container');
  if (!container) return;

  const track = container.querySelector('.testimonials-carousel-track');
  const cards = Array.from(container.querySelectorAll('.testimonial-card'));
  if (!cards.length) return;

  let currentIndex = 0;
  let autoRotateInterval;

  function updateCarousel() {
    const isMobile = window.innerWidth < 700;
    const radius = isMobile ? 90 : 360;
    const numCards = cards.length;

    cards.forEach((card, index) => {
      // Calculate angle offset relative to current active index
      const angle = ((index - currentIndex) * (2 * Math.PI)) / numCards;

      // X: horizontal shift along circle circumference
      // Z: depth scale (negative pushes it back into screen)
      const x = Math.sin(angle) * radius;
      const z = (Math.cos(angle) - 1) * radius;

      // Scale and opacity relative to Z-depth (front cards are larger/fully visible)
      const cosVal = Math.cos(angle);
      const scale = 0.75 + 0.25 * (cosVal + 1) / 2;
      const opacity = 0.4 + 0.6 * (cosVal + 1) / 2;

      // Transform translation and scaling
      card.style.transform = `translate(-50%, -50%) translate3d(${x}px, 0, ${z}px) scale(${scale})`;
      card.style.opacity = opacity;
      
      // Keep pointer events enabled so hover highlights work on all cards
      card.style.pointerEvents = 'auto';

      if (index === currentIndex) {
        card.classList.add('active-card');
      } else {
        card.classList.remove('active-card');
      }
    });
  }

  function nextCard() {
    currentIndex = (currentIndex + 1) % cards.length;
    updateCarousel();
  }

  // Auto-rotation every 4 seconds
  function startAutoRotate() {
    stopAutoRotate();
    autoRotateInterval = setInterval(nextCard, 4000);
  }

  function stopAutoRotate() {
    if (autoRotateInterval) clearInterval(autoRotateInterval);
  }

  // Click handler to bring clicked card to front
  cards.forEach((card, index) => {
    card.addEventListener('click', () => {
      currentIndex = index;
      updateCarousel();
      startAutoRotate();
    });
  });

  // Event bindings
  container.addEventListener('mouseenter', stopAutoRotate);
  container.addEventListener('mouseleave', startAutoRotate);
  window.addEventListener('resize', updateCarousel);

  // Initialize
  updateCarousel();
  startAutoRotate();
}

document.addEventListener('DOMContentLoaded', initTestimonialsCarousel);
window.addEventListener('load', initTestimonialsCarousel);




/* ── 18. SERVICES CAROUSEL — VERTICAL SCROLL PASS-THROUGH ── */
(function initServicesScrollFix() {
  const grid = document.getElementById('services-grid');
  if (!grid) return;

  let startX = 0;
  let startY = 0;
  let isDecided = false;
  let isHorizontal = false;

  grid.addEventListener('touchstart', function(e) {
    const t = e.touches[0];
    startX = t.clientX;
    startY = t.clientY;
    isDecided = false;
    isHorizontal = false;
  }, { passive: true });

  grid.addEventListener('touchmove', function(e) {
    if (!isDecided) {
      const dx = Math.abs(e.touches[0].clientX - startX);
      const dy = Math.abs(e.touches[0].clientY - startY);

      // Need at least 5px movement to decide direction
      if (dx < 5 && dy < 5) return;

      isDecided = true;
      isHorizontal = dx > dy;
    }

    if (!isHorizontal) {
      // Vertical swipe — stop the carousel from consuming it
      // Manually scroll the page instead
      const dy = startY - e.touches[0].clientY;
      window.scrollBy({ top: dy, behavior: 'instant' });
      startY = e.touches[0].clientY;
      startX = e.touches[0].clientX;
    }
  }, { passive: true });

})();
