/* =====================================================
   SRI JEYAM AUTO PARTS — Main JavaScript
   Theme: White + Blue + Red + Yellow
   Fully Responsive: Mobile & Desktop
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* ===================================================
       1. ANIMATED PARTICLE CANVAS BACKGROUND
       =================================================== */
    const canvas = document.getElementById('bg-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }

        class Particle {
            constructor() { this.reset(); }
            reset() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.r = Math.random() * 2 + 0.5;
                this.vx = (Math.random() - 0.5) * 0.35;
                this.vy = (Math.random() - 0.5) * 0.35;
                const type = Math.random();
                if (type < 0.40) this.color = `rgba(26,86,219,${Math.random() * 0.25 + 0.05})`;  // blue
                else if (type < 0.70) this.color = `rgba(220,38,38,${Math.random() * 0.20 + 0.04})`;  // red
                else this.color = `rgba(245,158,11,${Math.random() * 0.22 + 0.05})`; // yellow
            }
            update() {
                this.x += this.vx;
                this.y += this.vy;
                if (this.x < -10) this.x = canvas.width + 10;
                if (this.x > canvas.width + 10) this.x = -10;
                if (this.y < -10) this.y = canvas.height + 10;
                if (this.y > canvas.height + 10) this.y = -10;
            }
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
                ctx.fillStyle = this.color;
                ctx.fill();
            }
        }

        function initParticles() {
            // Fewer on mobile for performance
            const count = window.innerWidth < 600 ? 50 : 80;
            particles = Array.from({ length: count }, () => new Particle());
        }

        function drawLines() {
            const maxDist = window.innerWidth < 600 ? 90 : 120;
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < maxDist) {
                        const alpha = (1 - dist / maxDist) * 0.08;
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.strokeStyle = `rgba(26,86,219,${alpha})`;
                        ctx.lineWidth = 0.7;
                        ctx.stroke();
                    }
                }
            }
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            drawLines();
            particles.forEach(p => { p.update(); p.draw(); });
            requestAnimationFrame(animate);
        }

        resizeCanvas();
        initParticles();
        animate();

        let resizeTimer;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                resizeCanvas();
                initParticles();
            }, 200);
        });
    }

    /* ===================================================
       2. HEADER SCROLL EFFECT
       =================================================== */
    const header = document.getElementById('main-header');
    if (header) {
        const onScroll = () => {
            if (window.scrollY > 60) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll(); // run once on load
    }

    /* ===================================================
       3. MOBILE HAMBURGER MENU
       =================================================== */
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            const isOpen = navLinks.classList.contains('nav-mobile-open');

            if (isOpen) {
                navLinks.classList.remove('nav-mobile-open');
                hamburger.classList.remove('open');
            } else {
                navLinks.classList.add('nav-mobile-open');
                hamburger.classList.add('open');
            }
        });

        // Close mobile nav when a link is clicked
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('nav-mobile-open');
                hamburger.classList.remove('open');
            });
        });

        // Close when clicking outside
        document.addEventListener('click', (e) => {
            if (!header.contains(e.target)) {
                navLinks.classList.remove('nav-mobile-open');
                hamburger.classList.remove('open');
            }
        });
    }

    /* ===================================================
       4. SCROLL REVEAL (IntersectionObserver)
       =================================================== */
    const revealEls = document.querySelectorAll('.reveal');
    if (revealEls.length) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

        revealEls.forEach(el => observer.observe(el));
    }

    /* ===================================================
       5. ANIMATED COUNTER (stat numbers)
       =================================================== */
    const counterEls = document.querySelectorAll('.stat-pill .num, .stat-item .num');

    if (counterEls.length) {
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const el = entry.target;
                const rawText = el.textContent.trim();
                const match = rawText.match(/[\d]+/);
                if (!match) return;

                const target = parseInt(match[0]);
                const suffix = rawText.replace(/[\d]+/, '');
                let current = 0;
                const step = Math.max(1, Math.ceil(target / 60));

                const timer = setInterval(() => {
                    current += step;
                    if (current >= target) {
                        el.textContent = target + suffix;
                        clearInterval(timer);
                    } else {
                        el.textContent = current + suffix;
                    }
                }, 22);

                counterObserver.unobserve(el);
            });
        }, { threshold: 0.6 });

        counterEls.forEach(el => counterObserver.observe(el));
    }

    /* ===================================================
       6. CONTACT FORM HANDLER
       =================================================== */
    const forms = ['contact-page-form', 'enquiry-form'];
    forms.forEach(id => {
        const form = document.getElementById(id);
        if (!form) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button[type="submit"]');
            if (!btn) return;
            const orig = btn.innerHTML;

            btn.disabled = true;
            btn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Sending...';
            btn.style.opacity = '0.8';

            setTimeout(() => {
                btn.style.background = 'linear-gradient(135deg,#10B981,#059669)';
                btn.style.opacity = '1';
                btn.innerHTML = '<i class="fas fa-check"></i> Enquiry Sent Successfully!';
                form.reset();

                setTimeout(() => {
                    btn.disabled = false;
                    btn.style.background = '';
                    btn.innerHTML = orig;
                }, 3500);
            }, 1500);
        });
    });

    /* ===================================================
       7. SMOOTH SCROLL for in-page anchor links
       =================================================== */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                const top = target.getBoundingClientRect().top + window.pageYOffset - 90;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    /* ===================================================
       8. ACTIVE NAV LINK — highlight current page
       =================================================== */
    const page = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(a => {
        const href = a.getAttribute('href') || '';
        if (href === page || (!page && href === 'index.html')) {
            a.classList.add('active');
        }
    });

    /* ===================================================
       9. WHATSAPP FLOAT — stop animation on hover
       =================================================== */
    const waBtn = document.querySelector('.whatsapp-float');
    if (waBtn) {
        waBtn.addEventListener('mouseenter', () => {
            waBtn.style.animationPlayState = 'paused';
        });
        waBtn.addEventListener('mouseleave', () => {
            waBtn.style.animationPlayState = 'running';
        });
    }

    /* ===================================================
       10. HEADER — handle mobile resize (reset nav)
       =================================================== */
    window.addEventListener('resize', () => {
        if (window.innerWidth > 900 && navLinks) {
            navLinks.classList.remove('nav-mobile-open');
            if (hamburger) hamburger.classList.remove('open');
        }
    });

});
