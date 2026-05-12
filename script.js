// Smooth scrolling for horizontal scroll on desktop
document.addEventListener('DOMContentLoaded', function() {
    const scrollContainer = document.querySelector('.scroll-container');
    const sections = document.querySelectorAll('.section');
    let currentSection = 0;
    
    // Check if we're on desktop (horizontal scroll)
    function isDesktop() {
        return window.innerWidth >= 1024;
    }
    
    // Vertical scroll navigation with keyboard and scroll snap
    if (isDesktop()) {
        let isScrolling = false;
        
        function scrollToSection(index) {
            if (index >= 0 && index < sections.length && !isScrolling) {
                isScrolling = true;
                
                sections[index].scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                currentSection = index;
                
                // Reset scroll flag after animation (80% slower than current)
                setTimeout(() => {
                    isScrolling = false;
                }, 4800);
            }
        }
        
        // Keyboard navigation
        document.addEventListener('keydown', function(e) {
            if (e.key === 'ArrowDown' && currentSection < sections.length - 1) {
                e.preventDefault();
                scrollToSection(currentSection + 1);
            } else if (e.key === 'ArrowUp' && currentSection > 0) {
                e.preventDefault();
                scrollToSection(currentSection - 1);
            }
        });
    }
    
    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll('.timeline-item, .project-card, .activity-item');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Skill tags animation on hover
    const skillTags = document.querySelectorAll('.skill-tag');
    skillTags.forEach(tag => {
        tag.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.05)';
        });
        
        tag.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Project cards interactive effects
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) rotateX(5deg)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) rotateX(0)';
        });
    });
    
    // Activity items interactive effects
    const activityItems = document.querySelectorAll('.activity-item');
    activityItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.activity-icon');
            if (icon) {
                icon.style.transform = 'scale(1.1) rotate(5deg)';
            }
        });
        
        item.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.activity-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0)';
            }
        });
    });
    
    // Add smooth transitions to activity icons
    const activityIcons = document.querySelectorAll('.activity-icon');
    activityIcons.forEach(icon => {
        icon.style.transition = 'transform 0.3s ease';
    });
    
    // Parallax effect for hero section
    function updateParallax() {
        const hero = document.querySelector('.hero');
        if (hero) {
            const scrolled = window.pageYOffset;
            const parallax = hero.querySelector('.hero-content');
            if (parallax && !isDesktop()) {
                parallax.style.transform = `translateY(${scrolled * 0.3}px)`;
            }
        }
    }
    
    window.addEventListener('scroll', updateParallax);
    
    // Mobile touch gestures for horizontal scrolling
    let touchStartX = 0;
    let touchEndX = 0;
    
    scrollContainer.addEventListener('touchstart', function(e) {
        touchStartX = e.changedTouches[0].screenX;
    });
    
    scrollContainer.addEventListener('touchend', function(e) {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });
    
    function handleSwipe() {
        if (isDesktop()) {
            const swipeThreshold = 50;
            const diff = touchStartX - touchEndX;
            
            if (Math.abs(diff) > swipeThreshold) {
                if (diff > 0 && currentSection < sections.length - 1) {
                    // Swipe left - next section
                    scrollToSection(currentSection + 1);
                } else if (diff < 0 && currentSection > 0) {
                    // Swipe right - previous section
                    scrollToSection(currentSection - 1);
                }
            }
        }
    }
    
    // Window resize handler
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            // Reset scroll position on mobile when switching from desktop
            if (!isDesktop()) {
                window.scrollTo(0, 0);
            }
        }, 250);
    });
    
    // Add loading animation
    window.addEventListener('load', function() {
        document.body.style.opacity = '0';
        setTimeout(() => {
            document.body.style.transition = 'opacity 0.5s ease';
            document.body.style.opacity = '1';
        }, 100);
    });
    
    // Contact items hover effect
    const contactItems = document.querySelectorAll('.contact-item');
    contactItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            const icon = this.querySelector('i');
            if (icon) {
                icon.style.transform = 'scale(1.2) rotate(10deg)';
            }
        });
        
        item.addEventListener('mouseleave', function() {
            const icon = this.querySelector('i');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0)';
            }
        });
    });
    
    // Add transitions to contact icons
    const contactIcons = document.querySelectorAll('.contact-item i');
    contactIcons.forEach(icon => {
        icon.style.transition = 'transform 0.3s ease';
    });
    
    // Timeline items staggered animation
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
    });
    
    // Progress indicator for all screen sizes
    function createProgressIndicator() {
        const progressContainer = document.createElement('div');
        progressContainer.className = 'progress-indicator';
        progressContainer.style.cssText = `
            position: fixed;
            top: 50%;
            right: 20px;
            transform: translateY(-50%);
            z-index: 1000;
            display: flex;
            flex-direction: column;
            gap: 16px;
        `;
        
        sections.forEach((section, index) => {
            const dot = document.createElement('div');
            dot.className = 'progress-dot';
            dot.style.cssText = `
                width: 8px;
                height: 8px;
                background: rgba(0, 0, 0, 0.3);
                cursor: pointer;
                transition: all 0.3s ease;
                transform: rotate(45deg);
                border: 1px solid rgba(255, 255, 255, 0.5);
            `;
            
            dot.addEventListener('click', () => {
                if (isDesktop()) {
                    scrollToSection(index);
                } else {
                    section.scrollIntoView({ behavior: 'smooth' });
                }
            });
            progressContainer.appendChild(dot);
        });
        
        document.body.appendChild(progressContainer);
        
        // Update active dot
        function updateProgressDots() {
            const dots = document.querySelectorAll('.progress-dot');
            dots.forEach((dot, index) => {
                if (index === currentSection) {
                    dot.style.background = '#000000';
                    dot.style.transform = 'rotate(45deg) scale(1.3)';
                    dot.style.border = '1px solid #ffffff';
                } else {
                    dot.style.background = 'rgba(0, 0, 0, 0.3)';
                    dot.style.transform = 'rotate(45deg) scale(1)';
                    dot.style.border = '1px solid rgba(255, 255, 255, 0.5)';
                }
            });
        }
    
    // Intersection Observer for current section detection
    const sectionObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionIndex = Array.from(sections).indexOf(entry.target);
                if (sectionIndex !== -1) {
                    currentSection = sectionIndex;
                    updateProgressDots();
                }
            }
        });
    }, {
        threshold: 0.5,
        root: scrollContainer
    });
    
    // Observe all sections
    sections.forEach(section => {
        sectionObserver.observe(section);
    });
    
    // Update dots on scroll as backup
    scrollContainer.addEventListener('scroll', updateProgressDots);
    updateProgressDots();
    }
    
    createProgressIndicator();
});
