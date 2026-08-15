// 404 Page GSAP Animations

document.addEventListener("DOMContentLoaded", () => {
    // Only run if GSAP is available
    if (typeof gsap !== "undefined") {
        
        // 1. Staggered reveal for the "404" digits
        gsap.to('.err-digit', {
            y: 0,
            opacity: 1,
            duration: 1.5,
            stagger: 0.2,
            ease: "power4.out",
            delay: 0.2
        });

        // 2. Fade in the rest of the content (title, desc, button)
        const tl = gsap.timeline({ delay: 1 });
        
        tl.fromTo('.error-title', 
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.2, ease: "power3.out" }
        )
        .fromTo('.error-desc', 
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.2, ease: "power3.out" },
            "-=0.8"
        )
        .fromTo('.error-btn', 
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.2, ease: "power3.out" },
            "-=0.9"
        );

        // Make the main container visible smoothly as well
        gsap.to('.error-content', { opacity: 1, duration: 0.1 });

        // 3. Immersive moving animations for background aesthetic shapes
        gsap.to('.gs-err-float', {
            y: 100, x: 80, scale: 1.1,
            duration: 8, repeat: -1, yoyo: true, ease: "sine.inOut"
        });

        gsap.to('.gs-err-float-delay', {
            y: -120, x: -100, scale: 1.2,
            duration: 10, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 1.5
        });

        gsap.to('.gs-err-float-fast', {
            y: -80, x: 120, scale: 0.9,
            duration: 7, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 0.5
        });

        // 4. Content-related floating elements (botanicals and product)
        gsap.to('.gs-err-parallax', {
            y: -40, x: -30, rotation: -25,
            duration: 6, repeat: -1, yoyo: true, ease: "sine.inOut"
        });

        gsap.to('.gs-err-parallax-delay', {
            y: 50, x: 20, rotation: 55,
            duration: 8, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 1
        });

        gsap.to('.gs-err-parallax-fast', {
            y: 30, x: -40, rotation: -40,
            duration: 5, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 2
        });

        // 5. Interactive Mouse Parallax for the entire 404 container
        const errorContainer = document.querySelector('.error-container');
        document.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 20;
            const y = (e.clientY / window.innerHeight - 0.5) * 20;
            
            gsap.to(errorContainer, {
                x: x,
                y: y,
                duration: 1,
                ease: "power2.out"
            });
        });
    }
});
