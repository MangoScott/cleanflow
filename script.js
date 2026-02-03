// CleanFlow - Minimal JavaScript

document.addEventListener('DOMContentLoaded', function () {
    // Mobile menu toggle
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');

    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', function () {
            mobileMenu.classList.toggle('active');
            document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
        });

        // Close menu when clicking links
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // Waitlist form
    const form = document.getElementById('waitlist-form');

    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();

            const email = form.querySelector('input[type="email"]').value;
            const button = form.querySelector('button');
            const originalText = button.innerHTML;

            button.innerHTML = 'Joining...';
            button.disabled = true;

            setTimeout(() => {
                button.innerHTML = '✓ You\'re on the list!';
                form.querySelector('input').value = '';

                // Store locally
                const waitlist = JSON.parse(localStorage.getItem('cleanflow-waitlist') || '[]');
                waitlist.push({ email, timestamp: new Date().toISOString() });
                localStorage.setItem('cleanflow-waitlist', JSON.stringify(waitlist));

                setTimeout(() => {
                    button.innerHTML = originalText;
                    button.disabled = false;
                }, 3000);
            }, 1000);
        });
    }

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
});
