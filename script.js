// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    // Get all navigation links
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70; // Account for fixed nav
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                
                // Animate child elements with stagger effect
                const childElements = entry.target.querySelectorAll('.feature-card, .review-card, .pricing-card');
                childElements.forEach((child, index) => {
                    setTimeout(() => {
                        child.classList.add('animate');
                    }, index * 150); // 150ms delay between each element
                });
            }
        });
    }, observerOptions);

    // Observe all sections with animation class
    const animatedSections = document.querySelectorAll('.animate-on-scroll');
    animatedSections.forEach(section => {
        observer.observe(section);
    });

    // Add scroll effect to navigation
    let lastScrollTop = 0;
    const nav = document.querySelector('.nav');

    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Add background opacity based on scroll
        if (scrollTop > 50) {
            nav.style.background = 'rgba(255, 255, 255, 0.95)';
            nav.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            nav.style.background = 'rgba(255, 255, 255, 0.8)';
            nav.style.boxShadow = 'none';
        }

        lastScrollTop = scrollTop;
    });

    // Add floating animation to hero app mockup
    const appMockup = document.querySelector('.app-mockup');
    if (appMockup) {
        setInterval(() => {
            appMockup.style.transform = appMockup.style.transform === 'rotate(5deg) translateY(-10px)' 
                ? 'rotate(5deg) translateY(0px)' 
                : 'rotate(5deg) translateY(-10px)';
        }, 3000);
    }

    // Add click animations to buttons
    const buttons = document.querySelectorAll('.cta-button, .pricing-button');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Create ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Parallax effect for hero section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        const heroContent = document.querySelector('.hero-content');
        const heroVisual = document.querySelector('.hero-visual');
        
        if (hero && scrolled < hero.offsetHeight) {
            heroContent.style.transform = `translateY(${scrolled * 0.2}px)`;
            heroVisual.style.transform = `translateY(${scrolled * 0.1}px)`;
        }
    });

    // Add typing effect to hero title
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        // Extract just the text content for typing animation
        const plainText = 'Organize Your Tasks with TaskFlow';
        const highlightWord = 'TaskFlow';
        heroTitle.innerHTML = '';
        
        let i = 0;
        const typeWriter = () => {
            if (i < plainText.length) {
                const currentText = plainText.substring(0, i + 1);
                
                // Check if we've reached the highlight word
                if (currentText.includes(highlightWord)) {
                    const beforeHighlight = currentText.substring(0, currentText.indexOf(highlightWord));
                    const highlightPart = currentText.substring(currentText.indexOf(highlightWord));
                    heroTitle.innerHTML = beforeHighlight + '<span class="highlight">' + highlightPart + '</span>';
                } else {
                    heroTitle.innerHTML = currentText;
                }
                
                i++;
                setTimeout(typeWriter, 80);
            }
        };
        
        setTimeout(typeWriter, 500); // Start after 500ms delay
    }

    // Add hover effects to feature cards
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-12px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(-8px) scale(1)';
        });
    });

    // Add pulse animation to CTA button
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        setInterval(() => {
            ctaButton.style.animation = 'pulse 1s ease-in-out';
            setTimeout(() => {
                ctaButton.style.animation = '';
            }, 1000);
        }, 5000); // Pulse every 5 seconds
    }

    // Add scroll progress indicator
    const createScrollProgress = () => {
        const progressBar = document.createElement('div');
        progressBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 0%;
            height: 3px;
            background: linear-gradient(90deg, #4f46e5, #7c3aed);
            z-index: 9999;
            transition: width 0.3s ease;
        `;
        document.body.appendChild(progressBar);

        window.addEventListener('scroll', () => {
            const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrolled = (window.pageYOffset / windowHeight) * 100;
            progressBar.style.width = scrolled + '%';
        });
    };

    createScrollProgress();

    // Add smooth reveal animation for reviews
    const reviewCards = document.querySelectorAll('.review-card');
    const reviewObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0) scale(1)';
                }, index * 200);
            }
        });
    }, { threshold: 0.3 });

    reviewCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateX(-50px) scale(0.9)';
        card.style.transition = 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
        reviewObserver.observe(card);
    });

    // Add pricing card hover enhancements
    const pricingCards = document.querySelectorAll('.pricing-card');
    pricingCards.forEach((card, index) => {
        card.addEventListener('mouseenter', function() {
            // Slightly dim other cards
            pricingCards.forEach((otherCard, otherIndex) => {
                if (otherIndex !== index) {
                    otherCard.style.opacity = '0.7';
                    otherCard.style.transform = 'scale(0.95)';
                }
            });
        });

        card.addEventListener('mouseleave', function() {
            // Restore all cards
            pricingCards.forEach(otherCard => {
                otherCard.style.opacity = '1';
                otherCard.style.transform = card.classList.contains('featured') ? 'scale(1.05)' : 'scale(1)';
            });
        });
    });

    // Add mobile menu toggle (if needed for smaller screens)
    const createMobileMenu = () => {
        const nav = document.querySelector('.nav-container');
        const menuToggle = document.createElement('button');
        menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        menuToggle.style.cssText = `
            display: none;
            background: none;
            border: none;
            color: #4f46e5;
            font-size: 1.5rem;
            cursor: pointer;
        `;
        
        const navMenu = document.querySelector('.nav-menu');
        
        // Show mobile menu button on small screens
        const mediaQuery = window.matchMedia('(max-width: 768px)');
        const handleMediaQuery = (e) => {
            if (e.matches) {
                menuToggle.style.display = 'block';
                nav.appendChild(menuToggle);
            } else {
                menuToggle.style.display = 'none';
                navMenu.style.display = 'flex';
            }
        };
        
        handleMediaQuery(mediaQuery);
        mediaQuery.addListener(handleMediaQuery);
        
        menuToggle.addEventListener('click', () => {
            const isVisible = navMenu.style.display === 'block';
            navMenu.style.display = isVisible ? 'none' : 'block';
            if (!isVisible) {
                navMenu.style.cssText += `
                    position: absolute;
                    top: 100%;
                    left: 0;
                    right: 0;
                    background: white;
                    flex-direction: column;
                    padding: 1rem;
                    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
                `;
            }
        });
    };

    createMobileMenu();
});

// Add CSS for ripple effect
const style = document.createElement('style');
style.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }

    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }

    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }

    .hero-content {
        transition: transform 0.1s ease-out;
    }

    .hero-visual {
        transition: transform 0.1s ease-out;
    }
`;
document.head.appendChild(style);
