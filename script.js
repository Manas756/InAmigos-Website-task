document.addEventListener('DOMContentLoaded', () => {

    // 1. Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Mobile Menu Toggle
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    const links = document.querySelectorAll('.nav-links li a');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close mobile menu when a link is clicked
    links.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // 3. Hero Text Cycling
    const cyclingTextElement = document.getElementById('cycling-text');
    const words = ["BachpanSala", "Udaan", "Jeev", "Sewa", "Prakriti"];
    let wordIndex = 0;

    setInterval(() => {
        // Fade out and translate down
        cyclingTextElement.style.opacity = '0';
        cyclingTextElement.style.transform = 'translateY(10px)';
        
        setTimeout(() => {
            // Change word
            wordIndex = (wordIndex + 1) % words.length;
            cyclingTextElement.textContent = words[wordIndex];
            
            // Set translate up
            cyclingTextElement.style.transform = 'translateY(-10px)';
            
            // Allow browser to register transform before fading in
            setTimeout(() => {
                cyclingTextElement.style.opacity = '1';
                cyclingTextElement.style.transform = 'translateY(0)';
            }, 50);
        }, 500); // Wait for fade out to complete
    }, 3000); // Change word every 3 seconds

    // 4. Scroll Reveal Animations (Intersection Observer)
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // 5. Impact Stats Counter Animation
    const counters = document.querySelectorAll('.counter');
    const statsContainer = document.getElementById('stats-container');
    let hasCounted = false;

    const counterOptions = {
        threshold: 0.5
    };

    const counterObserver = new IntersectionObserver(function(entries) {
        if (entries[0].isIntersecting && !hasCounted) {
            hasCounted = true;
            startCounters();
        }
    }, counterOptions);

    if (statsContainer) {
        counterObserver.observe(statsContainer);
    }

    function startCounters() {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const duration = 2000; // 2 seconds
            const increment = target / (duration / 16); // 60fps
            
            let current = 0;
            
            const updateCounter = () => {
                current += increment;
                
                if (current < target) {
                    counter.innerText = Math.ceil(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.innerText = target;
                }
            };
            
            updateCounter();
        });
    }

});
