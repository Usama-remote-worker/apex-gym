// ===== GSAP SETUP =====
gsap.registerPlugin(ScrollTrigger);

// ===== CUSTOM LIQUID CURSOR =====
class LiquidCursor {
    constructor() {
        this.cursor = document.querySelector('.cursor-blob');
        this.cursorX = 0;
        this.cursorY = 0;
        this.targetX = 0;
        this.targetY = 0;
        this.isExpanded = false;
        this.velocity = 0;
        this.friction = 0.95;
        this.isVisible = false;
        
        // Debug log
        console.log('Liquid Cursor initialized:', this.cursor);
        
        this.init();
    }

    init() {
        // Activate custom cursor
        document.body.classList.add('custom-cursor');
        
        // Ensure cursor is visible
        if (this.cursor) {
            this.cursor.classList.add('active');
            this.cursor.style.pointerEvents = 'none';
            this.cursor.style.position = 'fixed';
            this.cursor.style.zIndex = '9999';
            console.log('Cursor element activated');
        } else {
            console.warn('Cursor element not found!');
            return;
        }
        
        // Track mouse movement
        document.addEventListener('mousemove', (e) => this.trackMouse(e));
        document.addEventListener('mouseenter', () => this.show());
        document.addEventListener('mouseleave', () => this.hide());
        
        // Track interactive elements
        this.trackInteractiveElements();
        
        // Animate cursor
        this.animate();
        
        console.log('Liquid Cursor fully initialized');
    }

    trackMouse(e) {
        this.targetX = e.clientX;
        this.targetY = e.clientY;
        if (!this.isVisible) {
            this.show();
        }
    }

    animate() {
        // Apply inertia with easing
        this.cursorX += (this.targetX - this.cursorX) * 0.15;
        this.cursorY += (this.targetY - this.cursorY) * 0.15;
        
        if (this.cursor) {
            this.cursor.style.left = (this.cursorX - 15) + 'px';
            this.cursor.style.top = (this.cursorY - 15) + 'px';
        }
        
        requestAnimationFrame(() => this.animate());
    }

    trackInteractiveElements() {
        const interactiveElements = document.querySelectorAll(
            'a, button, .cta-button, .plan-button, .btn-secondary, .submit-btn, input, select, textarea, .hamburger'
        );
        
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => this.expand());
            el.addEventListener('mouseleave', () => this.contract());
        });
    }

    expand() {
        if (this.isExpanded || !this.cursor) return;
        this.isExpanded = true;
        
        gsap.to(this.cursor, {
            width: 60,
            height: 60,
            duration: 0.3,
            ease: 'power2.out'
        });
        
        this.cursor.classList.add('expanded');
    }

    contract() {
        if (!this.isExpanded || !this.cursor) return;
        this.isExpanded = false;
        
        gsap.to(this.cursor, {
            width: 30,
            height: 30,
            duration: 0.3,
            ease: 'power2.out'
        });
        
        this.cursor.classList.remove('expanded');
    }

    show() {
        if (this.isVisible || !this.cursor) return;
        this.isVisible = true;
        
        gsap.to(this.cursor, {
            opacity: 0.95,
            duration: 0.2
        });
    }

    hide() {
        if (!this.isVisible || !this.cursor) return;
        this.isVisible = false;
        
        gsap.to(this.cursor, {
            opacity: 0,
            duration: 0.2
        });
    }
}

// Initialize liquid cursor when DOM is ready
let liquidCursor;
document.addEventListener('DOMContentLoaded', () => {
    liquidCursor = new LiquidCursor();
});

// ===== HERO CINEMATIC ENTRANCE =====
function initHeroEntrance() {
    const heroContent = document.querySelector('.hero-content');
    
    if (!heroContent) return;
    
    const heading = heroContent.querySelector('h2');
    const paragraph = heroContent.querySelector('p');
    const button = heroContent.querySelector('.cta-button');
    
    // Create timeline for staggered entrance
    const tl = gsap.timeline();
    
    // Animate heading
    if (heading) {
        tl.from(heading, {
            opacity: 0,
            y: 60,
            filter: 'blur(10px)',
            duration: 1.2,
            ease: 'power4.out'
        }, 0);
    }
    
    // Animate paragraph
    if (paragraph) {
        tl.from(paragraph, {
            opacity: 0,
            y: 40,
            filter: 'blur(8px)',
            duration: 1,
            ease: 'power4.out'
        }, 0.3);
    }
    
    // Animate button
    if (button) {
        tl.from(button, {
            opacity: 0,
            y: 30,
            scale: 0.8,
            filter: 'blur(5px)',
            duration: 0.9,
            ease: 'power4.out'
        }, 0.6);
    }
}

// ===== SCROLL TRIGGER REVEALS =====
function initScrollReveals() {
    // Register ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);
    
    // Feature cards
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 80%',
                end: 'top 20%',
                scrub: 1,
                markers: false
            },
            opacity: 0,
            y: 30,
            scale: 0.9,
            duration: 1,
            delay: index * 0.1,
            ease: 'power2.out'
        });
    });
    
    // Class cards
    const classCards = document.querySelectorAll('.class-card');
    classCards.forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 80%',
                end: 'top 20%',
                scrub: 1
            },
            opacity: 0,
            scale: 0.85,
            duration: 1,
            delay: index * 0.12,
            ease: 'back.out'
        });
    });
    
    // Testimonials
    const testimonials = document.querySelectorAll('.testimonial');
    testimonials.forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                end: 'top 25%',
                scrub: 1
            },
            opacity: 0,
            x: index % 2 === 0 ? -50 : 50,
            scale: 0.95,
            duration: 1,
            ease: 'power2.out'
        });
    });
    
    // Service cards
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 80%',
                end: 'top 20%',
                scrub: 1
            },
            opacity: 0,
            y: 40,
            x: -30,
            duration: 1,
            delay: index * 0.08,
            ease: 'power3.out'
        });
    });
    
    // Pricing cards
    const pricingCards = document.querySelectorAll('.pricing-card');
    pricingCards.forEach((card, index) => {
        const delay = index === 1 ? 0 : (index === 0 ? -0.1 : 0.1);
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                end: 'top 25%',
                scrub: 1
            },
            opacity: 0,
            y: 50,
            scale: 0.9,
            duration: 1.1,
            delay,
            ease: 'power2.out'
        });
    });
    
    // Team members
    const teamMembers = document.querySelectorAll('.team-member');
    teamMembers.forEach((member, index) => {
        gsap.from(member, {
            scrollTrigger: {
                trigger: member,
                start: 'top 80%',
                end: 'top 20%',
                scrub: 1
            },
            opacity: 0,
            y: 50,
            scale: 0.85,
            duration: 1,
            delay: index * 0.1,
            ease: 'back.out'
        });
    });
    
    // Facility items
    const facilityItems = document.querySelectorAll('.facility-item');
    facilityItems.forEach((item, index) => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: 'top 85%',
                end: 'top 35%',
                scrub: 1
            },
            opacity: 0,
            x: -40,
            duration: 0.9,
            delay: index * 0.06,
            ease: 'power2.out'
        });
    });
    
    // Value cards
    const valueCards = document.querySelectorAll('.value-card');
    valueCards.forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 80%',
                end: 'top 20%',
                scrub: 1
            },
            opacity: 0,
            y: 35,
            scale: 0.92,
            duration: 1,
            delay: index * 0.1,
            ease: 'power2.out'
        });
    });
    
    // Stats
    const stats = document.querySelectorAll('.stat');
    stats.forEach((stat, index) => {
        gsap.from(stat, {
            scrollTrigger: {
                trigger: stat,
                start: 'top 80%',
                end: 'top 30%',
                scrub: 1
            },
            opacity: 0,
            y: 40,
            scale: 0.8,
            duration: 1,
            delay: index * 0.1,
            ease: 'elastic.out(1, 0.5)'
        });
    });
}

// ===== BUTTON HOVER ANIMATIONS =====
function initButtonAnimations() {
    const buttons = document.querySelectorAll('.cta-button, .plan-button, .btn-secondary, .submit-btn');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            gsap.to(this, {
                duration: 0.3,
                ease: 'power2.out',
                boxShadow: '0 15px 40px rgba(0, 191, 255, 0.5)'
            });
        });
        
        button.addEventListener('mouseleave', function() {
            gsap.to(this, {
                duration: 0.3,
                ease: 'power2.out',
                boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)'
            });
        });
    });
}

// ===== NAVBAR ANIMATIONS =====
function initNavbarAnimations() {
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    navLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            gsap.to(this, {
                duration: 0.3,
                y: -3,
                ease: 'power2.out'
            });
        });
        
        link.addEventListener('mouseleave', function() {
            gsap.to(this, {
                duration: 0.3,
                y: 0,
                ease: 'power2.out'
            });
        });
    });
}

// ===== PAGE HEADER ANIMATIONS =====
function initPageHeaderAnimations() {
    const pageHeader = document.querySelector('.page-header');
    
    if (!pageHeader) return;
    
    const heading = pageHeader.querySelector('h2');
    const paragraph = pageHeader.querySelector('p');
    
    if (heading) {
        gsap.from(heading, {
            scrollTrigger: {
                trigger: pageHeader,
                start: 'top center'
            },
            opacity: 0,
            y: 40,
            filter: 'blur(10px)',
            duration: 1,
            ease: 'power3.out'
        });
    }
    
    if (paragraph) {
        gsap.from(paragraph, {
            scrollTrigger: {
                trigger: pageHeader,
                start: 'top center'
            },
            opacity: 0,
            y: 30,
            filter: 'blur(8px)',
            duration: 0.8,
            delay: 0.2,
            ease: 'power3.out'
        });
    }
}

// ===== SECTION TITLES ANIMATION =====
function initSectionTitles() {
    const titles = document.querySelectorAll('section h2');
    
    titles.forEach((title, index) => {
        gsap.from(title, {
            scrollTrigger: {
                trigger: title,
                start: 'top 80%',
                end: 'top 40%',
                scrub: 1
            },
            opacity: 0,
            y: 30,
            filter: 'blur(5px)',
            duration: 0.8,
            ease: 'power2.out'
        });
    });
}

// ===== MOBILE MENU TOGGLE =====
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }

    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger?.classList.remove('active');
        });
    });
}

// ===== CONTACT FORM HANDLING =====
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm()) {
                const formData = {
                    name: document.getElementById('name').value,
                    email: document.getElementById('email').value,
                    phone: document.getElementById('phone').value,
                    subject: document.getElementById('subject').value,
                    message: document.getElementById('message').value
                };
                
                console.log('Form submitted:', formData);
                showMessage('Thank you for your message! We will get back to you soon.', 'success');
                this.reset();
            }
        });
    }
}

// ===== NEWSLETTER FORM =====
function initNewsletterForm() {
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = this.querySelector('input[type=\"email\"]').value;
            console.log('Newsletter signup:', email);
            
            showMessage('Successfully subscribed to our newsletter!', 'success');
            this.reset();
        });
    }
}

// ===== NOTIFICATION MESSAGES =====
function showMessage(message, type) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `notification ${type}`;
    messageDiv.textContent = message;
    messageDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        background-color: ${type === 'success' ? '#4CAF50' : '#f44336'};
        color: white;
        border-radius: 4px;
        z-index: 9998;
        font-weight: 600;
    `;
    
    document.body.appendChild(messageDiv);
    
    gsap.from(messageDiv, {
        opacity: 0,
        y: -20,
        duration: 0.4,
        ease: 'back.out'
    });
    
    setTimeout(() => {
        gsap.to(messageDiv, {
            opacity: 0,
            y: -20,
            duration: 0.4,
            onComplete: () => messageDiv.remove()
        });
    }, 4000);
}

// ===== FORM VALIDATION =====
function validateForm() {
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');
    
    if (!name?.value.trim()) {
        showMessage('Please enter your name', 'error');
        return false;
    }
    
    if (!email?.value.trim() || !isValidEmail(email.value)) {
        showMessage('Please enter a valid email', 'error');
        return false;
    }
    
    if (!message?.value.trim()) {
        showMessage('Please enter a message', 'error');
        return false;
    }
    
    return true;
}

function isValidEmail(email) {
    const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
    return emailRegex.test(email);
}

// ===== SMOOTH SCROLL FOR ANCHORS =====
function initSmoothScroll() {
    document.querySelectorAll('a[href^=\"#\"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                gsap.to(window, {
                    duration: 0.8,
                    scrollTo: target,
                    ease: 'power2.inOut'
                });
            }
        });
    });
}

// ===== INITIALIZE ALL ANIMATIONS ON PAGE LOAD =====
window.addEventListener('load', () => {
    // Initialize only essential animations to prevent lag
    initHeroEntrance();
    initScrollReveals();
    initButtonAnimations();
    initNavbarAnimations();
    initPageHeaderAnimations();
    initSectionTitles();
    initMobileMenu();
    initContactForm();
    initNewsletterForm();
    initSmoothScroll();
    
    // Fade in page
    gsap.from('body', {
        opacity: 0,
        duration: 0.3
    });
});

// ===== 15 ADVANCED ANIMATIONS =====
function init15AdvancedAnimations() {
    // 1. Morphing Background - Already running via CSS animation
    console.log('✨ 1. Morphing Background Shapes - Active');
    
    // 2. Text Splitting & Character Animation
    initCharacterSplitAnimation();
    
    // 3. Parallax Depth Scrolling
    initParallaxEffect();
    
    // 4. Floating Elements & Gravity
    initFloatingElements();
    
    // 5. Image Distortion on Scroll
    initImageDistortion();
    
    // 6. SVG Path Animation
    initSVGPathAnimation();
    
    // 7. Particle Effects
    initParticleEffects();
    
    // 8. Glassmorphism - Already rendered via CSS
    console.log('✨ 8. Glassmorphism Elements - Active');
    
    // 9. 3D Flip/Tilt Cards
    initTiltCards();
    
    // 10. Reveal Animations on Text
    initRevealTextAnimation();
    
    // 11. Staggered Section Entrance
    initStaggeredSectionEntrance();
    
    // 12. Smooth Color Transitions
    initGradientTransitions();
    
    // 13. Hover Image Zoom + Blur
    initImageHoverEffects();
    
    // 14. Scroll-linked Opacity Masks
    initScrollOpacityMasks();
    
    // 15. SVG Line Animations
    initSVGLineAnimations();
    
    console.log('🎬 All 15 advanced animations initialized!');
}

// ===== 2. CHARACTER SPLIT TEXT ANIMATION =====
function initCharacterSplitAnimation() {
    const headings = document.querySelectorAll('h2, .hero-content h2');
    
    headings.forEach((heading) => {
        if (!heading.classList.contains('char-split-done')) {
            const text = heading.textContent;
            heading.innerHTML = '';
            
            text.split('').forEach((char, index) => {
                const span = document.createElement('span');
                span.classList.add('char');
                span.textContent = char === ' ' ? '\u00A0' : char;
                span.style.animationDelay = `${index * 0.05}s`;
                heading.appendChild(span);
            });
            
            heading.classList.add('char-split-done');
            
            gsap.to(heading.querySelectorAll('.char'), {
                scrollTrigger: {
                    trigger: heading,
                    start: 'top 80%',
                    markers: false
                },
                opacity: 1,
                transform: 'translateY(0) rotateX(0deg)',
                duration: 0.6,
                stagger: 0.03,
                ease: 'back.out'
            });
        }
    });
    
    console.log('✨ 2. Character Split Text Animation - Active');
}

// ===== 3. PARALLAX DEPTH SCROLLING =====
function initParallaxEffect() {
    const parallaxElements = document.querySelectorAll('.feature-card, .class-card, .service-card');
    
    window.addEventListener('scroll', () => {
        parallaxElements.forEach((element, index) => {
            const scrollPosition = window.pageYOffset;
            const elementOffset = element.offsetTop;
            const distance = scrollPosition - elementOffset;
            const parallaxValue = distance * 0.5;
            
            gsap.to(element, {
                y: parallaxValue,
                duration: 0.1,
                overwrite: 'auto'
            });
        });
    });
    
    console.log('✨ 3. Parallax Depth Scrolling - Active');
}

// ===== 4. FLOATING ELEMENTS WITH GRAVITY =====
function initFloatingElements() {
    // Apply to random elements for subtle floating effect
    const elementsToFloat = document.querySelectorAll('.feature-card, .testimonial, .team-member');
    
    elementsToFloat.forEach((element, index) => {
        if (index % 3 === 0) {
            element.classList.add('floating-element');
            gsap.to(element, {
                duration: 4 + index * 0.5,
                y: '+=20',
                yoyo: true,
                repeat: -1,
                ease: 'sine.inOut'
            });
        }
    });
    
    console.log('✨ 4. Floating Elements with Gravity - Active');
}

// ===== 5. IMAGE DISTORTION ON SCROLL =====
function initImageDistortion() {
    const images = document.querySelectorAll('img');
    
    window.addEventListener('scroll', () => {
        images.forEach((img) => {
            const rect = img.getBoundingClientRect();
            const scrollAmount = Math.abs(window.scrollY - img.offsetTop);
            
            if (scrollAmount > 100 && scrollAmount < 500) {
                img.classList.add('distort-image', 'distorted');
                gsap.to(img, {
                    filter: `skewY(${Math.min(5, scrollAmount / 100)}deg)`,
                    duration: 0.1,
                    overwrite: 'auto'
                });
            } else {
                img.classList.remove('distorted');
            }
        });
    });
    
    console.log('✨ 5. Image Distortion on Scroll - Active');
}

// ===== 6. SVG PATH ANIMATION =====
function initSVGPathAnimation() {
    const svgPaths = document.querySelectorAll('svg path');
    
    svgPaths.forEach((path, index) => {
        if (path.getTotalLength) {
            const length = path.getTotalLength();
            
            gsap.fromTo(path,
                {
                    strokeDasharray: length,
                    strokeDashoffset: length,
                    opacity: 0
                },
                {
                    strokeDashoffset: 0,
                    opacity: 1,
                    duration: 2,
                    delay: index * 0.2,
                    ease: 'power2.inOut',
                    scrollTrigger: {
                        trigger: path.closest('svg'),
                        start: 'top 80%'
                    }
                }
            );
        }
    });
    
    console.log('✨ 6. SVG Path Animation - Active');
}

// ===== 7. PARTICLE EFFECTS =====
function initParticleEffects() {
    const particleContainer = document.querySelector('.particle-container');
    
    if (!particleContainer) return;
    
    // Create particles on button hover
    const buttons = document.querySelectorAll('.cta-button, .plan-button, .btn-secondary');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function(e) {
            createParticleBurst(e, particleContainer);
        });
    });
    
    function createParticleBurst(event, container) {
        const rect = event.target.getBoundingClientRect();
        const particleCount = 8;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            
            const size = Math.random() * 8 + 3;
            const vx = (Math.random() - 0.5) * 8;
            const vy = (Math.random() - 0.5) * 8 - 2;
            
            particle.style.cssText = `
                left: ${rect.left + rect.width / 2}px;
                top: ${rect.top + rect.height / 2}px;
                width: ${size}px;
                height: ${size}px;
                background: linear-gradient(135deg, #FF1744, #00BFFF);
                box-shadow: 0 0 10px rgba(255, 23, 68, 0.6);
            `;
            
            container.appendChild(particle);
            
            gsap.to(particle, {
                x: vx * 100,
                y: vy * 100,
                opacity: 0,
                duration: 0.8,
                ease: 'power2.out',
                onComplete: () => particle.remove()
            });
        }
    }
    
    console.log('✨ 7. Particle Effects - Active');
}

// ===== 9. 3D TILT CARDS =====
function initTiltCards() {
    const cards = document.querySelectorAll('.pricing-card, .feature-card, .service-card, .team-member');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * 10;
            const rotateY = ((centerX - x) / centerX) * 10;
            
            gsap.to(this, {
                rotateX: rotateX,
                rotateY: rotateY,
                duration: 0.3,
                ease: 'power2.out',
                transformPerspective: 1000
            });
        });
        
        card.addEventListener('mouseleave', function() {
            gsap.to(this, {
                rotateX: 0,
                rotateY: 0,
                duration: 0.6,
                ease: 'power2.out'
            });
        });
    });
    
    console.log('✨ 9. 3D Tilt Cards - Active');
}

// ===== 10. REVEAL TEXT ANIMATIONS =====
function initRevealTextAnimation() {
    const textElements = document.querySelectorAll('h2, .hero-content p, .mission-content p');
    
    textElements.forEach((element) => {
        gsap.from(element, {
            scrollTrigger: {
                trigger: element,
                start: 'top 80%'
            },
            opacity: 0,
            y: 20,
            filter: 'blur(10px)',
            duration: 1,
            ease: 'power3.out'
        });
    });
    
    console.log('✨ 10. Reveal Text Animations - Active');
}

// ===== 11. STAGGERED SECTION ENTRANCE =====
function initStaggeredSectionEntrance() {
    const sections = document.querySelectorAll('section');
    
    sections.forEach((section, sectionIndex) => {
        const childElements = section.querySelectorAll('> *');
        
        childElements.forEach((child, index) => {
            if (index < 5) { // Limit to first 5 children to avoid too many animations
                gsap.from(child, {
                    scrollTrigger: {
                        trigger: section,
                        start: 'top 80%',
                        markers: false
                    },
                    opacity: 0,
                    y: 30,
                    duration: 0.6,
                    delay: index * 0.1,
                    ease: 'power2.out',
                    stagger: 0.05
                });
            }
        });
    });
    
    console.log('✨ 11. Staggered Section Entrance - Active');
}

// ===== 12. GRADIENT COLOR TRANSITIONS =====
function initGradientTransitions() {
    const heroSection = document.querySelector('.hero');
    
    if (heroSection) {
        gsap.to(heroSection, {
            scrollTrigger: {
                trigger: heroSection,
                start: 'top top',
                end: 'bottom bottom',
                scrub: 1,
                markers: false
            },
            '--accent-color': '#FF1744',
            duration: 2,
            overwrite: 'auto'
        });
    }
    
    // Add gradient transition to CTA sections
    const ctaSections = document.querySelectorAll('.cta-section');
    ctaSections.forEach((section, index) => {
        gsap.to(section, {
            scrollTrigger: {
                trigger: section,
                start: 'top 80%',
                end: 'bottom 20%',
                scrub: 1
            },
            backgroundPosition: '200% 200%',
            duration: 0.5,
            ease: 'none'
        });
    });
    
    console.log('✨ 12. Smooth Color Transitions - Active');
}

// ===== 13. HOVER IMAGE ZOOM + BLUR =====
function initImageHoverEffects() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        const container = document.createElement('div');
        container.classList.add('image-hover-effect');
        img.parentNode.insertBefore(container, img);
        container.appendChild(img);
    });
    
    console.log('✨ 13. Image Hover Zoom + Blur - Active');
}

// ===== 14. SCROLL-LINKED OPACITY MASKS =====
function initScrollOpacityMasks() {
    const fadeElements = document.querySelectorAll('.feature-card, .class-card, .testimonial');
    
    window.addEventListener('scroll', () => {
        fadeElements.forEach((element) => {
            const rect = element.getBoundingClientRect();
            const elementCenter = rect.top + rect.height / 2;
            const viewportCenter = window.innerHeight / 2;
            
            const distance = Math.abs(elementCenter - viewportCenter);
            const maxDistance = window.innerHeight;
            
            if (distance > maxDistance) {
                element.classList.add('fade-on-scroll', 'fade-out');
            } else {
                element.classList.remove('fade-out');
            }
        });
    });
    
    console.log('✨ 14. Scroll-linked Opacity Masks - Active');
}

// ===== 15. SVG LINE ANIMATIONS =====
function initSVGLineAnimations() {
    // Create animated divider lines
    const sections = document.querySelectorAll('section');
    
    sections.forEach((section, index) => {
        if (index > 0 && index % 3 === 0) {
            const divider = document.createElement('svg');
            divider.setAttribute('class', 'animated-line');
            divider.setAttribute('viewBox', '0 0 1200 2');
            divider.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
            divider.innerHTML = '<line x1="0" y1="1" x2="1200" y2="1" stroke="url(#lineGradient)" stroke-width="2"/>';
            divider.style.cssText = `
                width: 100%;
                height: 20px;
                margin: 40px 0;
                opacity: 0.3;
            `;
            
            section.insertBefore(divider, section.firstChild);
        }
    });
    
    // Animate all SVG lines
    const svgLines = document.querySelectorAll('svg.animated-line path, svg.morphing-background path');
    svgLines.forEach((line, index) => {
        if (line.getTotalLength) {
            const length = line.getTotalLength();
            gsap.set(line, {
                strokeDasharray: length,
                strokeDashoffset: length
            });
            
            gsap.to(line, {
                scrollTrigger: {
                    trigger: line.closest('svg'),
                    start: 'top 80%'
                },
                strokeDashoffset: 0,
                duration: 2,
                ease: 'power2.inOut'
            });
        }
    });
    
    console.log('✨ 15. SVG Line Animations - Active');
}

// Refresh ScrollTrigger on window resize
window.addEventListener('resize', () => {
    ScrollTrigger.getAll().forEach(trigger => trigger.refresh());
});
