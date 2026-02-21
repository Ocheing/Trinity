/* ============================================================
   TRINITY DRIVING SCHOOL — Pages Script
   Shared functionality for all sub-pages
   ============================================================ */

(function () {
    'use strict';

    // ===== NAVBAR FUNCTIONALITY =====
    function initNavbar() {
        const navbar = document.getElementById('navbar');
        const hamburger = document.getElementById('hamburger');
        const navLinks = document.getElementById('navLinks');

        // Hamburger toggle
        hamburger?.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks?.classList.toggle('open');
            document.body.style.overflow = navLinks?.classList.contains('open') ? 'hidden' : '';
        });

        // Close mobile menu on link click
        const links = navLinks?.querySelectorAll('.nav-link');
        links?.forEach(link => {
            link.addEventListener('click', () => {
                hamburger?.classList.remove('active');
                navLinks?.classList.remove('open');
                document.body.style.overflow = '';
            });
        });

        // Scroll shadow enhancement
        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            if (currentScroll > 60) {
                navbar?.classList.add('scrolled');
            }
        });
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

    // ===== STATISTICS COUNTER (for Why Us page) =====
    function initStatCounters() {
        const statNumbers = document.querySelectorAll('.stat-number');
        if (statNumbers.length === 0) return;

        let hasAnimated = false;

        function animateCounters() {
            statNumbers.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-target'));
                const duration = 2200;
                const startTime = performance.now();

                function updateCount(currentTime) {
                    const elapsed = currentTime - startTime;
                    const progress = Math.min(elapsed / duration, 1);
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

        // Observe parent section for stat animation trigger
        const statsContainer = statNumbers[0]?.closest('.section, .page-section');
        if (statsContainer) {
            const observer = new IntersectionObserver((entries) => {
                if (entries[0].isIntersecting && !hasAnimated) {
                    hasAnimated = true;
                    animateCounters();
                    observer.unobserve(statsContainer);
                }
            }, { threshold: 0.3 });

            observer.observe(statsContainer);
        }
    }

    // ===== RATING BARS ANIMATION (for Testimonials page) =====
    function initRatingBars() {
        const ratingBars = document.querySelectorAll('.rating-bar-fill');
        if (ratingBars.length === 0) return;

        // Store target widths and set to 0 initially
        ratingBars.forEach(bar => {
            bar.dataset.targetWidth = bar.style.width;
            bar.style.width = '0%';
        });

        const container = ratingBars[0]?.closest('.rating-summary');
        if (container) {
            const observer = new IntersectionObserver((entries) => {
                if (entries[0].isIntersecting) {
                    ratingBars.forEach((bar, index) => {
                        setTimeout(() => {
                            bar.style.width = bar.dataset.targetWidth;
                        }, index * 150);
                    });
                    observer.unobserve(container);
                }
            }, { threshold: 0.3 });

            observer.observe(container);
        }
    }

    // ===== CONTACT FORM HANDLING =====
    function initContactForm() {
        const form = document.getElementById('contactForm');

        form?.addEventListener('submit', (e) => {
            e.preventDefault();

            const submitBtn = form.querySelector('button[type="submit"]');
            const originalHTML = submitBtn.innerHTML;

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

    // ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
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

    // ===== PARALLAX EFFECT FOR BG IMAGES =====
    function initParallax() {
        const parallaxSections = document.querySelectorAll('[style*="background-attachment: fixed"]');

        // On mobile, disable parallax (already handled in CSS with background-attachment: scroll)
        if (window.innerWidth <= 768) return;

        // Simple parallax for hero
        const hero = document.querySelector('.page-hero');
        if (hero) {
            window.addEventListener('scroll', () => {
                const scrolled = window.pageYOffset;
                const rate = scrolled * 0.3;
                hero.style.backgroundPositionY = `calc(center + ${rate}px)`;
            });
        }
    }

    // ===== INITIALIZE =====
    function init() {
        initNavbar();
        initScrollAnimations();
        initStatCounters();
        initRatingBars();
        initContactForm();
        initSmoothScroll();
        initParallax();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
