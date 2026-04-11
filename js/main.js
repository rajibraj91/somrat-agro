document.addEventListener('DOMContentLoaded', () => {
    // Header Scroll Effect
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Reveal Animations using Intersection Observer
    const revealElements = document.querySelectorAll('[data-reveal]');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Optional: stop observing once revealed
                // revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // Mobile Menu Toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('open');
            mobileToggle.textContent = isOpen ? '✕' : '☰';
        });

        // Close menu when a nav link is clicked
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('open');
                mobileToggle.textContent = '☰';
            });
        });
    }

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (navLinks && mobileToggle) {
            if (!navLinks.contains(e.target) && !mobileToggle.contains(e.target)) {
                navLinks.classList.remove('open');
                mobileToggle.textContent = '☰';
            }
        }
    });

    // Stats Counter Animation (Simulated)
    const stats = document.querySelectorAll('.stat-number');
    stats.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        const duration = 2000; // 2 seconds
        const step = target / (duration / 16);
        let current = 0;
        
        const updateCount = () => {
            current += step;
            if (current < target) {
                stat.innerText = Math.round(current) + (stat.dataset.suffix || '');
                requestAnimationFrame(updateCount);
            } else {
                stat.innerText = target + (stat.dataset.suffix || '');
            }
        };
        
        // Start when visible
        const statObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                updateCount();
                statObserver.disconnect();
            }
        });
        statObserver.observe(stat);
    });

    // Filter Logic
    const filterChips = document.querySelectorAll('.filter-chip');
    const filterItems = document.querySelectorAll('.crop-card, .card');
    const guideSearch = document.getElementById('guide-search');

    function applyFilters() {
        const activeFilter = document.querySelector('.filter-chip.active').getAttribute('data-filter');
        const searchTerm = guideSearch ? guideSearch.value.toLowerCase() : '';

        filterItems.forEach(item => {
            const category = item.getAttribute('data-category');
            const title = item.querySelector('h2, h3').textContent.toLowerCase();
            const desc = item.querySelector('p').textContent.toLowerCase();
            
            const matchesFilter = activeFilter === 'all' || category === activeFilter;
            const matchesSearch = title.includes(searchTerm) || desc.includes(searchTerm);

            if (matchesFilter && matchesSearch) {
                item.classList.remove('hide');
                setTimeout(() => item.classList.add('revealed'), 10);
            } else {
                item.classList.add('hide');
                item.classList.remove('revealed');
            }
        });
    }

    if (filterChips.length > 0) {
        filterChips.forEach(chip => {
            chip.addEventListener('click', () => {
                filterChips.forEach(c => c.classList.remove('active'));
                chip.classList.add('active');
                applyFilters();
            });
        });
    }

    if (guideSearch) {
        guideSearch.addEventListener('input', applyFilters);
    }

    // Form Submission with Reset (Contact & Newsletter)
    const forms = document.querySelectorAll('.contact-form, .newsletter-form');
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const originalContent = form.innerHTML;
            const isNewsletter = form.classList.contains('newsletter-form');
            
            // Show success message
            if (isNewsletter) {
                form.innerHTML = '<p style="color: white; font-weight: bold; padding: 1rem;">Welcome to the Somrat Agro family!</p>';
            } else {
                form.innerHTML = `
                    <div style="text-align: center; color: var(--primary); padding: 3rem;">
                        <h2 style="color: var(--primary-dark); margin-bottom: 1rem;">Message Sent!</h2>
                        <p>Thank you for reaching out. An expert will contact you shortly.</p>
                    </div>
                `;
            }
            
            // Reset to original form after 3 seconds
            setTimeout(() => {
                form.innerHTML = originalContent;
                // Note: Re-attaching logic would be needed for complex forms, 
                // but for these simple inputs it works well enough.
            }, 3000);
        });
    });
});
