// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initMobileNavigation();
    initSmoothScrolling();
    initScrollAnimations();
    initSkillBars();
    initNavbarScroll();
    initTypingEffect();
    initResumeModal();
    initCertificateModal();
    initAICertificateModal();
    initPythonCertificateModal();
    initBlockchainCertificateModal();
    initCloudCertificateModal();
    initGenerativeAICertificateModal();
});

// Mobile Navigation Toggle
function initMobileNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Animate hamburger bars
        const bars = hamburger.querySelectorAll('.bar');
        if (hamburger.classList.contains('active')) {
            bars[0].style.transform = 'rotate(-45deg) translate(-5px, 6px)';
            bars[1].style.opacity = '0';
            bars[2].style.transform = 'rotate(45deg) translate(-5px, -6px)';
        } else {
            bars[0].style.transform = 'none';
            bars[1].style.opacity = '1';
            bars[2].style.transform = 'none';
        }
    });

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            
            // Reset hamburger bars
            const bars = hamburger.querySelectorAll('.bar');
            bars[0].style.transform = 'none';
            bars[1].style.opacity = '1';
            bars[2].style.transform = 'none';
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            
            const bars = hamburger.querySelectorAll('.bar');
            bars[0].style.transform = 'none';
            bars[1].style.opacity = '1';
            bars[2].style.transform = 'none';
        }
    });
}

// Smooth Scrolling for Navigation Links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70; // Account for fixed navbar
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe all sections for fade-in animation
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.classList.add('fade-in');
        observer.observe(section);
    });

    // Observe skill items for individual animation
    const skillItems = document.querySelectorAll('.skill-item');
    skillItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
        observer.observe(item);
    });

    // Observe project cards for staggered animation
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.2}s`;
        observer.observe(card);
    });

    // Observe certification cards
    const certCards = document.querySelectorAll('.certification-card');
    certCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.15}s`;
        observer.observe(card);
    });

    // Observe platform cards
    const platformCards = document.querySelectorAll('.platform-card');
    platformCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        observer.observe(card);
    });


}

// Animate Skill Bars on Scroll
function initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    const skillObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                const width = progressBar.style.width;
                
                // Reset width to 0 and animate to target width
                progressBar.style.width = '0%';
                
                setTimeout(() => {
                    progressBar.style.width = width;
                }, 100);
                
                skillObserver.unobserve(progressBar);
            }
        });
    }, { threshold: 0.5 });

    skillBars.forEach(bar => {
        skillObserver.observe(bar);
    });
}

// Navbar Background on Scroll
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(0, 0, 0, 0.85)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.6)';
        } else {
            navbar.style.background = 'rgba(0, 0, 0, 0.7)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.5)';
        }
    });
}

// Typing Effect for Hero Title
function initTypingEffect() {
    const heroTitle = document.querySelector('.hero-title');
    if (!heroTitle) return;

    const text = heroTitle.textContent;
    heroTitle.textContent = '';
    
    let i = 0;
    const typeWriter = () => {
        if (i < text.length) {
            heroTitle.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    };
    
    // Start typing effect after a short delay
    setTimeout(typeWriter, 500);
}

// Parallax Effect for Hero Section
function initParallaxEffect() {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        if (hero.offsetTop - window.innerHeight < scrolled && 
            hero.offsetTop + hero.offsetHeight > scrolled) {
            hero.style.transform = `translateY(${rate}px)`;
        }
    });
}

// Initialize parallax effect
initParallaxEffect();

// Add loading animation for images
function initImageLoading() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        const reveal = function() {
            this.style.opacity = '1';
            this.style.transform = 'scale(1)';
            this.style.display = 'block';
            const container = this.closest('.hero-image');
            if (container) {
                const placeholder = container.querySelector('.profile-placeholder');
                if (placeholder) placeholder.style.display = 'none';
            }
        };

        if (img.complete && img.naturalWidth > 0) {
            reveal.call(img);
        } else {
            img.addEventListener('load', reveal);
        }
        
        img.addEventListener('error', function() {
            this.style.display = 'none';
        });
    });
}

// Initialize image loading
initImageLoading();

// Add hover effects for interactive elements
function initHoverEffects() {
    // Add ripple effect to buttons
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            this.style.setProperty('--x', x + 'px');
            this.style.setProperty('--y', y + 'px');
        });
    });
}

// Initialize hover effects
initHoverEffects();

// Add scroll progress indicator
function initScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        z-index: 1001;
        transition: width 0.1s ease;
    `;
    
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', function() {
        const scrolled = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

// Initialize scroll progress
initScrollProgress();

// Add keyboard navigation support
function initKeyboardNavigation() {
    document.addEventListener('keydown', function(e) {
        // Escape key to close mobile menu
        if (e.key === 'Escape') {
            const hamburger = document.querySelector('.hamburger');
            const navMenu = document.querySelector('.nav-menu');
            
            if (navMenu.classList.contains('active')) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                
                const bars = hamburger.querySelectorAll('.bar');
                bars[0].style.transform = 'none';
                bars[1].style.opacity = '1';
                bars[2].style.transform = 'none';
            }
        }
        
        // Arrow keys for navigation
        if (e.key === 'ArrowDown' && e.ctrlKey) {
            e.preventDefault();
            const currentSection = getCurrentSection();
            const nextSection = currentSection.nextElementSibling;
            
            if (nextSection && nextSection.tagName === 'SECTION') {
                const offsetTop = nextSection.offsetTop - 70;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
        
        if (e.key === 'ArrowUp' && e.ctrlKey) {
            e.preventDefault();
            const currentSection = getCurrentSection();
            const prevSection = currentSection.previousElementSibling;
            
            if (prevSection && prevSection.tagName === 'SECTION') {
                const offsetTop = prevSection.offsetTop - 70;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
    });
}

// Helper function to get current section
function getCurrentSection() {
    const sections = document.querySelectorAll('section');
    const scrollPosition = window.scrollY + 100;
    
    for (let i = sections.length - 1; i >= 0; i--) {
        if (sections[i].offsetTop <= scrollPosition) {
            return sections[i];
        }
    }
    
    return sections[0];
}

// Initialize keyboard navigation
initKeyboardNavigation();

// Add performance optimization
function initPerformanceOptimization() {
    // Lazy load images if they exist
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
}

// Initialize performance optimization
initPerformanceOptimization();

// Add theme toggle functionality (optional)
function initThemeToggle() {
    const themeToggle = document.createElement('button');
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    themeToggle.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: #667eea;
        color: white;
        border: none;
        cursor: pointer;
        z-index: 1000;
        transition: all 0.3s ease;
        box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
    `;
    
    document.body.appendChild(themeToggle);
    
    let isDark = false;
    
    themeToggle.addEventListener('click', function() {
        isDark = !isDark;
        
        if (isDark) {
            document.body.classList.add('dark-theme');
            this.innerHTML = '<i class="fas fa-sun"></i>';
            this.style.background = '#fbbf24';
        } else {
            document.body.classList.remove('dark-theme');
            this.innerHTML = '<i class="fas fa-moon"></i>';
            this.style.background = '#667eea';
        }
    });
    
    // Add hover effect
    themeToggle.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1)';
    });
    
    themeToggle.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
}

// Initialize theme toggle
initThemeToggle();

// Add scroll to top button
function initScrollToTop() {
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollToTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: #667eea;
        color: white;
        border: none;
        cursor: pointer;
        z-index: 1000;
        transition: all 0.3s ease;
        opacity: 0;
        visibility: hidden;
        box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
    `;
    
    document.body.appendChild(scrollToTopBtn);
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            scrollToTopBtn.style.opacity = '1';
            scrollToTopBtn.style.visibility = 'visible';
        } else {
            scrollToTopBtn.style.opacity = '0';
            scrollToTopBtn.style.visibility = 'hidden';
        }
    });
    
    // Scroll to top functionality
    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Add hover effect
    scrollToTopBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1)';
        this.style.background = '#764ba2';
    });
    
    scrollToTopBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
        this.style.background = '#667eea';
    });
}

// Initialize scroll to top button
initScrollToTop();

// Resume Modal Functionality
function initResumeModal() {
    const resumeBtn = document.getElementById('resume-btn');
    const modal = document.getElementById('resume-modal');
    const closeBtn = modal ? modal.querySelector('.modal-close') : null;
    const resumeImage = document.getElementById('resume-image');

    if (!resumeBtn || !modal || !closeBtn || !resumeImage) return;

    // Open modal for image URLs (png/jpg/etc). Otherwise, open the link normally in a new tab
    resumeBtn.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        const isImage = /\.(png|jpe?g|gif|webp|bmp|svg)$/i.test(href || '');
        if (isImage) {
            e.preventDefault();
            if (href) {
                resumeImage.src = href;
                resumeImage.alt = 'Resume';
            }
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        } else {
            // non-image (e.g., PDF) -> open in new tab
            this.setAttribute('target', '_blank');
            this.setAttribute('rel', 'noopener');
        }
    });

    // Close modal when clicking the X button
    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });

    // Close modal when clicking outside the image
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
}

// Certificate Modal Functionality
function initCertificateModal() {
    const certBtn = document.getElementById('data-science-cert-btn');
    const modal = document.getElementById('certificate-modal');
    const closeBtns = document.querySelectorAll('.modal-close');
    
    if (!certBtn || !modal) return;
    
    certBtn.addEventListener('click', function(e) {
        e.preventDefault();
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    });
    
    // Close modal when clicking the X button
    closeBtns.forEach(closeBtn => {
        closeBtn.addEventListener('click', function() {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto'; // Restore scrolling
        });
    });
    
    // Close modal when clicking outside the image
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto'; // Restore scrolling
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto'; // Restore scrolling
        }
    });
}

// AI Certificate Modal Functionality
function initAICertificateModal() {
    const aiCertBtn = document.getElementById('ai-primer-cert-btn');
    const aiModal = document.getElementById('ai-certificate-modal');
    const closeBtns = document.querySelectorAll('.modal-close');
    
    if (!aiCertBtn || !aiModal) return;
    
    aiCertBtn.addEventListener('click', function(e) {
        e.preventDefault();
        aiModal.style.display = 'block';
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    });
    
    // Close modal when clicking the X button
    closeBtns.forEach(closeBtn => {
        closeBtn.addEventListener('click', function() {
            aiModal.style.display = 'none';
            document.body.style.overflow = 'auto'; // Restore scrolling
        });
    });
    
    // Close modal when clicking outside the image
    aiModal.addEventListener('click', function(e) {
        if (e.target === aiModal) {
            aiModal.style.display = 'none';
            document.body.style.overflow = 'auto'; // Restore scrolling
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && aiModal.style.display === 'block') {
            aiModal.style.display = 'none';
            document.body.style.overflow = 'auto'; // Restore scrolling
        }
    });
}

// Python Basics Certificate Modal Functionality
function initPythonCertificateModal() {
    const pythonCertBtn = document.getElementById('python-basics-cert-btn');
    const pythonModal = document.getElementById('python-certificate-modal');
    const closeBtns = document.querySelectorAll('.modal-close');
    
    if (!pythonCertBtn || !pythonModal) return;
    
    pythonCertBtn.addEventListener('click', function(e) {
        e.preventDefault();
        pythonModal.style.display = 'block';
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    });
    
    // Close modal when clicking the X button
    closeBtns.forEach(closeBtn => {
        closeBtn.addEventListener('click', function() {
            pythonModal.style.display = 'none';
            document.body.style.overflow = 'auto'; // Restore scrolling
        });
    });
    
    // Close modal when clicking outside the image
    pythonModal.addEventListener('click', function(e) {
        if (e.target === pythonModal) {
            pythonModal.style.display = 'none';
            document.body.style.overflow = 'auto'; // Restore scrolling
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && pythonModal.style.display === 'block') {
            pythonModal.style.display = 'none';
            document.body.style.overflow = 'auto'; // Restore scrolling
        }
    });
}

// Blockchain Basics Certificate Modal Functionality
function initBlockchainCertificateModal() {
    const blockchainCertBtn = document.getElementById('blockchain-basics-cert-btn');
    const blockchainModal = document.getElementById('blockchain-certificate-modal');
    const closeBtns = document.querySelectorAll('.modal-close');

    if (!blockchainCertBtn || !blockchainModal) return;

    blockchainCertBtn.addEventListener('click', function(e) {
        e.preventDefault();
        blockchainModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    });

    // Close modal when clicking the X button
    closeBtns.forEach(closeBtn => {
        closeBtn.addEventListener('click', function() {
            blockchainModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    });

    // Close modal when clicking outside the image
    blockchainModal.addEventListener('click', function(e) {
        if (e.target === blockchainModal) {
            blockchainModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && blockchainModal.style.display === 'block') {
            blockchainModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
}

// Cloud Computing Certificate Modal Functionality
function initCloudCertificateModal() {
    const cloudCertBtn = document.getElementById('cloudcomputing-cert-btn');
    const cloudModal = document.getElementById('cloud-certificate-modal');
    const closeBtns = document.querySelectorAll('.modal-close');

    if (!cloudCertBtn || !cloudModal) return;

    cloudCertBtn.addEventListener('click', function(e) {
        e.preventDefault();
        cloudModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    });

    // Close modal when clicking the X button
    closeBtns.forEach(closeBtn => {
        closeBtn.addEventListener('click', function() {
            cloudModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    });

    // Close modal when clicking outside the image
    cloudModal.addEventListener('click', function(e) {
        if (e.target === cloudModal) {
            cloudModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && cloudModal.style.display === 'block') {
            cloudModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
}

// Generative AI Certificate Modal Functionality
function initGenerativeAICertificateModal() {
    const genAICertBtn = document.getElementById('generative-ai-cert-btn');
    const genAIModal = document.getElementById('generative-ai-certificate-modal');
    const closeBtns = document.querySelectorAll('.modal-close');

    if (!genAICertBtn || !genAIModal) return;

    genAICertBtn.addEventListener('click', function(e) {
        e.preventDefault();
        genAIModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    });

    // Close modal when clicking the X button
    closeBtns.forEach(closeBtn => {
        closeBtn.addEventListener('click', function() {
            genAIModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    });

    // Close modal when clicking outside the image
    genAIModal.addEventListener('click', function(e) {
        if (e.target === genAIModal) {
            genAIModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && genAIModal.style.display === 'block') {
            genAIModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
}

// Add console welcome message
console.log(`
🚀 Welcome to the AI & Data Science Portfolio!
✨ Built with HTML, CSS, and JavaScript
🎨 Modern design with smooth animations
📱 Fully responsive for all devices
🔧 Easy to customize and update
`);
