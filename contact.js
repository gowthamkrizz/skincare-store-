// contact.js - Redesigned Premium Contact Page
document.addEventListener('DOMContentLoaded', () => {
    gsap.registerPlugin(ScrollTrigger);

    // 01 - HERO ANIMATIONS
    const heroTl = gsap.timeline();

    // Reveal image
    heroTl.to('.co-hero-img-wrap', {
        clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
        duration: 1.5,
        ease: 'power3.inOut'
    });

    // Stagger text lines
    heroTl.from('.co-hero-text .co-eyebrow', {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out'
    }, "-=1");

    heroTl.from('.co-hero-text .line', {
        y: 100,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out'
    }, "-=0.8");

    heroTl.from('.co-floating-btn', {
        scale: 0,
        opacity: 0,
        duration: 0.8,
        ease: 'back.out(1.5)'
    }, "-=0.5");

    // Mouse Parallax on Hero Image
    const heroImg = document.querySelector('.co-hero-img');
    const heroSection = document.querySelector('.co-hero');
    
    if (heroImg && heroSection && window.innerWidth > 900) {
        heroSection.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 20.0;
            const y = (e.clientY / window.innerHeight - 0.5) * 20.0;
            
            gsap.to(heroImg, {
                x: x,
                y: y,
                duration: 1,
                ease: 'power2.out'
            });
        });
    }

    // 02 - INTERACTIVE CHOICES
    const choices = document.querySelectorAll('.co-choice-item');
    const cursorContainer = document.querySelector('.co-cursor-img-container');
    const cursorImg = document.querySelector('.co-cursor-img');

    if (window.innerWidth > 900) {
        // Cursor Follower
        document.addEventListener('mousemove', (e) => {
            if (cursorContainer.classList.contains('active')) {
                gsap.to(cursorContainer, {
                    x: e.clientX,
                    y: e.clientY,
                    duration: 0.3,
                    ease: 'power2.out'
                });
            }
        });
    }

    choices.forEach((choice, index) => {
        const details = choice.querySelector('.co-choice-details');
        
        // Hover to show image
        choice.addEventListener('mouseenter', () => {
            if (window.innerWidth > 900) {
                const imgSrc = choice.getAttribute('data-img');
                cursorImg.src = imgSrc;
                cursorContainer.classList.add('active');
            }
        });

        choice.addEventListener('mouseleave', () => {
            cursorContainer.classList.remove('active');
        });

        // Click to expand
        choice.addEventListener('click', (e) => {
            if (e.target.tagName.toLowerCase() === 'a') return; // Don't trigger if clicking link
            
            const isOpen = choice.classList.contains('open');
            
            // Close all
            choices.forEach(c => {
                c.classList.remove('open');
                gsap.to(c.querySelector('.co-choice-details'), {
                    height: 0,
                    opacity: 0,
                    duration: 0.4,
                    ease: 'power2.out'
                });
            });

            // Open clicked
            if (!isOpen) {
                choice.classList.add('open');
                gsap.to(details, {
                    height: 'auto',
                    opacity: 1,
                    duration: 0.5,
                    ease: 'power2.out'
                });
            }
        });
        
        // Stagger entrance on scroll
        gsap.from(choice, {
            y: 50,
            opacity: 0,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: '.co-choices-list',
                start: 'top 80%',
            },
            delay: index * 0.15
        });
    });

    // 03 - STUDIO (Contact Form)
    gsap.from('.co-studio-left > *', {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.co-studio',
            start: 'top 70%'
        }
    });

    gsap.from('.co-form-group', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power2.out',
        scrollTrigger: {
            trigger: '.co-form',
            start: 'top 75%'
        }
    });
    
    gsap.from('.co-submit-btn', {
        x: -20,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
            trigger: '.co-submit-btn',
            start: 'top 85%'
        }
    });

    // 04 - MAP LOCATION
    gsap.from('.co-map-info > *', {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.co-map',
            start: 'top 70%'
        }
    });

    gsap.fromTo('.co-map-embed', 
        { clipPath: 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)' },
        { 
            clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
            duration: 1.5,
            ease: 'power3.inOut',
            scrollTrigger: {
                trigger: '.co-map',
                start: 'top 60%'
            }
        }
    );

    // 05 - IMMERSIVE CLOSING
    const closingTl = gsap.timeline({
        scrollTrigger: {
            trigger: '.co-closing',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1
        }
    });

    closingTl.to('.co-closing-img', {
        scale: 1.2,
        ease: 'none'
    });
    
    // Fade to footer transition is handled naturally by layout, but we can animate text
    gsap.from('.co-closing-content > *', {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.co-closing',
            start: 'top 60%'
        }
    });
});
