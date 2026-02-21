/* ============================================================
   TRINITY DRIVING SCHOOL — Main Application Script
   Three.js 3D Scene + Interactivity
   ============================================================ */

(function () {
  'use strict';

  // ===== THREE.JS HERO SCENE =====
  function initHeroScene() {
    const canvas = document.getElementById('heroCanvas');
    if (!canvas) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);

    camera.position.set(0, 3, 12);
    camera.lookAt(0, 0, 0);

    // Ambient Light
    const ambientLight = new THREE.AmbientLight(0x4DA8DA, 0.4);
    scene.add(ambientLight);

    // Point Lights
    const pointLight1 = new THREE.PointLight(0x4DA8DA, 1.5, 50);
    pointLight1.position.set(10, 8, 10);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x6FE5FF, 1.0, 50);
    pointLight2.position.set(-10, 5, -5);
    scene.add(pointLight2);

    const pointLight3 = new THREE.PointLight(0x0A1F44, 0.8, 40);
    pointLight3.position.set(0, -5, 8);
    scene.add(pointLight3);

    // ===== BUILD 3D CAR =====
    const carGroup = new THREE.Group();

    // Car Body (lower)
    const bodyGeometry = new THREE.BoxGeometry(4.5, 0.8, 2);
    const bodyMaterial = new THREE.MeshPhongMaterial({
      color: 0x0A1F44,
      shininess: 120,
      specular: 0x4DA8DA,
    });
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    body.position.y = 0.6;
    carGroup.add(body);

    // Car Cabin (upper)
    const cabinGeometry = new THREE.BoxGeometry(2.4, 0.7, 1.7);
    const cabinMaterial = new THREE.MeshPhongMaterial({
      color: 0x14397A,
      shininess: 150,
      specular: 0x6FE5FF,
      transparent: true,
      opacity: 0.9,
    });
    const cabin = new THREE.Mesh(cabinGeometry, cabinMaterial);
    cabin.position.set(-0.2, 1.35, 0);
    carGroup.add(cabin);

    // Windshield (front glass)
    const windshieldGeometry = new THREE.PlaneGeometry(1.6, 0.6);
    const windshieldMaterial = new THREE.MeshPhongMaterial({
      color: 0x4DA8DA,
      transparent: true,
      opacity: 0.35,
      shininess: 200,
      side: THREE.DoubleSide,
    });
    const windshield = new THREE.Mesh(windshieldGeometry, windshieldMaterial);
    windshield.position.set(1.0, 1.35, 0);
    windshield.rotation.y = Math.PI / 2;
    carGroup.add(windshield);

    // Rear glass
    const rearGlass = windshield.clone();
    rearGlass.position.set(-1.4, 1.35, 0);
    carGroup.add(rearGlass);

    // Wheels
    const wheelGeometry = new THREE.CylinderGeometry(0.35, 0.35, 0.3, 24);
    const wheelMaterial = new THREE.MeshPhongMaterial({
      color: 0x1a1a2e,
      shininess: 30,
    });

    const wheelPositions = [
      { x: 1.5, y: 0.15, z: 1.1 },
      { x: 1.5, y: 0.15, z: -1.1 },
      { x: -1.5, y: 0.15, z: 1.1 },
      { x: -1.5, y: 0.15, z: -1.1 },
    ];

    const wheels = [];
    wheelPositions.forEach(pos => {
      const wheel = new THREE.Mesh(wheelGeometry, wheelMaterial);
      wheel.position.set(pos.x, pos.y, pos.z);
      wheel.rotation.x = Math.PI / 2;
      carGroup.add(wheel);
      wheels.push(wheel);

      // Hub cap
      const hubGeometry = new THREE.CylinderGeometry(0.15, 0.15, 0.32, 12);
      const hubMaterial = new THREE.MeshPhongMaterial({
        color: 0x4DA8DA,
        shininess: 100,
      });
      const hubcap = new THREE.Mesh(hubGeometry, hubMaterial);
      hubcap.position.set(pos.x, pos.y, pos.z);
      hubcap.rotation.x = Math.PI / 2;
      carGroup.add(hubcap);
    });

    // Headlights
    const headlightGeometry = new THREE.SphereGeometry(0.12, 16, 16);
    const headlightMaterial = new THREE.MeshBasicMaterial({ color: 0x6FE5FF });

    [{ z: 0.65 }, { z: -0.65 }].forEach(pos => {
      const headlight = new THREE.Mesh(headlightGeometry, headlightMaterial);
      headlight.position.set(2.3, 0.65, pos.z);
      carGroup.add(headlight);

      // Headlight glow
      const glowLight = new THREE.PointLight(0x6FE5FF, 0.5, 5);
      glowLight.position.set(2.6, 0.65, pos.z);
      carGroup.add(glowLight);
    });

    // Tail lights
    const taillightMaterial = new THREE.MeshBasicMaterial({ color: 0xff3b3b });
    [{ z: 0.65 }, { z: -0.65 }].forEach(pos => {
      const taillight = new THREE.Mesh(headlightGeometry, taillightMaterial);
      taillight.position.set(-2.3, 0.65, pos.z);
      carGroup.add(taillight);
    });

    // Roof edge accent
    const roofEdgeGeometry = new THREE.BoxGeometry(2.5, 0.04, 1.75);
    const roofEdgeMaterial = new THREE.MeshBasicMaterial({
      color: 0x4DA8DA,
      transparent: true,
      opacity: 0.5,
    });
    const roofEdge = new THREE.Mesh(roofEdgeGeometry, roofEdgeMaterial);
    roofEdge.position.set(-0.2, 1.72, 0);
    carGroup.add(roofEdge);

    carGroup.position.y = -0.5;
    scene.add(carGroup);

    // ===== ROAD SURFACE =====
    const roadGeometry = new THREE.PlaneGeometry(60, 60);
    const roadMaterial = new THREE.MeshPhongMaterial({
      color: 0x050d1a,
      shininess: 10,
    });
    const road = new THREE.Mesh(roadGeometry, roadMaterial);
    road.rotation.x = -Math.PI / 2;
    road.position.y = -0.25;
    scene.add(road);

    // Road markings
    for (let i = -15; i < 16; i += 3) {
      const markGeometry = new THREE.PlaneGeometry(1.5, 0.1);
      const markMaterial = new THREE.MeshBasicMaterial({
        color: 0x4DA8DA,
        transparent: true,
        opacity: 0.25,
      });
      const mark = new THREE.Mesh(markGeometry, markMaterial);
      mark.rotation.x = -Math.PI / 2;
      mark.position.set(i, -0.23, 0);
      scene.add(mark);
    }

    // ===== FLOATING PARTICLES =====
    const particlesCount = 250;
    const particlesGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particlesCount * 3);
    const particleSizes = new Float32Array(particlesCount);

    for (let i = 0; i < particlesCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 40;
      positions[i * 3 + 1] = Math.random() * 20 - 2;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 40;
      particleSizes[i] = Math.random() * 3 + 1;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeometry.setAttribute('size', new THREE.BufferAttribute(particleSizes, 1));

    const particlesMaterial = new THREE.PointsMaterial({
      color: 0x4DA8DA,
      size: 0.08,
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particles);

    // ===== GLOWING RINGS =====
    for (let i = 0; i < 3; i++) {
      const ringGeometry = new THREE.TorusGeometry(5 + i * 3, 0.03, 8, 80);
      const ringMaterial = new THREE.MeshBasicMaterial({
        color: 0x4DA8DA,
        transparent: true,
        opacity: 0.08 - i * 0.02,
      });
      const ring = new THREE.Mesh(ringGeometry, ringMaterial);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = -0.2;
      scene.add(ring);
    }

    // ===== MOUSE TRACKING =====
    let mouseX = 0, mouseY = 0;
    let targetMouseX = 0, targetMouseY = 0;

    document.addEventListener('mousemove', (e) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    // ===== ANIMATION LOOP =====
    const clock = new THREE.Clock();

    function animate() {
      requestAnimationFrame(animate);

      const elapsed = clock.getElapsedTime();

      // Smooth mouse interpolation
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      // Rotate the car gently
      carGroup.rotation.y = Math.PI * 0.25 + Math.sin(elapsed * 0.4) * 0.15 + mouseX * 0.3;
      carGroup.position.y = -0.5 + Math.sin(elapsed * 0.8) * 0.08;

      // Rotate wheels
      wheels.forEach(wheel => {
        wheel.rotation.z += 0.03;
      });

      // Animate particles
      const positionsArr = particlesGeometry.attributes.position.array;
      for (let i = 0; i < particlesCount; i++) {
        positionsArr[i * 3 + 1] += Math.sin(elapsed + i) * 0.003;
      }
      particlesGeometry.attributes.position.needsUpdate = true;

      // Camera subtle movement
      camera.position.x = mouseX * 1.5;
      camera.position.y = 3 + mouseY * -0.8;
      camera.lookAt(0, 0, 0);

      // Animate lights
      pointLight1.position.x = Math.sin(elapsed * 0.5) * 10;
      pointLight2.position.z = Math.cos(elapsed * 0.3) * 10;

      renderer.render(scene, camera);
    }

    animate();

    // ===== RESIZE HANDLER =====
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      }, 100);
    });
  }

  // ===== NAVBAR SCROLL EFFECT =====
  function initNavbar() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    const links = navLinks?.querySelectorAll('.nav-link');

    // Scroll detection
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
      const currentScroll = window.pageYOffset;
      if (currentScroll > 60) {
        navbar?.classList.add('scrolled');
      } else {
        navbar?.classList.remove('scrolled');
      }
      lastScroll = currentScroll;
    });

    // Hamburger toggle
    hamburger?.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks?.classList.toggle('open');
      document.body.style.overflow = navLinks?.classList.contains('open') ? 'hidden' : '';
    });

    // Close mobile menu on link click
    links?.forEach(link => {
      link.addEventListener('click', () => {
        hamburger?.classList.remove('active');
        navLinks?.classList.remove('open');
        document.body.style.overflow = '';
      });
    });

    // Active link tracking
    const sections = document.querySelectorAll('section[id]');
    function updateActiveLink() {
      const scrollY = window.pageYOffset + 120;
      sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop;
        const sectionId = section.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          links?.forEach(link => link.classList.remove('active'));
          const activeLink = navLinks?.querySelector(`a[href="#${sectionId}"]`);
          activeLink?.classList.add('active');
        }
      });
    }

    window.addEventListener('scroll', updateActiveLink);
  }

  // ===== SCROLL ANIMATIONS =====
  function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.animate-on-scroll');

    const observerOptions = {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px',
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    animatedElements.forEach(el => observer.observe(el));
  }

  // ===== STATISTICS COUNTER =====
  function initStatCounters() {
    const statNumbers = document.querySelectorAll('.stat-number');
    let hasAnimated = false;

    function animateCounters() {
      statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        const duration = 2200;
        const startTime = performance.now();

        function updateCount(currentTime) {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);

          // Ease out cubic
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.floor(eased * target);

          if (target >= 1000) {
            stat.textContent = (current / 1000).toFixed(current >= target ? 0 : 1) + 'K+';
          } else if (target === 98) {
            stat.textContent = current + '%';
          } else {
            stat.textContent = current + '+';
          }

          if (progress < 1) {
            requestAnimationFrame(updateCount);
          }
        }

        requestAnimationFrame(updateCount);
      });
    }

    const statsSection = document.getElementById('why-us');
    if (statsSection) {
      const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          hasAnimated = true;
          animateCounters();
          observer.unobserve(statsSection);
        }
      }, { threshold: 0.3 });

      observer.observe(statsSection);
    }
  }

  // ===== MINI TESTIMONIALS CAROUSEL =====
  function initTestimonialsCarousel() {
    const track = document.getElementById('miniCarouselTrack');
    const prevBtn = document.getElementById('miniPrevBtn');
    const nextBtn = document.getElementById('miniNextBtn');

    if (!track) return;

    const cards = track.querySelectorAll('.mini-testimonial-card');
    const totalCards = cards.length;
    let currentOffset = 0;
    let autoPlayInterval;

    function getVisibleCount() {
      const width = window.innerWidth;
      if (width <= 480) return 1;
      if (width <= 768) return 2;
      return 3;
    }

    function getCardWidth() {
      if (cards.length === 0) return 0;
      const card = cards[0];
      const style = window.getComputedStyle(track);
      const gap = parseFloat(style.gap) || 20;
      return card.offsetWidth + gap;
    }

    function getMaxOffset() {
      const visible = getVisibleCount();
      return Math.max(0, totalCards - visible);
    }

    function goToOffset(offset) {
      const maxOffset = getMaxOffset();
      currentOffset = Math.max(0, Math.min(offset, maxOffset));
      const cardWidth = getCardWidth();
      track.style.transform = `translateX(-${currentOffset * cardWidth}px)`;
    }

    function nextSlide() {
      const maxOffset = getMaxOffset();
      if (currentOffset >= maxOffset) {
        goToOffset(0); // Loop back
      } else {
        goToOffset(currentOffset + 1);
      }
    }

    function prevSlide() {
      if (currentOffset <= 0) {
        goToOffset(getMaxOffset()); // Loop to end
      } else {
        goToOffset(currentOffset - 1);
      }
    }

    nextBtn?.addEventListener('click', () => {
      nextSlide();
      resetAutoPlay();
    });

    prevBtn?.addEventListener('click', () => {
      prevSlide();
      resetAutoPlay();
    });

    // Auto-play
    function startAutoPlay() {
      autoPlayInterval = setInterval(nextSlide, 4000);
    }

    function resetAutoPlay() {
      clearInterval(autoPlayInterval);
      startAutoPlay();
    }

    startAutoPlay();

    // Recalculate on resize
    window.addEventListener('resize', () => {
      goToOffset(Math.min(currentOffset, getMaxOffset()));
    });

    // Touch/swipe support
    let startX = 0;
    let isDragging = false;

    track.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
      isDragging = true;
    }, { passive: true });

    track.addEventListener('touchend', (e) => {
      if (!isDragging) return;
      const endX = e.changedTouches[0].clientX;
      const diff = startX - endX;

      if (Math.abs(diff) > 50) {
        if (diff > 0) nextSlide();
        else prevSlide();
        resetAutoPlay();
      }
      isDragging = false;
    }, { passive: true });
  }

  // ===== CONTACT FORM =====
  function initContactForm() {
    const form = document.getElementById('contactForm');

    form?.addEventListener('submit', (e) => {
      e.preventDefault();

      const submitBtn = form.querySelector('button[type="submit"]');
      const originalHTML = submitBtn.innerHTML;

      // Simulate submission
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>Sending...</span>';
      submitBtn.disabled = true;
      submitBtn.style.opacity = '0.7';

      setTimeout(() => {
        submitBtn.innerHTML = '<i class="fas fa-check-circle"></i> <span>Message Sent!</span>';
        submitBtn.style.background = 'linear-gradient(135deg, #27ae60, #2ecc71)';

        setTimeout(() => {
          submitBtn.innerHTML = originalHTML;
          submitBtn.disabled = false;
          submitBtn.style.opacity = '1';
          submitBtn.style.background = '';
          form.reset();
        }, 2500);
      }, 1800);
    });
  }

  // ===== SMOOTH SCROLL =====
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;

        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          const offsetTop = target.getBoundingClientRect().top + window.pageYOffset - 80;
          window.scrollTo({
            top: offsetTop,
            behavior: 'smooth',
          });
        }
      });
    });
  }

  // ===== INITIALIZE EVERYTHING =====
  function init() {
    initHeroScene();
    initNavbar();
    initScrollAnimations();
    initStatCounters();
    initTestimonialsCarousel();
    initContactForm();
    initSmoothScroll();
  }

  // Start when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
