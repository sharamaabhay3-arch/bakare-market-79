document.addEventListener('DOMContentLoaded', () => {

    /* --- CURSOR ANIMATION --- */
    const cursorDot = document.getElementById('cursor-dot');
    const cursorOutline = document.getElementById('cursor-outline');
    
    // Update cursor position
    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;
        
        // Dot follows instantly
        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;
        
        // Outline follows with slight delay
        cursorOutline.style.left = `${posX}px`;
        cursorOutline.style.top = `${posY}px`;
    });
    
    // Interactive hover effects
    const interactables = document.querySelectorAll('a, button, .product-card');
    
    interactables.forEach(el => {
        el.addEventListener('mouseenter', () => {
            document.body.classList.add('hovering');
        });
        
        el.addEventListener('mouseleave', () => {
            document.body.classList.remove('hovering');
        });
    });

    /* --- NAVBAR SCROLL EFFECT --- */
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    /* --- MOBILE MENU TOGGLE --- */
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });
    
    // Close menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    /* --- SCROLL REVEAL ANIMATIONS --- */
    const createObserver = (selector, activeClass, threshold = 0.1) => {
        const elements = document.querySelectorAll(selector);
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add(activeClass);
                    // Optional: stop observing once revealed
                    // observer.unobserve(entry.target); 
                }
            });
        }, {
            threshold: threshold,
            rootMargin: '0px 0px -50px 0px'
        });
        
        elements.forEach(el => {
            observer.observe(el);
        });
    };
    
    // Initialize reveal observers
    setTimeout(() => {
        createObserver('.reveal-fade-up', 'active');
        createObserver('.reveal-text', 'active', 0.2);
    }, 100);

    /* --- DYNAMIC PARALLAX ON HERO SHAPES --- */
    const heroSection = document.querySelector('.hero');
    const shapes = document.querySelectorAll('.shape');
    
    heroSection.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        
        shapes.forEach((shape, index) => {
            const speed = (index + 1) * 20;
            const moveX = (x * speed) - (speed/2);
            const moveY = (y * speed) - (speed/2);
            
            shape.style.transform = `translate(${moveX}px, ${moveY}px)`;
        });
    });
});
