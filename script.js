/**
 * TMS - Turbo Money System
 * JavaScript File for Interactive Features
 * Design Philosophy: Professional Modern Finance
 */

// ============================================
// DOM Elements
// ============================================

const header = document.getElementById('header');
const navLinks = document.querySelectorAll('a[href^="#"]');
const contactMethods = document.querySelectorAll('.contact-method');
const serviceCards = document.querySelectorAll('.service-card');
const buttons = document.querySelectorAll('.btn');

// ============================================
// Header Scroll Effect
// ============================================

/**
 * Add scroll effect to header
 * Changes background color when user scrolls down
 */
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// ============================================
// Smooth Scrolling for Navigation Links
// ============================================

/**
 * Smooth scroll to sections when clicking navigation links
 */
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const headerHeight = header.offsetHeight;
            const targetPosition = targetSection.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// Intersection Observer for Animations
// ============================================

/**
 * Trigger animations when elements come into view
 */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all animated elements
document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ============================================
// Button Hover Effects
// ============================================

/**
 * Add interactive hover effects to buttons
 */
buttons.forEach(button => {
    button.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
});

// ============================================
// Service Cards Interaction
// ============================================

/**
 * Add interactive effects to service cards
 */
serviceCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-0.5rem)';
        this.style.boxShadow = '0 25px 50px -12px rgba(0, 0, 0, 0.25)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)';
    });
});

// ============================================
// Contact Methods Interaction
// ============================================

/**
 * Add interactive effects to contact methods
 */
contactMethods.forEach(method => {
    method.addEventListener('mouseenter', function() {
        this.style.backgroundColor = '#1B4D3E';
        this.style.color = '#FFFFFF';
        this.style.transform = 'scale(1.05)';
    });
    
    method.addEventListener('mouseleave', function() {
        this.style.backgroundColor = '#F8FAFB';
        this.style.color = '#1B4D3E';
        this.style.transform = 'scale(1)';
    });
});

// ============================================
// Mobile Menu Toggle (Optional)
// ============================================

/**
 * Handle mobile menu interactions
 */
function handleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    
    if (window.innerWidth <= 768) {
        navLinks.style.display = 'none';
    } else {
        navLinks.style.display = 'flex';
    }
}

window.addEventListener('resize', handleMobileMenu);
handleMobileMenu();

// ============================================
// Scroll to Top Button (Optional)
// ============================================

/**
 * Create and manage scroll to top button
 */
function createScrollToTopButton() {
    const button = document.createElement('button');
    button.innerHTML = '↑';
    button.id = 'scrollToTop';
    button.style.cssText = `
        position: fixed;
        bottom: 2rem;
        left: 2rem;
        width: 50px;
        height: 50px;
        background-color: #1B4D3E;
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        font-size: 1.5rem;
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 40;
        transition: all 0.3s ease;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
    `;
    
    document.body.appendChild(button);
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            button.style.display = 'flex';
        } else {
            button.style.display = 'none';
        }
    });
    
    button.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    button.addEventListener('mouseenter', function() {
        this.style.backgroundColor = '#4A9B7F';
        this.style.transform = 'scale(1.1)';
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.backgroundColor = '#1B4D3E';
        this.style.transform = 'scale(1)';
    });
}

createScrollToTopButton();

// ============================================
// Analytics & Tracking (Optional)
// ============================================

/**
 * Track user interactions for analytics
 */
function trackEvent(eventName, eventData = {}) {
    console.log(`Event: ${eventName}`, eventData);
    // Add your analytics code here (Google Analytics, Mixpanel, etc.)
}

// Track button clicks
buttons.forEach(button => {
    button.addEventListener('click', () => {
        trackEvent('button_click', {
            buttonText: button.textContent,
            timestamp: new Date().toISOString()
        });
    });
});

// Track external links
document.querySelectorAll('a[target="_blank"]').forEach(link => {
    link.addEventListener('click', () => {
        trackEvent('external_link_click', {
            href: link.href,
            timestamp: new Date().toISOString()
        });
    });
});

// ============================================
// Performance Optimization
// ============================================

/**
 * Lazy load images for better performance
 */
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ============================================
// Form Validation (If needed)
// ============================================

/**
 * Validate form inputs
 */
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePhone(phone) {
    const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
    return phoneRegex.test(phone);
}

// ============================================
// Initialization
// ============================================

/**
 * Initialize all features on page load
 */
document.addEventListener('DOMContentLoaded', () => {
    console.log('TMS Website Initialized');
    
    // Add any initialization code here
    // Example: Load user preferences, initialize plugins, etc.
});

// ============================================
// Error Handling
// ============================================

/**
 * Global error handler
 */
window.addEventListener('error', (event) => {
    console.error('Error:', event.error);
    // Send error to logging service
});

// ============================================
// Export Functions (for use in other scripts)
// ============================================

window.TMS = {
    trackEvent,
    validateEmail,
    validatePhone,
    scrollToTop: () => window.scrollTo({ top: 0, behavior: 'smooth' })
};
