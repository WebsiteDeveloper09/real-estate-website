// Premium Interactivity

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Stat Counters
const counters = document.querySelectorAll('.counter');
const speed = 200;

const startCounters = () => {
    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const inc = target / speed;

            if (count < target) {
                counter.innerText = Math.ceil(count + inc);
                setTimeout(updateCount, 1);
            } else {
                counter.innerText = target + (target === 1 ? 'B+' : '');
            }
        };
        updateCount();
    });
};

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.5
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            if (entry.target.classList.contains('stats-row')) {
                startCounters();
            }
            entry.target.classList.add('animate-fade-up');
        }
    });
}, observerOptions);

document.querySelectorAll('.listings-grid, .about-content, .why-grid, .stats-row').forEach(el => {
    observer.observe(el);
});

// Form Submission (Simulated)
const form = document.querySelector('.inquiry-form');
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('button');
        const originalText = btn.innerText;
        btn.innerText = 'Sending...';
        btn.disabled = true;
        
        setTimeout(() => {
            alert('Thank you for your inquiry. A consultant will contact you shortly.');
            btn.innerText = originalText;
            btn.disabled = false;
            form.reset();
        }, 1500);
    });
}
