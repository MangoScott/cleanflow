// CleanFlow Landing Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Waitlist form handling
    const form = document.getElementById('waitlist-form');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = form.querySelector('input[type="email"]').value;
            const button = form.querySelector('button');
            const originalText = button.innerHTML;
            
            // Show loading state
            button.innerHTML = 'Joining...';
            button.disabled = true;
            
            // Simulate API call (replace with actual endpoint later)
            setTimeout(() => {
                // Success state
                button.innerHTML = '✓ You\'re on the list!';
                button.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
                form.querySelector('input').value = '';
                form.querySelector('input').placeholder = 'Thanks for joining!';
                
                // Store in localStorage for now (replace with actual backend)
                const waitlist = JSON.parse(localStorage.getItem('cleanflow-waitlist') || '[]');
                waitlist.push({ email, timestamp: new Date().toISOString() });
                localStorage.setItem('cleanflow-waitlist', JSON.stringify(waitlist));
                
                // Reset after 3 seconds
                setTimeout(() => {
                    button.innerHTML = originalText;
                    button.style.background = '';
                    button.disabled = false;
                    form.querySelector('input').placeholder = 'Enter your email';
                }, 3000);
            }, 1000);
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Navbar background on scroll
    const nav = document.querySelector('.nav');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 50) {
            nav.style.background = 'rgba(3, 7, 18, 0.95)';
        } else {
            nav.style.background = 'rgba(3, 7, 18, 0.8)';
        }
        
        lastScroll = currentScroll;
    });

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe cards for animation
    document.querySelectorAll('.problem-card, .feature-card').forEach(card => {
        observer.observe(card);
    });

    // Update waitlist count (simulated)
    const updateWaitlistCount = () => {
        const waitlist = JSON.parse(localStorage.getItem('cleanflow-waitlist') || '[]');
        const baseCount = 200; // Starting count
        const totalCount = baseCount + waitlist.length;
        
        const countElement = document.querySelector('.social-proof strong');
        if (countElement) {
            countElement.textContent = totalCount + '+';
        }
    };

    updateWaitlistCount();
});

// Console easter egg
console.log(`
✨ CleanFlow ✨
━━━━━━━━━━━━━━━━━━━━━━━━
Built for cleaners, not hosts.

Interested in joining the team?
Email us at hello@cleanflow.app
`);
