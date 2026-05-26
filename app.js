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



  /* Render loop */

  const clock = new THREE.Clock();

  function animate() {

    // requestAnimationFrame(animate);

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

const savedTheme = localStorage.getItem('ns-theme') || 'dark';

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

document.querySelectorAll('.testimonials-grid .reveal-card').forEach((card, i) => {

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

/* ── 17. INTERACTIVE 3D LIVE SIMULATION ENGINE ──────────────── */
(function initLive3DSimulation() {
  const modal = document.getElementById('flow-3d-modal');
  const openBtn = document.getElementById('view-3d-flow-btn');
  const closeBtn = document.getElementById('close-3d-modal');
  const playBtn = document.getElementById('sim-play-btn');
  const resetBtn = document.getElementById('sim-reset-btn');
  const canvas = document.getElementById('flow-3d-canvas');
  const statusLog = document.getElementById('sim-status-log');

  if (!modal || !openBtn || !closeBtn || !canvas) return;

  if (typeof THREE === 'undefined') {
    openBtn.addEventListener('click', () => {
      alert("Three.js library is not loaded. We have downloaded 'three.min.js' locally to C:\\NEON-SERVE\\three.min.js. Please verify that this file is present and reload the page.");
    });
    return;
  }

  let scene, camera, renderer, animationFrameId;
  let isPlaying = true;
  let simTime = 0;
  let simPhase = 0; // 0: Idle, 1: Request, 2: Process, 3: Allot, 4: Journey/Dispatch, 5: Success, 6: Satisfaction
  let phaseTimer = 0;

  // Nodes in our digital city
  let hubNode;
  let customerNodes = [];
  let techNodes = [];
  let connectionLines = [];
  let flowParticles = [];
  let starParticles = [];
  let gridHelper;

  // Interactive mouse drag rotation
  let isDragging = false;
  let previousMousePosition = { x: 0, y: 0 };
  let targetRotation = { x: 0.3, y: 0.5 };
  let currentRotation = { x: 0.3, y: 0.5 };

  // Sample data for simulation
  const customersData = [
    { name: 'Priya Sharma (Pune)', service: 'Deep Cleaning', color: 0x00f5ff, pos: new THREE.Vector3(-3.5, 0.5, 2.5), techName: 'Amit (Cleaner)' },
    { name: 'Rohan Mehta (Mumbai)', service: 'Plumbing Service', color: 0x00ff88, pos: new THREE.Vector3(3.8, -0.2, 3.2), techName: 'Ravi (Plumber)' },
    { name: 'Arjun Patel (Bengaluru)', service: 'Electrical Fix', color: 0x7b61ff, pos: new THREE.Vector3(-2.8, -0.6, -3.5), techName: 'Vikram (Electrician)' }
  ];

  const techsData = [
    { name: 'Amit (Cleaner)', type: 'cleaning', color: 0x00f5ff, pos: new THREE.Vector3(-1.8, 1.8, -1.5) },
    { name: 'Ravi (Plumber)', type: 'plumbing', color: 0x00ff88, pos: new THREE.Vector3(2.5, 1.2, -2.2) },
    { name: 'Vikram (Electrician)', type: 'electrical', color: 0x7b61ff, pos: new THREE.Vector3(3.2, -1.5, 1.2) }
  ];

  let currentActiveCustomerIdx = 0;

  function updateLog(message, color = '#ffffff') {
    if (!statusLog) return;
    const div = document.createElement('div');
    div.style.color = color;
    div.innerHTML = `&gt; ${message}`;
    statusLog.appendChild(div);
    if (statusLog.children.length > 5) {
      statusLog.removeChild(statusLog.firstChild);
    }
  }

  // --- THREE.JS INITIALIZATION ---
  function setupThree() {
    scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x04060c, 0.04);

    camera = new THREE.PerspectiveCamera(45, canvas.clientWidth / canvas.clientHeight, 0.1, 100);
    camera.position.set(0, 7, 13);
    camera.lookAt(0, 0, 0);

    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.2);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0x00f5ff, 0.8);
    dirLight.position.set(5, 10, 7);
    scene.add(dirLight);

    const pointLight = new THREE.PointLight(0x7b61ff, 1.5, 20);
    pointLight.position.set(0, 2, 0);
    scene.add(pointLight);

    // Waving Cyber Grid floor
    gridHelper = new THREE.GridHelper(24, 24, 0x00f5ff, 0x1c2b4d);
    gridHelper.position.y = -1.5;
    gridHelper.material.opacity = 0.4;
    gridHelper.material.transparent = true;
    scene.add(gridHelper);

    buildSceneElements();
  }

  function buildSceneElements() {
    // 1. NeonServe Central Hub Core
    const hubGeo = new THREE.IcosahedronGeometry(0.8, 2);
    const hubMat = new THREE.MeshPhongMaterial({
      color: 0x00f5ff,
      emissive: 0x00f5ff,
      emissiveIntensity: 0.5,
      wireframe: true,
      transparent: true,
      opacity: 0.8
    });
    hubNode = new THREE.Mesh(hubGeo, hubMat);
    scene.add(hubNode);

    // Inner core glowing sphere
    const innerGeo = new THREE.SphereGeometry(0.4, 16, 16);
    const innerMat = new THREE.MeshBasicMaterial({ color: 0x00f5ff });
    const innerCore = new THREE.Mesh(innerGeo, innerMat);
    hubNode.add(innerCore);

    // Outer rotating server ring
    const ringGeo = new THREE.TorusGeometry(1.2, 0.05, 8, 48);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x7b61ff, transparent: true, opacity: 0.5 });
    const outerRing = new THREE.Mesh(ringGeo, ringMat);
    outerRing.rotation.x = Math.PI / 2;
    hubNode.add(outerRing);

    // 2. Customer Nodes
    customersData.forEach((data, index) => {
      const group = new THREE.Group();
      group.position.copy(data.pos);

      // Node sphere
      const sphereGeo = new THREE.SphereGeometry(0.32, 16, 16);
      const sphereMat = new THREE.MeshPhongMaterial({
        color: data.color,
        emissive: data.color,
        emissiveIntensity: 0.3
      });
      const mesh = new THREE.Mesh(sphereGeo, sphereMat);
      group.add(mesh);

      // Glowing orbit halo ring
      const haloGeo = new THREE.RingGeometry(0.42, 0.46, 32);
      const haloMat = new THREE.MeshBasicMaterial({ color: data.color, side: THREE.DoubleSide, transparent: true, opacity: 0.3 });
      const halo = new THREE.Mesh(haloGeo, haloMat);
      halo.rotation.x = Math.PI / 2;
      group.add(halo);

      scene.add(group);
      customerNodes.push({ mesh: group, data, originalColor: data.color });
    });

    // 3. Technician Nodes
    techsData.forEach((data) => {
      const group = new THREE.Group();
      group.position.copy(data.pos);

      // Node octahedron
      const octaGeo = new THREE.OctahedronGeometry(0.3, 0);
      const octaMat = new THREE.MeshPhongMaterial({
        color: 0x8c9baf,
        emissive: 0x8c9baf,
        emissiveIntensity: 0.1
      });
      const mesh = new THREE.Mesh(octaGeo, octaMat);
      group.add(mesh);

      scene.add(group);
      techNodes.push({ mesh: group, data, meshElement: mesh });
    });
  }

  // --- PARTICLE SIMULATOR ---
  function emitFlowParticles(start, end, colorHex, count = 15) {
    for (let i = 0; i < count; i++) {
      const particle = new THREE.Mesh(
        new THREE.SphereGeometry(0.06, 8, 8),
        new THREE.MeshBasicMaterial({ color: colorHex, transparent: true })
      );
      particle.position.copy(start);
      scene.add(particle);

      const delay = i * 0.1;
      flowParticles.push({
        mesh: particle,
        start: start.clone(),
        end: end.clone(),
        progress: -delay,
        speed: 1.2
      });
    }
  }

  function emitSatisfactionStars(origin) {
    const starGeo = new THREE.SphereGeometry(0.05, 6, 6);
    const starColor = new THREE.Color(0xffd700);

    for (let i = 0; i < 20; i++) {
      const star = new THREE.Mesh(
        starGeo,
        new THREE.MeshBasicMaterial({ color: starColor, transparent: true, opacity: 0.9 })
      );
      star.position.copy(origin);
      scene.add(star);

      starParticles.push({
        mesh: star,
        velocity: new THREE.Vector3(
          (Math.random() - 0.5) * 1.2,
          Math.random() * 2.0 + 0.5,
          (Math.random() - 0.5) * 1.2
        ),
        life: 1.0,
        decay: Math.random() * 0.4 + 0.4
      });
    }
  }

  // --- STATE MACHINE MAIN LOOP ---
  function updateSimulation(delta) {
    simTime += delta;
    phaseTimer += delta;

    // Slowly rotate Hub
    if (hubNode) {
      hubNode.rotation.y += delta * 0.5;
      hubNode.rotation.x += delta * 0.15;
    }

    // Animate flow particles
    for (let i = flowParticles.length - 1; i >= 0; i--) {
      const p = flowParticles[i];
      p.progress += delta * p.speed;

      if (p.progress >= 1) {
        scene.remove(p.mesh);
        flowParticles.splice(i, 1);
      } else if (p.progress > 0) {
        // Linear path interpolation
        p.mesh.position.lerpVectors(p.start, p.end, p.progress);
        // Fade in/out
        p.mesh.material.opacity = Math.sin(p.progress * Math.PI);
      }
    }

    // Animate star particles
    for (let i = starParticles.length - 1; i >= 0; i--) {
      const s = starParticles[i];
      s.mesh.position.addScaledVector(s.velocity, delta);
      s.life -= delta * s.decay;

      if (s.life <= 0) {
        scene.remove(s.mesh);
        starParticles.splice(i, 1);
      } else {
        s.mesh.material.opacity = s.life;
        // Gravity sway
        s.velocity.y -= delta * 0.5;
      }
    }

    // Handle states
    const activeCust = customerNodes[currentActiveCustomerIdx];
    const matchingTech = techNodes.find(t => t.data.name === activeCust.data.techName);

    switch (simPhase) {
      case 0: // Idle & select next customer
        phaseTimer = 0;
        simPhase = 1;
        updateLog(`Selecting next dispatch sequence...`, '#8c9baf');
        break;

      case 1: // Customer Emits Service Request
        if (phaseTimer > 2.8) {
          simPhase = 2;
          phaseTimer = 0;
          updateLog(`Hub received request. Running intelligent routing...`, '#ffb300');
        } else if (phaseTimer === delta) {
          // Trigger particle wave
          updateLog(`Customer <b>${activeCust.data.name}</b> requesting <b>${activeCust.data.service}</b>`, activeCust.data.color);
          emitFlowParticles(activeCust.mesh.position, hubNode.position, activeCust.data.color, 15);
        }
        break;

      case 2: // Central Core Processing
        if (hubNode) {
          hubNode.rotation.y += delta * 4; // spin processing fast
        }
        if (phaseTimer > 1.8) {
          simPhase = 3;
          phaseTimer = 0;
          updateLog(`Matching professional found: <b>${matchingTech.data.name}</b>`, '#00ff88');
        }
        break;

      case 3: // Allotment
        if (phaseTimer > 2.0) {
          simPhase = 4;
          phaseTimer = 0;
          updateLog(`Technician successfully allotted. Dispatched to customer location!`, '#00f5ff');
        } else if (phaseTimer === delta) {
          // Glow technician node
          matchingTech.meshElement.material.color.setHex(matchingTech.data.color);
          matchingTech.meshElement.material.emissive.setHex(matchingTech.data.color);
          matchingTech.meshElement.material.emissiveIntensity = 0.8;

          // Flow beam from hub to tech
          emitFlowParticles(hubNode.position, matchingTech.mesh.position, matchingTech.data.color, 12);
        }
        break;

      case 4: // Dispatch Journey
        if (phaseTimer > 2.2) {
          simPhase = 5;
          phaseTimer = 0;
        } else if (phaseTimer === delta) {
          // Flow particles from tech to customer
          emitFlowParticles(matchingTech.mesh.position, activeCust.mesh.position, matchingTech.data.color, 20);
        }
        break;

      case 5: // Success & Arrival
        if (phaseTimer > 1.5) {
          simPhase = 6;
          phaseTimer = 0;
        } else if (phaseTimer === delta) {
          updateLog(`<b>${matchingTech.data.name}</b> arrived at <b>${activeCust.data.name}</b>. Commencing job!`, '#00ff88');
          // Scale customer node ring as arrival success wave
          const ring = activeCust.mesh.children[1];
          ring.scale.set(3, 3, 3);
          ring.material.opacity = 0.8;
        } else {
          // Fade arrival success wave
          const ring = activeCust.mesh.children[1];
          ring.scale.addScalar(delta * 4);
          ring.material.opacity = Math.max(0, ring.material.opacity - delta * 0.8);
        }
        break;

      case 6: // Satisfaction rating!
        if (phaseTimer > 4.5) {
          // Restore node colors & clear stars
          activeCust.mesh.children[0].material.color.setHex(activeCust.originalColor);
          activeCust.mesh.children[0].material.emissiveIntensity = 0.3;
          matchingTech.meshElement.material.color.setHex(0x8c9baf);
          matchingTech.meshElement.material.emissive.setHex(0x8c9baf);
          matchingTech.meshElement.material.emissiveIntensity = 0.1;

          // Move to next active customer
          currentActiveCustomerIdx = (currentActiveCustomerIdx + 1) % customerNodes.length;
          simPhase = 0;
          phaseTimer = 0;
        } else if (phaseTimer === delta) {
          updateLog(`Job complete. Rating: <b>★★★★★</b>. Customer is <b>fully satisfied!</b>`, '#ffd700');
          // Turn customer node green to represent satisfaction success
          activeCust.mesh.children[0].material.color.setHex(0xffd700);
          activeCust.mesh.children[0].material.emissiveIntensity = 1.0;
          emitSatisfactionStars(activeCust.mesh.position);
        }
        break;
    }
  }

  // --- ANIMATION LOOP ---
  const clock = new THREE.Clock();

  function animate() {
    animationFrameId = requestAnimationFrame(animate);

    const delta = Math.min(clock.getDelta(), 0.1); // clamp to prevent logic skips

    if (isPlaying) {
      updateSimulation(delta);
    }

    // Smooth camera rotation rotation interpolation
    currentRotation.x += (targetRotation.x - currentRotation.x) * 0.1;
    currentRotation.y += (targetRotation.y - currentRotation.y) * 0.1;

    const radius = 13.5;
    camera.position.x = radius * Math.sin(currentRotation.y) * Math.cos(currentRotation.x);
    camera.position.z = radius * Math.cos(currentRotation.y) * Math.cos(currentRotation.x);
    camera.position.y = radius * Math.sin(currentRotation.x) + 2.0;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
  }

  // --- INTERACTION HANDLERS ---
  canvas.addEventListener('mousedown', (e) => {
    isDragging = true;
    previousMousePosition = { x: e.clientX, y: e.clientY };
  });

  document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;

    const deltaMove = {
      x: e.clientX - previousMousePosition.x,
      y: e.clientY - previousMousePosition.y
    };

    targetRotation.y -= deltaMove.x * 0.007;
    targetRotation.x = Math.max(-Math.PI / 4, Math.min(Math.PI / 3, targetRotation.x - deltaMove.y * 0.007));

    previousMousePosition = { x: e.clientX, y: e.clientY };
  });

  document.addEventListener('mouseup', () => {
    isDragging = false;
  });

  // Zoom with scrollwheel
  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    camera.position.z = Math.max(8, Math.min(25, camera.position.z + e.deltaY * 0.01));
  }, { passive: false });

  // --- TRIGGER MODAL HANDLERS ---
  openBtn.addEventListener('click', () => {
    modal.classList.add('show');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; // Lock scrolling

    if (!scene) {
      setupThree();
    }

    // Reset loop
    isPlaying = true;
    simTime = 0;
    simPhase = 0;
    phaseTimer = 0;
    currentActiveCustomerIdx = 0;
    if (statusLog) statusLog.innerHTML = '<div>Simulation initialized.</div>';

    clock.getDelta(); // reset clock interval
    animate();
  });

  function shutDownSimulation() {
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = ''; // Unlock scroll

    cancelAnimationFrame(animationFrameId);

    // Clean up Three geometries to avoid memory leak
    if (scene) {
      flowParticles.forEach(p => scene.remove(p.mesh));
      starParticles.forEach(s => scene.remove(s.mesh));
      flowParticles = [];
      starParticles = [];
    }
  }

  closeBtn.addEventListener('click', shutDownSimulation);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) shutDownSimulation();
  });

  // Play Pause controls
  playBtn.addEventListener('click', () => {
    isPlaying = !isPlaying;
    playBtn.textContent = isPlaying ? 'Pause' : 'Resume';
    playBtn.classList.toggle('sim-btn-primary', !isPlaying);
  });

  resetBtn.addEventListener('click', () => {
    // Clear particles
    if (scene) {
      flowParticles.forEach(p => scene.remove(p.mesh));
      starParticles.forEach(s => scene.remove(s.mesh));
    }
    flowParticles = [];
    starParticles = [];

    // Reset colors
    customerNodes.forEach(c => {
      c.mesh.children[0].material.color.setHex(c.originalColor);
      c.mesh.children[0].material.emissiveIntensity = 0.3;
    });
    techNodes.forEach(t => {
      t.meshElement.material.color.setHex(0x8c9baf);
      t.meshElement.material.emissive.setHex(0x8c9baf);
      t.meshElement.material.emissiveIntensity = 0.1;
    });

    simPhase = 0;
    phaseTimer = 0;
    currentActiveCustomerIdx = 0;
    isPlaying = true;
    playBtn.textContent = 'Pause';
    playBtn.classList.add('sim-btn-primary');
    if (statusLog) statusLog.innerHTML = '<div>Simulation restarted.</div>';
  });

  // Window Resize
  window.addEventListener('resize', () => {
    if (!renderer || !camera || !canvas) return;
    camera.aspect = canvas.clientWidth / canvas.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
  });

})();


