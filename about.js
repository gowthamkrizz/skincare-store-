// about.js - STACKLY About Page Animations

document.addEventListener("DOMContentLoaded", () => {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
        console.error("GSAP or ScrollTrigger not loaded.");
        return;
    }
    gsap.registerPlugin(ScrollTrigger);

    // 01 — CINEMATIC BRAND HERO
    const heroTl = gsap.timeline();
    
    // Split text stagger reveal
    heroTl.from('.ab-line-inner', {
        yPercent: 100,
        duration: 1.2,
        stagger: 0.15,
        ease: 'power4.out'
    }, 0.2);

    // Image reveal
    heroTl.from('.ab-hero-img-wrap', {
        clipPath: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)',
        duration: 1.5,
        ease: 'power4.inOut'
    }, 0.5);

    // Image scale breathing
    heroTl.to('.ab-hero-img', {
        scale: 1,
        duration: 2.5,
        ease: 'power2.out'
    }, 0.5);

    // Background text parallax
    gsap.set('.ab-hero-bg-text', { yPercent: -50 });
    gsap.to('.ab-hero-bg-text', {
        scrollTrigger: {
            trigger: '.ab-hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true
        },
        x: '-20vw',
        ease: 'none'
    });

        // 02 — OUR PHILOSOPHY
    const philTl = gsap.timeline({
        scrollTrigger: {
            trigger: '.ab-philosophy',
            start: 'top 60%'
        }
    });

    philTl.from('.ab-phil-text-line', {
        yPercent: 100,
        duration: 1.2,
        stagger: 0.15,
        ease: 'power4.out'
    });

    philTl.fromTo('.ab-phil-img-wrap', 
        { clipPath: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)' },
        { clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)', duration: 1.5, ease: 'power3.inOut' }
    , "-=0.8");

    philTl.to('.ab-phil-img-wrap img', {
        scale: 1,
        duration: 2,
        ease: 'power2.out'
    }, "-=1.5");

    philTl.from('.ab-phil-line', {
        scaleY: 0,
        duration: 1,
        ease: 'power3.out'
    }, "-=1");

    philTl.from('.ab-phil-text-block', {
        opacity: 0,
        y: 20,
        duration: 1,
        ease: 'power3.out'
    }, "-=0.8");

    // 03 — WHAT WE BELIEVE (Horizontal Pinned)
    const beliefsWrapper = document.querySelector('.ab-beliefs-wrapper');
    const beliefs = document.querySelector('.ab-beliefs');
    const panels = gsap.utils.toArray('.ab-panel');

    if (beliefsWrapper && window.innerWidth > 900) {
        let scrollTween = gsap.to(beliefs, {
            xPercent: -66.666, // 3 panels, move 2 panels over
            ease: "none",
            scrollTrigger: {
                trigger: beliefsWrapper,
                pin: true,
                scrub: 1,
                end: "+=200%"
            }
        });

        // Panel interactions
        panels.forEach((panel, i) => {
            // Un-dim panel when it hits center
            gsap.to(panel, {
                scrollTrigger: {
                    trigger: panel,
                    containerAnimation: scrollTween,
                    start: 'left center',
                    end: 'right center',
                    toggleClass: 'active',
                }
            });
        });
    }

        // 04 — THE STACKLY PROCESS (Vertical)
    const processTrigger = {
        trigger: '.ab-process',
        start: 'top 40%',
        end: 'bottom 60%',
        scrub: 1
    };

    // Draw vertical timeline line
    gsap.to('.ab-v-line-active', {
        scrollTrigger: processTrigger,
        height: '100%',
        ease: 'none'
    });

    // Staggered reveals for each stage
    const vStages = gsap.utils.toArray('.ab-v-stage');
    vStages.forEach((stage, i) => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: stage,
                start: 'top 70%',
            }
        });

        // Pop the dot
        tl.to(stage.querySelector('.ab-v-stage-dot'), {
            scale: 1,
            duration: 0.5,
            ease: 'back.out(1.7)'
        });

        // Reveal content
        tl.from(stage.querySelector('.ab-v-stage-content'), {
            y: 30,
            opacity: 0,
            duration: 1,
            ease: 'power3.out'
        }, "-=0.3");

        // Reveal image
        tl.fromTo(stage.querySelector('.ab-v-img-wrap'),
            { clipPath: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)' },
            { clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)', duration: 1.5, ease: 'power3.inOut' },
            "-=1"
        );

        // Image zoom
        tl.to(stage.querySelector('.ab-v-img-wrap img'), {
            scale: 1,
            duration: 2,
            ease: 'power2.out'
        }, "-=1.5");
    });

        // 05 — FINAL BRAND STATEMENT
    gsap.fromTo('.ab-final-bg', 
        { scale: 1 },
        {
            scale: 1.05,
            scrollTrigger: {
                trigger: '.ab-final',
                start: 'top bottom',
                end: 'bottom top',
                scrub: true
            },
            ease: 'none'
        }
    );

    gsap.fromTo('.ab-f-line-inner', 
        { yPercent: 100, filter: 'blur(10px)', opacity: 0 },
        {
            yPercent: 0,
            filter: 'blur(0px)',
            opacity: 1,
            scrollTrigger: {
                trigger: '.ab-final',
                start: 'top 50%'
            },
            duration: 1.5,
            stagger: 0.15,
            ease: 'power4.out'
        }
    );

    gsap.fromTo('.ab-magnetic-btn', 
        { scale: 0, opacity: 0 },
        {
            scale: 1,
            opacity: 1,
            duration: 1.5,
            ease: 'elastic.out(1, 0.5)',
            scrollTrigger: {
                trigger: '.ab-final',
                start: 'top 40%'
            }
        }
    );

    gsap.set('.ab-final-bg-text', { yPercent: -50, x: '-10vw' });
    gsap.to('.ab-final-bg-text', {
        scrollTrigger: {
            trigger: '.ab-final',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
        },
        x: '10vw',
        ease: 'none'
    });

    // Magnetic CTA Button
    const magneticBtn = document.querySelector('.ab-magnetic-btn');
    if (magneticBtn) {
        magneticBtn.addEventListener('mousemove', (e) => {
            const rect = magneticBtn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            gsap.to(magneticBtn, { x: x * 0.4, y: y * 0.4, duration: 0.3 });
            gsap.to(magneticBtn.querySelector('span'), { x: x * 0.2, y: y * 0.2, duration: 0.3 });
        });
        magneticBtn.addEventListener('mouseleave', () => {
            gsap.to([magneticBtn, magneticBtn.querySelector('span')], { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.3)' });
        });
    }

    // Refresh ScrollTrigger to ensure math is perfect after images load
    window.addEventListener('load', () => {
        ScrollTrigger.refresh();
    });
});




