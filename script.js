document.addEventListener("DOMContentLoaded", () => {
    console.log("JavaScript successfully loaded and connected!");

    // 1. Add interactive click and active states to buttons
    const buttons = document.querySelectorAll('.btn');

    buttons.forEach(button => {
        // Active visual state on press
        button.addEventListener('mousedown', () => {
            button.classList.add('active');
        });

        button.addEventListener('mouseup', () => {
            button.classList.remove('active');
        });

        button.addEventListener('mouseleave', () => {
            button.classList.remove('active');
        });

        // Click handler
        button.addEventListener('click', (e) => {
            e.preventDefault();
            console.log(`Clicked: ${button.textContent.trim()}`);
            alert("Download starting...");
        });
    });

    // 2. Intersection Observer for fade-in animations
    const animatedElements = document.querySelectorAll('section, header');
    animatedElements.forEach(el => el.classList.add('animate-on-scroll'));

    const observerOptions = { threshold: 0.15 };
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                console.log("Element scrolled into view:", entry.target);
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedElements.forEach(el => observer.observe(el));
});
