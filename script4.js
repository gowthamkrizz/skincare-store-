document.addEventListener('DOMContentLoaded', () => {
    
    // --- Mobile Menu Toggle ---
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileNav = document.getElementById('mobileNav');
    const closeMobileNav = document.getElementById('closeMobileNav');
    const mobileNavOverlay = document.getElementById('mobileNavOverlay');

    function toggleMobileMenu() {
        mobileNav.classList.toggle('active');
        mobileNavOverlay.classList.toggle('active');
        
        if (mobileNav.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
            document.documentElement.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
            document.documentElement.style.overflow = '';
        }
    }

    if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    if (closeMobileNav) closeMobileNav.addEventListener('click', toggleMobileMenu);
    if (mobileNavOverlay) mobileNavOverlay.addEventListener('click', toggleMobileMenu);

    // Close menu when clicking any link
    const mobileLinks = document.querySelectorAll('.mobile-nav-links a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileNav.classList.remove('active');
            mobileNavOverlay.classList.remove('active');
            document.body.style.overflow = '';
            document.documentElement.style.overflow = '';
        });
    });

    // --- Cart Drawer Toggle ---
    const cartToggleBtn = document.getElementById('cartToggleBtn');
    const cartDrawer = document.getElementById('cartDrawer');
    const closeCart = document.getElementById('closeCart');
    const cartOverlay = document.getElementById('cartOverlay');

    function toggleCart() {
        cartDrawer.classList.toggle('active');
        cartOverlay.classList.toggle('active');
    }
if (cartToggleBtn) cartToggleBtn.addEventListener('click', toggleCart);
if (closeCart) closeCart.addEventListener('click', toggleCart);
if (cartOverlay) cartOverlay.addEventListener('click', toggleCart);

    // --- Cart Logic ---
    const addToCartBtns = document.querySelectorAll('.add-to-cart');
    const cartItemsContainer = document.getElementById('cartItemsContainer');
    const cartSubtotalEl = document.getElementById('cartSubtotal');
    const cartCountEls = document.querySelectorAll('.cart-count');
    
    let cart = [];

    function updateCartUI() {
        // Update count
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCountEls.forEach(el => el.textContent = totalItems);

        // Update Subtotal
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartSubtotalEl.textContent = `$${subtotal.toFixed(2)}`;

        // Render Items
        cartItemsContainer.innerHTML = '';
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="empty-cart-msg">Your cart is currently empty.</p>';
            return;
        }

        cart.forEach((item, index) => {
            const itemEl = document.createElement('div');
            itemEl.classList.add('cart-item');
            itemEl.innerHTML = `
                <img src="${item.img}" alt="${item.name}">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>$${item.price.toFixed(2)} x ${item.quantity}</p>
                    <button class="remove-item" data-index="${index}" style="color: #D9534F; font-size: 0.8rem; margin-top: 0.5rem; text-decoration: underline;">Remove</button>
                </div>
            `;
            cartItemsContainer.appendChild(itemEl);
        });

        // Add event listeners to remove buttons
        document.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = parseInt(e.target.getAttribute('data-index'));
                cart.splice(index, 1);
                updateCartUI();
            });
        });
    }

    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const name = btn.getAttribute('data-name');
            const price = parseFloat(btn.getAttribute('data-price'));
            const img = btn.getAttribute('data-img');

            const existingItem = cart.find(item => item.name === name);
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({ name, price, img, quantity: 1 });
            }

            updateCartUI();
            toggleCart(); // Open cart to show added item
        });
    });

    // --- Sticky Header Scroll ---
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- GSAP Hero Animations ---
    if (typeof gsap !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        const tl = gsap.timeline();

        // Reveal Eyebrow
        tl.to('.hero-eyebrow', { opacity: 1, duration: 0.5, ease: 'power2.out', delay: 0.2 })
        
        // Line-by-line reveal for title
        .to('.line-reveal', {
            y: '0%',
            duration: 1,
            stagger: 0.15,
            ease: 'power4.out'
        }, "-=0.2")

        // Fade in description and CTA
        .to('.hero-description', { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, "-=0.5")
        .to('.hero-cta', { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, "-=0.6");



        // --- Luxury Category Section Animations ---
        // Header Text Reveal
        gsap.from('.gs-reveal-cat', {
            scrollTrigger: {
                trigger: '.luxury-categories',
                start: 'top 80%',
            },
            y: 40,
            opacity: 0,
            duration: 1,
            stagger: 0.15,
            ease: 'power3.out'
        });

        // Cards Staggered Reveal
        gsap.from('.cat-card', {
            scrollTrigger: {
                trigger: '.category-grid',
                start: 'top 75%',
            },
            y: 60,
            opacity: 0,
            duration: 1.2,
            stagger: 0.2,
            ease: 'power3.out'
        });

        // Image Scale-down Reveal (Premium Effect)
        gsap.from('.cat-image-wrapper img', {
            scrollTrigger: {
                trigger: '.category-grid',
                start: 'top 75%',
            },
            scale: 1.2,
            duration: 1.5,
            stagger: 0.2,
            ease: 'power2.out'
        });

        // --- Trending Now Interactive ---
        gsap.from('.gs-reveal-trend', {
            scrollTrigger: {
                trigger: '.trending-interactive',
                start: 'top 75%',
            },
            y: 40,
            opacity: 0,
            duration: 1,
            stagger: 0.15,
            ease: 'power3.out'
        });

        const trendingData = [
            { img: "assets/images/cat-skincare-new.webp", title: "HYDRATING FACE CREAM", desc: "Deep hydration &bull; Barrier support", price: "$48.00" },
            { img: "assets/images/hero-bottle.webp", title: "RADIANCE SERUM", desc: "Glow &bull; Vitamin C", price: "$65.00" },
            { img: "assets/images/cat-body.webp", title: "SILK BODY LOTION", desc: "Nourishing &bull; Lightweight", price: "$32.00" },
            { img: "assets/images/cat-makeup-new.webp", title: "NOURISHING LIP OIL", desc: "Gloss &bull; Plumping", price: "$24.00" }
        ];

        let currentIndex = 0;
        const featuredImage = document.getElementById('featuredImage');
        const featuredTitle = document.getElementById('featuredTitle');
        const featuredDesc = document.getElementById('featuredDesc');
        const featuredPrice = document.getElementById('featuredPrice');
        const activeCount = document.getElementById('activeCount');
        const railItems = document.querySelectorAll('.rail-item');
        const railDots = document.querySelectorAll('.rail-dots .dot');

        function updateTrending(index) {
            if (index === currentIndex) return;
            const data = trendingData[index];
            
            // GSAP Crossfade Timeline
            const tl = gsap.timeline();
            
            // Fade out current
            tl.to([featuredImage, featuredTitle, featuredDesc, featuredPrice], {
                opacity: 0,
                y: -10,
                duration: 0.3,
                stagger: 0.05,
                ease: 'power2.in',
                onComplete: () => {
                    featuredImage.src = data.img;
                    featuredTitle.innerHTML = data.title;
                    featuredDesc.innerHTML = data.desc;
                    featuredPrice.innerHTML = data.price;
                    activeCount.innerHTML = `0${index + 1}`;
                    
                    // Update active classes
                    railItems.forEach(item => item.classList.remove('active'));
                    railDots.forEach(dot => dot.classList.remove('active'));
                    railItems[index].classList.add('active');
                    railDots[index].classList.add('active');
                    currentIndex = index;
                }
            })
            // Fade in new
            .to([featuredImage, featuredTitle, featuredDesc, featuredPrice], {
                opacity: 1,
                y: 0,
                duration: 0.5,
                stagger: 0.1,
                ease: 'power3.out'
            });
        }

        railItems.forEach((item, index) => {
            item.addEventListener('click', () => updateTrending(index));
        });
if (document.getElementById('')) document.getElementById('').addEventListener('click', () => {
            updateTrending((currentIndex + 1) % trendingData.length);
        });
if (document.getElementById('')) document.getElementById('').addEventListener('click', () => {
            updateTrending((currentIndex - 1 + trendingData.length) % trendingData.length);
        });
    }

            // --- SECTION 04: The Beauty Ritual ---
        gsap.from('.gs-reveal-ritual-text h2, .gs-reveal-ritual-text .btn', {
            scrollTrigger: { trigger: '.beauty-ritual', start: 'top 75%' },
            y: 30, opacity: 0, duration: 1, stagger: 0.2, ease: 'power3.out'
        });
        
        gsap.from('.ritual-bg', {
            scrollTrigger: { trigger: '.beauty-ritual', start: 'top bottom', end: 'bottom top', scrub: true },
            scale: 1.1, ease: 'none'
        });
        
        gsap.to('.parallax-bottle', {
            scrollTrigger: { trigger: '.beauty-ritual', start: 'top bottom', end: 'bottom top', scrub: true },
            y: -50, ease: 'none'
        });
        
        const tlRitual = gsap.timeline({
            scrollTrigger: {
                trigger: '.ritual-timeline',
                start: 'top 80%',
                end: 'bottom 60%',
                scrub: 1
            }
        });
        tlRitual.from('.timeline-line', { height: 0, ease: 'none' })
                .from('.ritual-step', { opacity: 0, x: -20, stagger: 0.1, ease: 'power2.out' }, "<0.1");

        // --- SECTION 05: Editorial Hero (Cinematic Lab Redesign) ---
        const editorialSection = document.querySelector('.editorial-hero');
        if (editorialSection) {
            
            // 1. Entrance Animations Timeline
            const editorialTl = gsap.timeline({
                scrollTrigger: {
                    trigger: '.editorial-hero',
                    start: 'top 75%'
                }
            });

            // Eyebrow: expand letter spacing and fade in
            editorialTl.fromTo('.gs-editorial-eyebrow',
                { opacity: 0, letterSpacing: '0px' },
                { opacity: 1, letterSpacing: '3px', duration: 1.2, ease: 'power3.out' }
            )
            // Headline words: line-by-line reveal with blur
            .fromTo('.gs-editorial-headline .line-text',
                { y: '100%', opacity: 0, filter: 'blur(10px)' },
                { y: '0%', opacity: 1, filter: 'blur(0px)', duration: 1.5, stagger: 0.15, ease: 'expo.out' },
                "-=0.8"
            )
            // Description fade-in
            .fromTo('.gs-editorial-desc',
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 1, ease: 'power3.out' },
                "-=1"
            )
            // CTA scale-in and draw border
            .fromTo('.gs-editorial-cta',
                { opacity: 0, scale: 0.9 },
                { opacity: 1, scale: 1, duration: 1, ease: 'back.out(1.2)' },
                "-=0.8"
            )
            .fromTo('.cta-border-svg circle',
                { strokeDashoffset: 300 },
                { strokeDashoffset: 0, duration: 1.5, ease: 'power3.out' },
                "-=0.8"
            )
            // Product entrance from right (slow 3D rotation, scale down, fade in)
            .fromTo('.gs-editorial-right',
                { opacity: 0, x: 100, rotationY: 20, scale: 1.1 },
                { opacity: 1, x: 0, rotationY: 0, scale: 1, duration: 2, ease: 'power4.out' },
                "-=2"
            );

            // 2. Continuous floating animation for the bottle
            gsap.to('.floating-anim', {
                y: -15,
                rotationZ: 1,
                duration: 4,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut'
            });

            // 3. Mouse interaction (Spotlight & 3D Tilt Parallax)
            const spotlight = document.querySelector('.editorial-spotlight');
            const productArea = document.querySelector('.gs-parallax-product');
            const mainBottle = document.querySelector('.main-bottle');

            editorialSection.addEventListener('mousemove', (e) => {
                const rect = editorialSection.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                // Move spotlight
                gsap.to(spotlight, {
                    x: x,
                    y: y,
                    duration: 0.6,
                    ease: 'power2.out'
                });

                // Subtle 3D tilt for product
                const tiltX = (e.clientY / window.innerHeight - 0.5) * 10; // degrees
                const tiltY = (e.clientX / window.innerWidth - 0.5) * -10; // degrees

                if (productArea && mainBottle) {
                    gsap.to(productArea, {
                        rotationX: tiltX,
                        rotationY: tiltY,
                        duration: 1,
                        ease: 'power2.out'
                    });
                    // Subtle opposite movement for the bottle
                    gsap.to(mainBottle, {
                        x: tiltY * -1.5,
                        y: tiltX * -1.5,
                        duration: 1,
                        ease: 'power2.out'
                    });
                }
            });

            editorialSection.addEventListener('mouseleave', () => {
                if (productArea && mainBottle) {
                    gsap.to(productArea, { rotationX: 0, rotationY: 0, duration: 1.5, ease: 'power2.out' });
                    gsap.to(mainBottle, { x: 0, y: 0, duration: 1.5, ease: 'power2.out' });
                }
            });

            // 4. Scroll Parallax (Depth Effect)
            gsap.to('.editorial-left', {
                scrollTrigger: {
                    trigger: '.editorial-hero',
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 1
                },
                y: -50,
                ease: 'none'
            });

            gsap.to('.gs-parallax-product', {
                scrollTrigger: {
                    trigger: '.editorial-hero',
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 1
                },
                y: -150,
                rotationZ: 5,
                ease: 'none'
            });

            // 5. Scroll Progress Fill
            gsap.to('.scroll-progress-fill', {
                scrollTrigger: {
                    trigger: '.editorial-hero',
                    start: 'top center',
                    end: 'bottom center',
                    scrub: true
                },
                height: '100%',
                ease: 'none'
            });
        }

        // --- SECTION 06: What's New For You ---
        gsap.from('.gs-reveal-whatsnew', {
            scrollTrigger: { trigger: '.whats-new-section', start: 'top 80%' },
            y: 30, opacity: 0, duration: 1, stagger: 0.2, ease: 'power3.out'
        });

        // --- SECTION 07: Bring Out the Hidden Beauty ---
        const hbSection = document.querySelector('.hidden-beauty-section');
        if (hbSection) {
            // Center card entrance
            gsap.fromTo('.gs-hidden-card',
                { opacity: 0, y: 40, scale: 0.95 },
                {
                    scrollTrigger: { trigger: '.hidden-beauty-section', start: 'top 60%' },
                    opacity: 1, y: 0, scale: 1, duration: 1, ease: 'power3.out'
                }
            );

            // Floating card animation
            gsap.to('.gs-hidden-card', {
                y: -15,
                duration: 3,
                yoyo: true,
                repeat: -1,
                ease: 'sine.inOut'
            });

            // Product and Floral Parallax
            gsap.to('.gs-hb-product', {
                yPercent: -15,
                scale: 1.05,
                ease: 'none',
                scrollTrigger: {
                    trigger: '.hidden-beauty-section',
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true
                }
            });

            gsap.to('.hb-floral-bg', {
                yPercent: 20,
                xPercent: -5,
                ease: 'none',
                scrollTrigger: {
                    trigger: '.hidden-beauty-section',
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true
                }
            });

            // Automatic Image Slider
            const slides = gsap.utils.toArray('.hb-slide');
            if (slides.length > 1) {
                let currentIndex = 0;
                
                // Set initial progress bar height (1 of 4 slides = 25%)
                gsap.set('.hb-progress-bar', { height: `${(1 / slides.length) * 100}%` });

                setInterval(() => {
                    const currentSlide = slides[currentIndex];
                    currentIndex = (currentIndex + 1) % slides.length;
                    const nextSlide = slides[currentIndex];

                    // Setup next slide behind the scenes
                    gsap.set(nextSlide, { zIndex: 2, clipPath: 'inset(0 0 0 100%)', opacity: 0 });
                    gsap.set(currentSlide, { zIndex: 1 });

                    // Animate next slide in over the current slide
                    gsap.to(nextSlide, { 
                        clipPath: 'inset(0 0 0 0%)', 
                        opacity: 1, 
                        duration: 1.4, 
                        ease: 'power2.inOut',
                        onComplete: () => {
                            // Clean up old slide
                            gsap.set(currentSlide, { opacity: 0, zIndex: 0 });
                            slides.forEach(s => s.classList.remove('active'));
                            nextSlide.classList.add('active');
                        }
                    });

                    // Update progress bar smoothly
                    const targetHeight = ((currentIndex + 1) / slides.length) * 100;
                    gsap.to('.hb-progress-bar', { 
                        height: `${targetHeight}%`, 
                        duration: 1.4, 
                        ease: 'power2.inOut' 
                    });
                }, 3500);
            }
        }

        // --- SECTION 08: Loved by Real Skin ---
        const edTestimonials = document.querySelector('.editorial-testimonials');
        if (edTestimonials) {
            // Entrance Reveal
            gsap.from('.gs-ed-reveal', {
                scrollTrigger: { trigger: '.editorial-testimonials', start: 'top 75%' },
                y: 30, opacity: 0, duration: 1, stagger: 0.15, ease: 'power3.out'
            });

            // Parallax Effects
            gsap.to('.gs-ed-parallax-img', {
                yPercent: -8,
                ease: 'none',
                scrollTrigger: { trigger: '.editorial-testimonials', start: 'top bottom', end: 'bottom top', scrub: true }
            });
            gsap.to('.gs-ed-parallax-shape', {
                yPercent: 12,
                ease: 'none',
                scrollTrigger: { trigger: '.editorial-testimonials', start: 'top bottom', end: 'bottom top', scrub: true }
            });
            gsap.to('.gs-ed-parallax-quote', {
                yPercent: -4,
                rotation: 5,
                ease: 'none',
                scrollTrigger: { trigger: '.editorial-testimonials', start: 'top bottom', end: 'bottom top', scrub: true }
            });

            // Data for the slider
            const testimonialsData = [
                {
                    quote: '"My skin has never felt this hydrated."',
                    name: 'Aanya',
                    productStr: 'Purchased: Hydrating Face Cream',
                    imgSrc: 'assets/images/detox_cream.webp' 
                },
                {
                    quote: '"The radiance serum completely transformed my morning routine."',
                    name: 'Sarah',
                    productStr: 'Purchased: Radiance Serum',
                    imgSrc: 'assets/images/cat-skincare-new.webp'
                },
                {
                    quote: '"Luxurious feel without being greasy. Absolutely in love."',
                    name: 'Priya',
                    productStr: 'Purchased: Silk Body Lotion',
                    imgSrc: 'assets/images/flores_lotion.webp'
                },
                {
                    quote: '"A game changer for my evening wind-down routine."',
                    name: 'Meera',
                    productStr: 'Purchased: Nourishing Night Cream',
                    imgSrc: 'assets/images/detox_cream.webp'
                },
                {
                    quote: '"The perfect balance of glow and hydration. Highly recommend."',
                    name: 'Ananya',
                    productStr: 'Purchased: Vitamin C Glow Serum',
                    imgSrc: 'assets/images/hero-bottle.webp'
                }
            ];

            let edCurrentIndex = 0;
            const edCustImgs = document.querySelectorAll('.ed-cust-img');
            const edQuoteText = document.getElementById('ed-quote-text');
            const edCustName = document.getElementById('ed-cust-name');
            const edProdName = document.getElementById('ed-prod-name');
            const edProdImg = document.getElementById('ed-prod-img');
            const edDots = document.querySelectorAll('.ed-dot');
            const edStage = document.getElementById('ed-stage');
            
            let autoSliderTimer;

            function updateEditorialTestimonial(index) {
                // Safely update images
                edCustImgs.forEach(img => img.classList.remove('active'));
                if (edCustImgs[index]) edCustImgs[index].classList.add('active');

                // Safely update dots immediately
                edDots.forEach(dot => dot.classList.remove('active'));
                if (edDots[index]) edDots[index].classList.add('active');

                // Animate Text Safely
                if (window.gsap) {
                    gsap.killTweensOf('.ed-quote-text-container');
                    gsap.to('.ed-quote-text-container', {
                        opacity: 0, y: 10, duration: 0.2,
                        onComplete: () => {
                            if (edQuoteText) edQuoteText.innerText = testimonialsData[index].quote;
                            if (edCustName) edCustName.innerText = testimonialsData[index].name;
                            if (edProdName) edProdName.innerText = testimonialsData[index].productStr;
                            if (edProdImg) edProdImg.src = testimonialsData[index].imgSrc;
                            gsap.to('.ed-quote-text-container', { opacity: 1, y: 0, duration: 0.3 });
                        }
                    });
                }
            }

            function nextEdTestimonial() {
                edCurrentIndex = (edCurrentIndex + 1) % edCustImgs.length;
                updateEditorialTestimonial(edCurrentIndex);
            }

            function prevEdTestimonial() {
                edCurrentIndex = (edCurrentIndex - 1 + edCustImgs.length) % edCustImgs.length;
                updateEditorialTestimonial(edCurrentIndex);
            }

            // Expose function globally so inline HTML onclick can reach it
            window.goToEdTestimonial = function(index) {
                if (index === edCurrentIndex) return; // ignore clicks on already active
                edCurrentIndex = index;
                updateEditorialTestimonial(edCurrentIndex);
                stopEdAutoplay();
                startEdAutoplay();
            };

            function startEdAutoplay() {
                clearInterval(autoSliderTimer);
                autoSliderTimer = setInterval(nextEdTestimonial, 5000);
            }

            function stopEdAutoplay() {
                clearInterval(autoSliderTimer);
            }

            // Init
            updateEditorialTestimonial(0);
            startEdAutoplay();

            // Hover Pause
            edStage.addEventListener('mouseenter', stopEdAutoplay);
            edStage.addEventListener('mouseleave', startEdAutoplay);

            // Controls
            const nextBtn = document.getElementById('ed-next');
            const prevBtn = document.getElementById('ed-prev');
            
            if (nextBtn) {
                nextBtn.addEventListener('click', () => {
                    nextEdTestimonial();
                    stopEdAutoplay(); startEdAutoplay(); // Reset timer
                });
            }
            if (prevBtn) {
                prevBtn.addEventListener('click', () => {
                    prevEdTestimonial();
                    stopEdAutoplay(); startEdAutoplay();
                });
            }
        }

        // --- SECTION 09: Cinematic Ritual Experience ---
        const ritualSection = document.querySelector('.cinematic-ritual-section');
        if (ritualSection && window.gsap) {
            
            // 1. Initial Header Reveal (Moody, Slower)
            gsap.from('.gs-ritual-reveal', {
                scrollTrigger: { trigger: ritualSection, start: 'top 75%' },
                y: 40, opacity: 0, duration: 1.5, stagger: 0.2, ease: 'power4.out'
            });

            // 2. Cinematic Image Entrance & Parallax Layer Setup
            const ritualImg = document.querySelector('.ritual-main-img');
            gsap.fromTo(ritualImg, 
                { scale: 0.95, transformOrigin: 'center center' }, // slightly less scale difference for subtle feel
                {
                    scale: 1.05, // scales up more on scroll
                    ease: 'none',
                    scrollTrigger: {
                        trigger: '.ritual-immersive-container',
                        start: 'top 85%',
                        end: 'top 10%',
                        scrub: 1.5 // slower scrub
                    }
                }
            );

            // subtle parallax on scroll
            gsap.to(ritualImg, {
                yPercent: 8, // a bit more depth
                ease: 'none',
                scrollTrigger: {
                    trigger: '.ritual-immersive-container',
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 1.5
                }
            });

            // 3. Scroll Storytelling (Hotspots & Progress)
            const mm = gsap.matchMedia();
            
            mm.add("(min-width: 993px)", () => {
                const ritHotspots = document.querySelectorAll('.rit-hotspot');
                const ritProgFill = document.querySelector('.rit-prog-line-fill');
                const ritProgSteps = document.querySelectorAll('.rit-prog-step');

                const ritTl = gsap.timeline({
                    scrollTrigger: {
                        trigger: '.ritual-immersive-container',
                        start: 'center center',
                        end: '+=3000', // Slower scrolling (extended pinning)
                        pin: true,
                        scrub: 1.5, // Smooth scrub
                        anticipatePin: 1,
                        onUpdate: (self) => {
                            if (ritHotspots.length > 0) {
                                const totalSteps = ritHotspots.length;
                                // Add a small buffer so the last step stays active slightly longer
                                const activeIndex = Math.min(Math.floor(self.progress * (totalSteps - 0.1)), totalSteps - 1);
                                
                                ritHotspots.forEach((h, i) => {
                                    if (i === activeIndex) {
                                        h.classList.add('show-card');
                                        if(ritProgSteps[i]) ritProgSteps[i].classList.add('active');
                                    } else {
                                        h.classList.remove('show-card');
                                        if(ritProgSteps[i]) ritProgSteps[i].classList.remove('active');
                                    }
                                });
                            }
                        }
                    }
                });

                // Set initial state for tweens
                if (ritHotspots.length > 0) {
                    gsap.set(ritHotspots[0], { opacity: 1, scale: 1 });
                }

                ritHotspots.forEach((hotspot, i) => {
                    if (i === 0) return; // skip first

                    // We use timeline labels to sync everything
                    const label = 'step' + i;

                    // Animate progress bar fill height smoothly
                    ritTl.to(ritProgFill, {
                        height: `${(i / (ritHotspots.length - 1)) * 100}%`,
                        duration: 1,
                        ease: 'none'
                    }, label);

                    // Crossfade hotspots (dramatic fade)
                    ritTl.to(ritHotspots[i-1], { opacity: 0, scale: 0.95, duration: 1, ease: 'power2.inOut' }, label);
                    ritTl.to(hotspot, { opacity: 1, scale: 1, duration: 1, ease: 'power2.inOut' }, label);
                });
            });
        }

    // --- Drifting Petals Effect ---
    const petalsContainer = document.getElementById('petalsContainer');
    if (petalsContainer) {
        for (let i = 0; i < 15; i++) {
            const petal = document.createElement('div');
            petal.classList.add('petal');
            
            // Randomize size and position
            const size = Math.random() * 15 + 10;
            petal.style.width = `${size}px`;
            petal.style.height = `${size}px`;
            petal.style.left = `${Math.random() * 100}vw`;
            petal.style.top = `${Math.random() * 100}vh`;
            
            petalsContainer.appendChild(petal);
            
            if (typeof gsap !== 'undefined') {
                gsap.to(petal, {
                    y: '+=200',
                    x: `+=${(Math.random() - 0.5) * 100}`,
                    rotation: Math.random() * 360,
                    duration: Math.random() * 10 + 15,
                    repeat: -1,
                    yoyo: true,
                    ease: 'sine.inOut'
                });
            }
        }
    }

    // --- Magnetic Buttons ---
    const magneticBtns = document.querySelectorAll('.magnetic-btn');
    magneticBtns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            gsap.to(btn, {
                x: x * 0.2,
                y: y * 0.2,
                duration: 0.3,
                ease: 'power2.out'
            });
        });
        
        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, {
                x: 0,
                y: 0,
                duration: 0.7,
                ease: 'elastic.out(1, 0.3)'
            });
        });
    });

    // Initialize AOS for any other elements
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            once: true,
            offset: 100
        });
    }
});



