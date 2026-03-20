/* ============================================
   AI-Assisted Waste Management in Smart Cities
   Interactive JavaScript Functionality
   ============================================ */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {

    // ========================================
    // Mobile Navigation Toggle
    // ========================================
    
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animate hamburger icon
            const spans = navToggle.querySelectorAll('span');
            spans.forEach((span, index) => {
                if (navMenu.classList.contains('active')) {
                    if (index === 0) span.style.transform = 'rotate(45deg) translate(5px, 5px)';
                    if (index === 1) span.style.opacity = '0';
                    if (index === 2) span.style.transform = 'rotate(-45deg) translate(7px, -6px)';
                } else {
                    span.style.transform = 'none';
                    span.style.opacity = '1';
                }
            });
        });
    }

    // ========================================
    // Smooth Scrolling for Navigation Links
    // ========================================
    
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetSection.offsetTop - navbarHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (navMenu) {
                    navMenu.classList.remove('active');
                }
            }
        });
    });

    // ========================================
    // Active Navigation Link Highlighting
    // ========================================
    
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const navbarHeight = document.querySelector('.navbar')?.offsetHeight || 100;
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - navbarHeight - 50;
            const sectionBottom = sectionTop + section.offsetHeight;
            
            if (window.scrollY >= sectionTop && window.scrollY < sectionBottom) {
                current = section.getAttribute('id');
            }
        });
        
        // Update active class on navigation links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    // ========================================
    // Scroll Reveal Animation
    // ========================================
    
    function revealOnScroll() {
        const reveals = document.querySelectorAll('.reveal');
        
        reveals.forEach(element => {
            const windowHeight = window.innerHeight;
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < windowHeight - elementVisible) {
                element.classList.add('active');
            }
        });
    }

    // ========================================
    // Animated Statistics Counter
    // ========================================
    
    function animateStats() {
        const statsNumbers = document.querySelectorAll('.stats-number');
        
        statsNumbers.forEach(stat => {
            if (!stat.classList.contains('counted')) {
                const target = parseInt(stat.textContent.replace(/[^\d]/g, ''));
                const suffix = stat.textContent.replace(/[\d]/g, '');
                let current = 0;
                const increment = target / 50;
                
                const counter = setInterval(() => {
                    current += increment;
                    
                    if (current >= target) {
                        current = target;
                        clearInterval(counter);
                        stat.classList.add('counted');
                    }
                    
                    // Format number with appropriate suffix
                    if (suffix.includes('%')) {
                        stat.textContent = Math.floor(current) + '%';
                    } else if (suffix.includes('K')) {
                        stat.textContent = Math.floor(current) + 'K+';
                    } else {
                        stat.textContent = Math.floor(current) + suffix;
                    }
                }, 50);
            }
        });
    }

    // ========================================
    // Progress Bar Animation
    // ========================================
    
    function animateProgressBars() {
        const progressBars = document.querySelectorAll('.progress-fill');
        
        progressBars.forEach(bar => {
            if (!bar.classList.contains('animated')) {
                const targetWidth = bar.dataset.width || bar.style.getPropertyValue('--width');
                
                if (targetWidth) {
                    bar.style.width = '0%';
                    setTimeout(() => {
                        bar.style.width = targetWidth;
                        bar.classList.add('animated');
                    }, 200);
                }
            }
        });
    }

    // ========================================
    // Intersection Observer for Animations
    // ========================================
    
    function createIntersectionObserver() {
        const options = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const element = entry.target;
                    
                    // Animate statistics
                    if (element.classList.contains('stats-section')) {
                        animateStats();
                    }
                    
                    // Animate progress bars
                    if (element.classList.contains('results-section')) {
                        animateProgressBars();
                    }
                    
                    // Add reveal animation
                    if (element.classList.contains('reveal')) {
                        element.classList.add('active');
                    }
                }
            });
        }, options);
        
        // Observe elements
        document.querySelectorAll('.reveal, .stats-section, .results-section').forEach(el => {
            observer.observe(el);
        });
    }

    // ========================================
    // Navbar Background on Scroll
    // ========================================
    
    function handleNavbarScroll() {
        const navbar = document.querySelector('.navbar');
        
        if (navbar) {
            if (window.scrollY > 100) {
                navbar.style.background = 'rgba(235, 244, 246, 0.95)';
                navbar.style.boxShadow = '0 8px 40px rgba(8, 131, 149, 0.2)';
            } else {
                navbar.style.background = 'rgba(255, 255, 255, 0.1)';
                navbar.style.boxShadow = '0 8px 40px rgba(8, 131, 149, 0.1)';
            }
        }
    }

    // ========================================
    // Parallax Effect for Hero Section
    // ========================================
    
    function handleParallax() {
        const hero = document.querySelector('.hero');
        if (hero) {
            const scrolled = window.scrollY;
            const rate = scrolled * -0.5;
            
            hero.style.transform = `translateY(${rate}px)`;
        }
    }

    // ========================================
    // Button Click Effects
    // ========================================
    
    function addButtonEffects() {
        const buttons = document.querySelectorAll('.btn');
        
        buttons.forEach(button => {
            button.addEventListener('click', function(e) {
                // Create ripple effect
                const ripple = document.createElement('div');
                ripple.classList.add('ripple');
                
                const rect = button.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                ripple.style.left = x + 'px';
                ripple.style.top = y + 'px';
                ripple.style.position = 'absolute';
                ripple.style.width = '20px';
                ripple.style.height = '20px';
                ripple.style.borderRadius = '50%';
                ripple.style.background = 'rgba(255, 255, 255, 0.3)';
                ripple.style.transform = 'scale(0)';
                ripple.style.animation = 'ripple 0.6s ease-out';
                
                button.appendChild(ripple);
                
                setTimeout(() => {
                    ripple.remove();
                }, 600);
            });
        });
        
        // Add CSS for ripple animation
        if (!document.querySelector('#ripple-styles')) {
            const style = document.createElement('style');
            style.id = 'ripple-styles';
            style.textContent = `
                @keyframes ripple {
                    to {
                        transform: scale(4);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }

    // ========================================
    // Card Tilt Effect
    // ========================================
    
    function addCardTiltEffect() {
        const cards = document.querySelectorAll('.card, .research-card, .stats-card');
        
        cards.forEach(card => {
            card.addEventListener('mousemove', function(e) {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 10;
                const rotateY = (centerX - x) / 10;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
            });
            
            card.addEventListener('mouseleave', function() {
                card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
            });
        });
    }

    // ========================================
    // Floating Elements Animation
    // ========================================
    
    function addFloatingAnimation() {
        const floatingElements = document.querySelectorAll('.card-icon, .hero-content h1');
        
        floatingElements.forEach((element, index) => {
            element.style.animation = `float ${4 + index * 0.5}s ease-in-out infinite`;
            element.style.animationDelay = `${index * 0.2}s`;
        });
    }

    // ========================================
    // Research Links Handler
    // ========================================
    
    function handleResearchLinks() {
        const researchButtons = document.querySelectorAll('.btn[href^="http"]');
        
        researchButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Add loading state
                const originalText = button.textContent;
                button.textContent = 'Opening Research...';
                button.style.opacity = '0.7';
                
                setTimeout(() => {
                    window.open(button.href, '_blank');
                    button.textContent = originalText;
                    button.style.opacity = '1';
                }, 500);
            });
        });
    }

    // ========================================
    // Page Transition Effect
    // ========================================
    
    function addPageTransitions() {
        // Add fade-in effect on page load
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.5s ease-in-out';
        
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
        
        // Handle internal page navigation
        const internalLinks = document.querySelectorAll('a[href$=".html"]');
        
        internalLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                if (link.hostname === window.location.hostname) {
                    e.preventDefault();
                    
                    document.body.style.opacity = '0';
                    
                    setTimeout(() => {
                        window.location.href = link.href;
                    }, 300);
                }
            });
        });
    }

    // ========================================
    // Event Listeners
    // ========================================
    
    window.addEventListener('scroll', () => {
        updateActiveNavLink();
        revealOnScroll();
        handleNavbarScroll();
        handleParallax();
    });

    window.addEventListener('resize', () => {
        // Recalculate animations on resize
        revealOnScroll();
    });

    // ========================================
    // Initialize All Functions
    // ========================================
    
    function initialize() {
        createIntersectionObserver();
        addButtonEffects();
        addCardTiltEffect();
        addFloatingAnimation();
        handleResearchLinks();
        addPageTransitions();
        
        // Initial calls
        updateActiveNavLink();
        revealOnScroll();
        handleNavbarScroll();
        
        console.log('AI Waste Management Website - Interactive features loaded successfully!');
    }
    
    // Start initialization
    initialize();
});

// ========================================
// Additional Utility Functions
// ========================================

// Smooth scroll to top function
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Format numbers for statistics
function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    } else {
        return num.toString();
    }
}

// Check if element is in viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// Throttle function for scroll events
function throttle(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}