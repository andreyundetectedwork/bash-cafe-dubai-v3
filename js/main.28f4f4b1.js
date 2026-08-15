/* ==========================================================================
   BASH CAFE DUBAI - MAIN JAVASCRIPT
   Handles Header Shrink, Mobile Drawer, Category Filtering, & Search
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // 1. Header Scroll Shadow & Shrink
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. Mobile Navigation Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const mobileNav = document.getElementById('mobile-nav');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    if (menuToggle && mobileNav) {
        menuToggle.addEventListener('click', () => {
            mobileNav.classList.toggle('open');
        });

        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileNav.classList.remove('open');
            });
        });

        // Close on clicking outside
        document.addEventListener('click', (e) => {
            if (!mobileNav.contains(e.target) && !menuToggle.contains(e.target) && mobileNav.classList.contains('open')) {
                mobileNav.classList.remove('open');
            }
        });
    }

    // 3. Menu Category Tab Switching
    const tabBtns = document.querySelectorAll('.tab-btn');
    const categoryBlocks = document.querySelectorAll('.menu-category-block');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetCategory = btn.getAttribute('data-category');

            // Update Active Tab Class
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Display Corresponding Category
            categoryBlocks.forEach(block => {
                if (block.getAttribute('data-cat') === targetCategory) {
                    block.classList.add('active');
                } else {
                    block.classList.remove('active');
                }
            });
        });
    });

    // 4. Interactive Menu Item Search
    const searchInput = document.getElementById('menu-search');
    
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();
            const allItems = document.querySelectorAll('.menu-item');

            if (query === '') {
                // Restore tab view behavior
                allItems.forEach(item => item.style.display = 'flex');
                const activeTab = document.querySelector('.tab-btn.active').getAttribute('data-category');
                categoryBlocks.forEach(block => {
                    if (block.getAttribute('data-cat') === activeTab) {
                        block.classList.add('active');
                    } else {
                        block.classList.remove('active');
                    }
                });
                return;
            }

            // Unhide all category blocks during global search
            categoryBlocks.forEach(block => block.classList.add('active'));

            allItems.forEach(item => {
                const title = item.querySelector('h4').textContent.toLowerCase();
                const desc = item.querySelector('p').textContent.toLowerCase();

                if (title.includes(query) || desc.includes(query)) {
                    item.style.display = 'flex';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    }

    // 5. Scroll Reveal Intersection Observer
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.atmo-card, .review-card, .info-block').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        revealObserver.observe(el);
    });

});