const cursorDot = document.querySelector('[data-cursor-dot]');
const cursorOutline = document.querySelector('[data-cursor-outline]');

// Custom Cursor Movement
window.addEventListener('mousemove', function (e) {
    const posX = e.clientX;
    const posY = e.clientY;

    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    // Outline follows with a slight delay causing a smooth effect
    cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 500, fill: "forwards" });
});

// Cursor hover effects
const links = document.querySelectorAll('a, button');
links.forEach(link => {
    link.addEventListener('mouseenter', () => {
        cursorOutline.style.width = '50px';
        cursorOutline.style.height = '50px';
        cursorOutline.style.borderColor = 'rgba(0, 242, 255, 0.8)';
        cursorOutline.style.backgroundColor = 'rgba(0, 242, 255, 0.1)';
    });
    link.addEventListener('mouseleave', () => {
        cursorOutline.style.width = '30px';
        cursorOutline.style.height = '30px';
        cursorOutline.style.borderColor = 'var(--primary-color)';
        cursorOutline.style.backgroundColor = 'transparent';
    });
});

// Sparkle Effect on Click
document.addEventListener('click', (e) => {
    createSparkles(e.clientX, e.clientY);
});

function createSparkles(x, y) {
    for (let i = 0; i < 8; i++) {
        const sparkle = document.createElement('div');
        sparkle.classList.add('sparkle');
        sparkle.style.left = `${x}px`;
        sparkle.style.top = `${y}px`;

        // Random direction
        const destX = (Math.random() - 0.5) * 100;
        const destY = (Math.random() - 0.5) * 100;

        sparkle.style.setProperty('--destX', `${destX}px`);
        sparkle.style.setProperty('--destY', `${destY}px`);

        document.body.appendChild(sparkle);

        // Animation
        const animation = sparkle.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { transform: `translate(${destX}px, ${destY}px) scale(0)`, opacity: 0 }
        ], {
            duration: 800 + Math.random() * 400,
            easing: 'cubic-bezier(0, .9, .57, 1)',
            fill: 'forwards'
        });

        animation.onfinish = () => sparkle.remove();
    }
}

// Scroll Reveal - Simple
const revealElements = document.querySelectorAll('.project-card, .about-text, .section-title');

const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    const elementVisible = 150;

    revealElements.forEach((el) => {
        const elementTop = el.getBoundingClientRect().top;
        if (elementTop < windowHeight - elementVisible) {
            el.classList.add('active');
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }
    });
};

// Initial Style for Reveal
revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(50px)';
    el.style.transition = 'all 0.6s ease-out';
});

window.addEventListener('scroll', revealOnScroll);
revealOnScroll(); // Trigger once on load

// Theme Toggle (Simplified for now - switches between "Neon" and "Soft" modes)
// Since the user asked for futuristic, dark mode is default. 
// We can make the toggle switch the accent colors.
const themeToggle = document.getElementById('theme-toggle');
let isBlueTheme = true;

themeToggle.addEventListener('click', () => {
    const root = document.documentElement;
    if (isBlueTheme) {
        // Switch to Purple/Pink Theme
        root.style.setProperty('--primary-color', '#ff0055');
        root.style.setProperty('--secondary-color', '#7000ff');
        root.style.setProperty('--glow', '0 0 20px rgba(255, 0, 85, 0.3)');
        isBlueTheme = false;
    } else {
        // Switch back to Cyan/Blue Theme
        root.style.setProperty('--primary-color', '#00f2ff');
        root.style.setProperty('--secondary-color', '#7000ff');
        root.style.setProperty('--glow', '0 0 20px rgba(0, 242, 255, 0.3)');
        isBlueTheme = true;
    }
});
