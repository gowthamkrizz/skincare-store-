document.addEventListener('DOMContentLoaded', () => {
    // Register GSAP plugins
    gsap.registerPlugin(ScrollTrigger, Draggable);

    // ==========================================
    // SECTION 1: HERO
    // ==========================================
    const heroTl = gsap.timeline({ defaults: { ease: 'power4.out', duration: 1.2 } });

    heroTl.fromTo('.gs-hero-reveal', { opacity: 0, y: 30 }, { opacity: 1, y: 0, stagger: 0.15 }, 0.2);

    heroTl.to('.shop-hero-bg', {
        opacity: 1,
        scale: 1,
        duration: 2
    }, 0);

    heroTl.to('.shop-hero-floating-bottle', {
        opacity: 1,
        y: '-50%',
        duration: 1.5,
        ease: 'power3.out'
    }, 0.5);

    heroTl.to('.vertical-shop-text', {
        opacity: 1,
        duration: 1
    }, 1);

    gsap.to('.shop-hero-floating-bottle', {
        yPercent: -40,
        ease: 'none',
        scrollTrigger: {
            trigger: '.shop-hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 1
        }
    });

    gsap.to('.shop-hero-bg', {
        yPercent: 15,
        ease: 'none',
        scrollTrigger: {
            trigger: '.shop-hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true
        }
    });

    // ==========================================
    // SECTION 2: CATEGORIES (GSAP Horizontal Scroll)
    // ==========================================
    const catSection = document.querySelector('.shop-categories');
    const catGrid = document.querySelector('.shop-cat-grid');
    
    if (catGrid && catSection) {
        // Animate items in (opacity and y)
        gsap.to('.gs-shop-cat', {
            scrollTrigger: {
                trigger: catSection,
                start: 'top 75%'
            },
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            stagger: 0.1
        });

        // Calculate how far to scroll
        function getScrollAmount() {
            let catGridWidth = catGrid.scrollWidth;
            return -(catGridWidth - window.innerWidth + (window.innerWidth * 0.05)); 
        }

        // Horizontal Scroll Tween
        const tween = gsap.to(catGrid, {
            x: getScrollAmount,
            ease: "none"
        });

        // ScrollTrigger for Pinning and Scrubbing
        ScrollTrigger.create({
            trigger: catSection,
            start: "center center",
            end: () => `+=${getScrollAmount() * -1}`,
            pin: true,
            animation: tween,
            scrub: 1,
            invalidateOnRefresh: true
        });
    }

    // ==========================================
    // SECTION 3: FEATURED
    // ==========================================
    gsap.from('.gs-shop-feat', {
        scrollTrigger: {
            trigger: '.shop-featured',
            start: 'top 80%'
        },
        y: 30,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.2
    });

    gsap.utils.toArray('.gs-shop-feat-card').forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: '.shop-product-grid',
                start: 'top 85%'
            },
            y: 50,
            opacity: 0,
            duration: 1,
            ease: 'power3.out',
            delay: (i % 3) * 0.15
        });
    });

    // ==========================================
    // SECTION 4: BEST SELLERS (DRAG)
    // ==========================================
    gsap.from('.gs-reveal-best', {
        scrollTrigger: {
            trigger: '.shop-bestsellers',
            start: 'top 80%'
        },
        y: 20,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.15
    });

    const track = document.querySelector('.bestseller-track');
    const container = document.querySelector('.bestseller-carousel-container');
    const progressBar = document.querySelector('.carousel-progress-bar');
    
    if (track && container && progressBar) {
        let bounds = { minX: container.offsetWidth - track.scrollWidth - (window.innerWidth * 0.05), maxX: 0 };
        
        Draggable.create(track, {
            type: "x",
            bounds: bounds,
            inertia: true,
            onDrag: updateProgress,
            onThrowUpdate: updateProgress
        });

        function updateProgress() {
            const dragInst = Draggable.get(track);
            const progress = dragInst.x / bounds.minX;
            gsap.to(progressBar, { left: (progress * 83.33) + "%", duration: 0.1 });
        }

        window.addEventListener('resize', () => {
            bounds = { minX: container.offsetWidth - track.scrollWidth - (window.innerWidth * 0.05), maxX: 0 };
            Draggable.get(track).applyBounds(bounds);
        });

        // Arrow Navigation
        const prevBtn = document.querySelector('.arrow-prev');
        const nextBtn = document.querySelector('.arrow-next');
        
        if (prevBtn && nextBtn) {
            prevBtn.addEventListener('click', () => {
                const itemWidth = track.querySelector('.bestseller-item').offsetWidth + 32;
                let currentX = gsap.getProperty(track, "x") || 0;
                let newX = Math.min(currentX + itemWidth, bounds.maxX);
                gsap.to(track, { x: newX, duration: 0.6, ease: "power3.out", onUpdate: () => {
                    Draggable.get(track).update();
                    updateProgress();
                }});
            });

            nextBtn.addEventListener('click', () => {
                const itemWidth = track.querySelector('.bestseller-item').offsetWidth + 32;
                let currentX = gsap.getProperty(track, "x") || 0;
                let newX = Math.max(currentX - itemWidth, bounds.minX);
                gsap.to(track, { x: newX, duration: 0.6, ease: "power3.out", onUpdate: () => {
                    Draggable.get(track).update();
                    updateProgress();
                }});
            });
        }
    }

    // ==========================================
    // SECTION 5: SKIN CONCERN
    // ==========================================
    gsap.from('.gs-reveal-concern', {
        scrollTrigger: {
            trigger: '.shop-concern',
            start: 'top 80%'
        },
        y: 20,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    });

    gsap.utils.toArray('.gs-reveal-concern-item').forEach((item, i) => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: '.concern-grid',
                start: 'top 75%'
            },
            y: 40,
            opacity: 0,
            duration: 1.2,
            ease: 'power4.out',
            delay: i * 0.15
        });
    });

    // ==========================================
        // ==========================================
    // SECTION 6: ALL PRODUCTS & FILTER
    // ==========================================
    gsap.from('.gs-reveal-toolbar', {
        scrollTrigger: {
            trigger: '.shop-all-products',
            start: 'top 85%'
        },
        y: 30,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    });

    gsap.utils.toArray('.gs-reveal-prod').forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 85%'
            },
            y: 50,
            opacity: 0,
            duration: 1,
            ease: 'power3.out',
            delay: (i % 3) * 0.15
        });
    });

    const sortDropdown = document.querySelector('.sort-dropdown');
    const sortMenu = document.querySelector('.sort-menu');

    if (sortDropdown && sortMenu) {
        sortDropdown.addEventListener('click', (e) => {
            e.stopPropagation();
            sortMenu.classList.toggle('active');
        });

        document.addEventListener('click', () => {
            sortMenu.classList.remove('active');
        });
    }

    

    const filterBtn = document.getElementById('filter-toggle');
    const filterDrawer = document.querySelector('.filter-drawer');
    const filterOverlay = document.querySelector('.filter-drawer-overlay');
    const closeFilterBtn = document.querySelector('.close-filter-btn');

    if (filterBtn && filterDrawer) {
        function openFilter() {
            filterDrawer.classList.add('active');
            filterOverlay.classList.add('active');
            gsap.fromTo('.gs-reveal-filter', 
                { x: 30, opacity: 0 },
                { x: 0, opacity: 1, duration: 0.5, stagger: 0.1, delay: 0.2, ease: 'power2.out' }
            );
        }

        function closeFilter() {
            filterDrawer.classList.remove('active');
            filterOverlay.classList.remove('active');
        }

        filterBtn.addEventListener('click', openFilter);
        closeFilterBtn.addEventListener('click', closeFilter);
        filterOverlay.addEventListener('click', closeFilter);
    }

    // ==========================================
    // SECTION 7: RITUAL BUILDER
    // ==========================================
    gsap.from('.gs-reveal-rit', {
        scrollTrigger: {
            trigger: '.shop-ritual',
            start: 'top 80%'
        },
        y: 20,
        opacity: 0,
        duration: 1,
        stagger: 0.2
    });

    gsap.from('.gs-reveal-rit-img', {
        scrollTrigger: {
            trigger: '.shop-ritual',
            start: 'top 80%'
        },
        x: 30,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 0.4
    });

    const ritHeaders = document.querySelectorAll('.rit-step-header');
    const ritOptBtns = document.querySelectorAll('.rit-opt-btn');
    const ritDisplayImg = document.getElementById('rit-display-img');
    const ritDisplayTitle = document.getElementById('rit-display-title');
    const ritProgressFill = document.querySelector('.rit-progress-fill');

    const ritMockup = {
        'Gentle Foam': 'assets/images/hero-bottle.webp',
        'Oil Cleanser': 'assets/images/prod-1.webp',
        'Vitamin C': 'assets/images/prod-2.webp',
        'Hyaluronic Acid': 'assets/images/flores_lotion.webp',
        'Lightweight Lotion': 'assets/images/prod-3.webp',
        'Rich Cream': 'assets/images/cinematic_ritual_tray_dark.webp',
        'Glow Oil': 'assets/images/detox_cream.webp',
        'Mineral SPF': 'assets/images/beauty_glowing.webp'
    };

    ritHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const step = header.parentElement;
            document.querySelectorAll('.rit-step').forEach(s => {
                if (s !== step) {
                    s.classList.remove('active');
                    gsap.to(s.querySelector('.rit-step-body'), { height: 0, opacity: 0, duration: 0.3, onComplete: () => {
                        s.querySelector('.rit-step-body').style.display = 'none';
                    }});
                }
            });

            if (!step.classList.contains('active')) {
                step.classList.add('active');
                const body = step.querySelector('.rit-step-body');
                body.style.display = 'block';
                gsap.fromTo(body, { height: 0, opacity: 0 }, { height: 'auto', opacity: 1, duration: 0.4 });
                
                const stepNum = parseInt(step.getAttribute('data-step'));
                gsap.to(ritProgressFill, { width: (stepNum * 25) + "%", duration: 0.4 });
            }
        });
    });

    ritOptBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const siblings = btn.parentElement.querySelectorAll('.rit-opt-btn');
            siblings.forEach(s => s.classList.remove('selected'));
            btn.classList.add('selected');

            const productName = btn.textContent;
            const newImgSrc = ritMockup[productName] || 'assets/images/hero-bottle.webp';

            const tl = gsap.timeline();
            tl.to(ritDisplayImg, { opacity: 0, y: -20, duration: 0.2 })
              .call(() => {
                  ritDisplayImg.src = newImgSrc;
                  ritDisplayTitle.textContent = productName;
              })
              .to(ritDisplayImg, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(1.5)' });
        });
    });

    // ==========================================
    // SECTION 8: FINAL CTA
    // ==========================================
    gsap.from('.gs-reveal-final-text', {
        scrollTrigger: {
            trigger: '.shop-final-cta',
            start: 'top 70%'
        },
        y: 40,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        stagger: 0.2
    });

    gsap.to('.gs-reveal-final-bg', {
        scrollTrigger: {
            trigger: '.shop-final-cta',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
        },
        scale: 1,
        yPercent: 10,
        ease: 'none'
    });

    gsap.to('.gs-reveal-final-line', {
        scrollTrigger: {
            trigger: '.shop-final-cta',
            start: 'top 60%'
        },
        width: 150,
        duration: 1.5,
        ease: 'power4.out',
        delay: 0.5
    });

});






