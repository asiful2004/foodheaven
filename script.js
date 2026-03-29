/* Food Heaven: Gourmet Magazine Logic */

document.addEventListener('DOMContentLoaded', () => {

    // 1. Dynamic Status Check (12 PM - 10 PM)
    const updateStatus = () => {
        const container = document.getElementById('status-container');
        if (!container) return;

        const now = new Date();
        const hour = now.getHours();
        const min = now.getMinutes();
        const currentTime = hour + min / 60;

        // Open: 12:00 to 22:00
        const isOpen = currentTime >= 12 && currentTime < 22;

        const statusHTML = isOpen
            ? `<div class="status-badge" style="color: var(--accent-color); font-weight: 700; letter-spacing: 2px; text-transform: uppercase; font-size: 0.85rem; margin-bottom: 1.5rem;"><span style="display: inline-block; width: 10px; height: 10px; border-radius: 50%; background: var(--accent-color); margin-right: 12px; box-shadow: 0 0 10px var(--accent-color);"></span> We are Open</div>`
            : `<div class="status-badge" style="color: #555; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; font-size: 0.85rem; margin-bottom: 1.5rem;"><span style="display: inline-block; width: 10px; height: 10px; border-radius: 50%; background: #444; margin-right: 12px;"></span> Closed Now</div>`;

        container.innerHTML = statusHTML;
    };

    updateStatus();
    setInterval(updateStatus, 60000);

    // 2. Loader Logic
    const loader = document.querySelector('.loader');
    window.addEventListener('load', () => {
        if (loader) {
            setTimeout(() => {
                loader.style.opacity = '0';
                setTimeout(() => {
                    loader.style.display = 'none';
                }, 800);
            }, 500);
        }
    });

    // 3. Reveal on Scroll (Observer)
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    };

    const revealObserver = new IntersectionObserver(revealCallback, {
        root: null,
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('.reveal').forEach(el => {
        revealObserver.observe(el);
    });

    // 4. Back To Top
    const backToTop = document.getElementById('backToTop');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.style.display = 'block';
        } else {
            backToTop.style.display = 'none';
        }
    });

    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // 5. Reservation Handling
    const resForm = document.getElementById('reservation-form');
    if (resForm) {
        resForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = resForm.querySelector('.res-btn');
            const originalText = btn.innerText;

            btn.innerText = 'Processing your Request...';
            btn.disabled = true;

            setTimeout(() => {
                alert('Thank you. Your request for the table has been curated. Our maître d\' will contact you for a personal confirmation.');
                resForm.reset();
                btn.innerText = originalText;
                btn.disabled = false;
            }, 2000);
        });
    }

    // 6. Smooth scroll for all hash links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        });
    });
});
