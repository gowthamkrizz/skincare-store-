// collections.js - GSAP Animations and Interactions

document.addEventListener("DOMContentLoaded", () => {
    // Ensure GSAP and ScrollTrigger are loaded
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
        console.error("GSAP or ScrollTrigger not loaded.");
        return;
    }

    gsap.registerPlugin(ScrollTrigger);

    // 01 — CINEMATIC COLLECTION HERO
    const heroTl = gsap.timeline();
    
    // Animate background text
    gsap.to('.col-hero-bg-text', {
        xPercent: -20,
        ease: 'none',
        scrollTrigger: {
            trigger: '.col-hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true
        }
    });

    // Reveal Hero Image
    heroTl.to('.col-hero-image-wrap', {
        clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
        duration: 1.5,
        ease: 'power4.inOut'
    }, 0.2);

    // Scale Hero Image
    heroTl.to('.col-hero-img', {
        scale: 1,
        duration: 2,
        ease: 'power3.out'
    }, 0.2);

    // Split text stagger reveal
    heroTl.from('.col-mask-inner', {
        yPercent: 100,
        duration: 1,
        stagger: 0.1,
        ease: 'power4.out'
    }, 0.5);

    // 02 — COLLECTIONS NAVIGATION FILTERING
    const colNavLinks = document.querySelectorAll('.col-nav a');
    const featureSection = document.querySelector('.col-feature');
    const featureImg = document.querySelector('.col-feature-img');
    const featureNum = document.querySelector('.col-feature-num');
    const featureH2 = document.querySelector('.col-feature h2');
    const featureP = document.querySelector('.col-feature p');
    
    const categoryData = {
        'all': {
            img: 'assets/images/cinematic_ritual_tray_dark.webp',
            num: '01 — THE HYDRATION RITUAL',
            h2: 'DEEP HYDRATION.<br>EFFORTLESS GLOW.',
            p: 'A multi-step collection focusing on plumping, smoothing and deeply hydrating the skin barrier with intense botanical extracts.'
        },
        'hydration': {
            img: 'assets/images/hero-bottle.webp',
            num: '02 — THE HYDRATION RITUAL',
            h2: 'QUENCH YOUR<br>THIRSTY SKIN.',
            p: 'Restore moisture balance and lock in hydration with our award-winning hyaluronic and botanical serums.'
        },
        'radiance': {
            img: 'assets/images/beauty_glowing.webp',
            num: '03 — THE RADIANCE RITUAL',
            h2: 'LIT FROM WITHIN.<br>EVERY SINGLE DAY.',
            p: 'Vitamin C and gentle exfoliants work in harmony to sweep away dullness and reveal your most luminous complexion.'
        },
        'nourishment': {
            img: 'assets/images/detox_cream.webp',
            num: '04 — THE NOURISHMENT RITUAL',
            h2: 'RICH TEXTURES.<br>DEEP REPAIR.',
            p: 'Luxurious, barrier-repairing creams and oils designed to feed your skin the essential nutrients it craves.'
        },
        'bodycare': {
            img: 'assets/images/flores_lotion.webp',
            num: '05 — THE BODY CARE RITUAL',
            h2: 'HEAD TO TOE.<br>PURE INDULGENCE.',
            p: 'Extend your skincare ritual to your entire body with our smoothing, firming, and deeply moisturizing body treatments.'
        },
        'nightritual': {
            img: 'assets/images/story.webp',
            num: '06 — THE NIGHT RITUAL',
            h2: 'RENEW WHILE<br>YOU REST.',
            p: 'Potent overnight treatments that work with your skin\'s natural regenerative cycle for morning radiance.'
        }
    };

    colNavLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Update active state
            colNavLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            // Get category
            let href = link.getAttribute('href').replace('#', '');
            if(!categoryData[href]) href = 'all';
            const data = categoryData[href];
            
            // Animate out
            const tl = gsap.timeline();
            tl.to([featureImg, featureNum, featureH2, featureP, '.col-link-line'], {
                opacity: 0,
                x: -20,
                duration: 0.4,
                stagger: 0.05,
                ease: 'power2.in',
                onComplete: () => {
                    // Swap content
                    featureImg.src = data.img;
                    featureNum.innerHTML = data.num;
                    featureH2.innerHTML = data.h2;
                    featureP.innerHTML = data.p;
                    
                    // Animate in
                    gsap.to([featureImg, featureNum, featureH2, featureP, '.col-link-line'], {
                        opacity: 1,
                        x: 0,
                        duration: 0.6,
                        stagger: 0.1,
                        ease: 'power3.out'
                    });
                }
            });
        });
    });

    // 03 — FEATURED COLLECTION / EDITORIAL SPLIT
    gsap.from('.col-feature-img', {
        scrollTrigger: {
            trigger: '.col-feature',
            start: 'top 80%'
        },
        x: -100,
        opacity: 0,
        duration: 1.5,
        ease: 'power3.out'
    });

    gsap.from('.col-feature-content', {
        scrollTrigger: {
            trigger: '.col-feature',
            start: 'top 80%'
        },
        x: 80,
        opacity: 0,
        duration: 1.5,
        ease: 'power3.out'
    });

    gsap.to('.col-feature-img', {
        scrollTrigger: {
            trigger: '.col-feature',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
        },
        yPercent: 10,
        ease: 'none'
    });

    // 04 — COLLECTION LOOKBOOK (Horizontal Scroll)
    const lookbookWrapper = document.querySelector('.col-lookbook-wrapper');
    const lookbook = document.querySelector('.col-lookbook');
    
    if (lookbook && lookbookWrapper && window.innerWidth > 768) {
        let scrollTween = gsap.to(lookbook, {
            x: () => -(lookbook.scrollWidth - window.innerWidth),
            ease: "none",
            scrollTrigger: {
                trigger: lookbookWrapper,
                pin: true,
                scrub: 1,
                end: () => "+=" + lookbook.scrollWidth
            }
        });

        // Animate panels entering viewport
        const panels = gsap.utils.toArray('.lb-panel');
        panels.forEach((panel, i) => {
            gsap.to(panel.querySelector('.lb-img-wrap'), {
                clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
                duration: 1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: panel,
                    containerAnimation: scrollTween,
                    start: 'left 80%', // Triggers earlier as it enters the right side
                    toggleActions: 'play none none reverse'
                }
            });
        });
    }

    // 05 — FIND YOUR RITUAL
    const ritOptions = document.querySelectorAll('.rit-option');
    const ritBgImgs = document.querySelectorAll('.rit-bg-img');
    
    ritOptions.forEach((option, index) => {
        option.addEventListener('mouseenter', () => {
            ritOptions.forEach(opt => opt.classList.remove('active'));
            option.classList.add('active');
            
            ritBgImgs.forEach(img => img.classList.remove('active'));
            if(ritBgImgs[index]) {
                ritBgImgs[index].classList.add('active');
            }
        });
    });

    // 06 — THE COLLECTION STORY
    gsap.to('.col-story-bg', {
        scale: 1.15,
        scrollTrigger: {
            trigger: '.col-story',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
        }
    });

    gsap.fromTo('.story-anim', {
        y: 30,
        opacity: 0
    }, {
        scrollTrigger: {
            trigger: '.col-story',
            start: 'top 60%'
        },
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out'
    });

    // 07 — FINAL COLLECTION CTA
    gsap.fromTo('.col-final-bg-text', 
        { xPercent: -65, yPercent: -50 },
        {
            xPercent: -35,
            yPercent: -50,
            scrollTrigger: {
                trigger: '.col-final-cta',
                start: 'top bottom',
                end: 'bottom top',
                scrub: true
            }
        }
    );

    gsap.fromTo('.col-final-img-wrap', 
        { clipPath: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)' },
        {
            clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
            scrollTrigger: {
                trigger: '.col-final-cta',
                start: 'top 70%'
            },
            duration: 1.5,
            ease: 'power4.out'
        }
    );

    gsap.to('.progress-line-anim', {
        width: '100%',
        scrollTrigger: {
            trigger: '.col-final-cta',
            start: 'top 80%',
            end: 'bottom bottom',
            scrub: true
        }
    });

    // Magnetic Button
    const magneticBtn = document.querySelector('.magnetic-btn');
    if (magneticBtn) {
        magneticBtn.addEventListener('mousemove', (e) => {
            const rect = magneticBtn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            gsap.to(magneticBtn, { x: x * 0.4, y: y * 0.4, duration: 0.3 });
        });
        magneticBtn.addEventListener('mouseleave', () => {
            gsap.to(magneticBtn, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.3)' });
        });
    }
    // Force refresh ScrollTrigger after all assets load to prevent pinning issues
    window.addEventListener('load', () => {
        ScrollTrigger.refresh();
    });
});


