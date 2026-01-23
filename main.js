/* ================================================
   PHOTOGRAPHY STUDIO - MAIN JAVASCRIPT
   ================================================ */

document.addEventListener('DOMContentLoaded', function () {
    initNavigation();
    initScrollEffects();
    initPortfolioFilters();
    initScrollAnimations();
    initMagneticButtons();
    initParallaxHero();
    initTextReveal();
    initBeforeAfterSlider();
    initDragGallery();
    initStaggerAnimation();
});

/* ================================================
   DRAG-TO-SCROLL GALLERY
   ================================================ */
function initDragGallery() {
    const galleries = document.querySelectorAll('.drag-gallery-container');

    galleries.forEach(gallery => {
        let isDown = false;
        let startX;
        let scrollLeft;

        gallery.addEventListener('mousedown', (e) => {
            isDown = true;
            gallery.classList.add('dragging');
            startX = e.pageX - gallery.offsetLeft;
            scrollLeft = gallery.scrollLeft;
        });

        gallery.addEventListener('mouseleave', () => {
            isDown = false;
            gallery.classList.remove('dragging');
        });

        gallery.addEventListener('mouseup', () => {
            isDown = false;
            gallery.classList.remove('dragging');
        });

        gallery.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - gallery.offsetLeft;
            const walk = (x - startX) * 2; // Scroll speed multiplier
            gallery.scrollLeft = scrollLeft - walk;
        });

        // Touch support
        gallery.addEventListener('touchstart', (e) => {
            startX = e.touches[0].pageX - gallery.offsetLeft;
            scrollLeft = gallery.scrollLeft;
        });

        gallery.addEventListener('touchmove', (e) => {
            const x = e.touches[0].pageX - gallery.offsetLeft;
            const walk = (x - startX) * 2;
            gallery.scrollLeft = scrollLeft - walk;
        });
    });
}

/* ================================================
   STAGGERED LOAD ANIMATION
   ================================================ */
function initStaggerAnimation() {
    // Add stagger-item class to gallery items and service cards
    const staggerTargets = document.querySelectorAll('.gallery-item, .service-card, .drag-gallery-item');
    staggerTargets.forEach(item => {
        item.classList.add('stagger-item');
    });

    // Use IntersectionObserver to trigger animations
    const staggerObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('.stagger-item').forEach(item => {
        staggerObserver.observe(item);
    });
}

/* ... existing code ... */

/* ================================================
   BEFORE / AFTER SLIDER
   ================================================ */

function initBeforeAfterSlider() {
    const slider = document.querySelector('.before-after-wrapper');
    if (!slider) return;

    const afterImage = slider.querySelector('.image-after');
    const handle = slider.querySelector('.slider-handle');
    let isDragging = false;

    // Helper to update slider position
    function updateSlider(x) {
        const sliderRect = slider.getBoundingClientRect();
        let position = x - sliderRect.left;

        // Constrain
        if (position < 0) position = 0;
        if (position > sliderRect.width) position = sliderRect.width;

        // Calculate percentage
        const percentage = (position / sliderRect.width) * 100;

        // Update width and handle position
        afterImage.style.width = `${percentage}%`;
        handle.style.left = `${percentage}%`;
    }

    // Mouse Events
    slider.addEventListener('mousedown', () => isDragging = true);
    window.addEventListener('mouseup', () => isDragging = false);

    slider.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        updateSlider(e.clientX);
    });

    // Touch Events
    slider.addEventListener('touchstart', () => isDragging = true);
    window.addEventListener('touchend', () => isDragging = false);

    slider.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        updateSlider(e.touches[0].clientX);
    });

    // Click to jump
    slider.addEventListener('click', (e) => {
        updateSlider(e.clientX);
    });
}

/* ================================================
   NAVIGATION
   ================================================ */
function initNavigation() {
    const nav = document.querySelector('.nav');
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');

    // Scroll effect for navigation
    if (nav) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 100) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }
        });
    }

    // Mobile menu toggle
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function () {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });

        // Close menu on link click
        navMenu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function () {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }
}

/* ================================================
   SCROLL EFFECTS
   ================================================ */
function initScrollEffects() {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const navHeight = document.querySelector('.nav')?.offsetHeight || 0;
                    const targetPosition = target.getBoundingClientRect().top + window.scrollY - navHeight;
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

/* ================================================
   PORTFOLIO FILTERS
   ================================================ */
function initPortfolioFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item[data-category]');

    if (filterBtns.length && galleryItems.length) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', function () {
                // Update active state
                filterBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');

                const filter = this.dataset.filter;

                // Filter items
                galleryItems.forEach(item => {
                    if (filter === 'all' || item.dataset.category === filter) {
                        item.style.display = '';
                        item.style.animation = 'fadeUp 0.5s ease forwards';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
    }
}

/* ================================================
   SCROLL ANIMATIONS
   ================================================ */
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe all fade-in elements
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });

    // Add fade-in class to common elements
    document.querySelectorAll('.section-header, .gallery-item, .card, .testimonial-card, .service-content').forEach(el => {
        if (!el.classList.contains('fade-in')) {
            el.classList.add('fade-in');
            observer.observe(el);
        }
    });

    // Observe reveal-text elements
    document.querySelectorAll('.reveal-text').forEach(el => {
        observer.observe(el);
    });
}

/* ================================================
   FORM HANDLING
   ================================================ */
document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', function (e) {
        e.preventDefault();

        // Get form data
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);

        // Show success message (placeholder)
        const btn = this.querySelector('button[type="submit"]');
        const originalText = btn.textContent;
        btn.textContent = 'Message Sent!';
        btn.disabled = true;

        setTimeout(() => {
            btn.textContent = originalText;
            btn.disabled = false;
            this.reset();
        }, 3000);

        console.log('Form submitted:', data);
    });
});

/* ================================================
   WOW INTERACTIONS
   ================================================ */

function initMagneticButtons() {
    const btns = document.querySelectorAll('.btn');
    btns.forEach(btn => {
        btn.addEventListener('mousemove', function (e) {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            // Apply magnetic effect
            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });

        btn.addEventListener('mouseleave', function () {
            btn.style.transform = 'translate(0, 0)';
        });
    });
}

function initParallaxHero() {
    const heroBg = document.querySelector('.hero-bg img');
    if (heroBg) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            // Parallax effect: slower scroll for background
            if (scrolled < window.innerHeight) {
                heroBg.style.transform = `translateY(${scrolled * 0.4}px)`;
            }
        });
        // Add class for hardware acceleration
        heroBg.classList.add('hero-parallax-bg');
    }
}

function initTextReveal() {
    const headings = document.querySelectorAll('.hero h1, .section-header h2, .about-content h3');
    headings.forEach(heading => {
        // Only apply reveal-text to headings that DON'T have child elements (like spans for coloring).
        // If they already have children, the CSS animation might break them.
        // So, we skip wrapping for complex headings.
        if (heading.children.length === 0) {
            heading.classList.add('reveal-text');
            const text = heading.innerText;
            heading.innerHTML = `<span>${text}</span>`;
        }
        // For headings with existing children, we can add a fade-in effect instead
        // by adding them to the scroll observer via the 'fade-in' class.
        // (initScrollAnimations already handles this for section-header)
    });
}
