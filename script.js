// Scroll Animations for Phone Cards
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

document.querySelectorAll('.phone-card').forEach(card => {
    observer.observe(card);
});

// Parallax Background Effect
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxBg = document.querySelector('.parallax-bg');
    if (parallaxBg) {
        parallaxBg.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Rotatable 360 View for Samsung J1 Image
const rotatableImg = document.querySelector('.phone-card:first-child .phone-image');
if (rotatableImg) {
    rotatableImg.draggable = false; // Prevent default drag
    let isDragging = false;
    let startX;
    let rotation = 0;

    // Auto-rotation
    let autoRotation = setInterval(() => {
        if (!isDragging) {
            rotation += 0.5;
            rotatableImg.style.transform = `rotateY(${rotation}deg)`;
        }
    }, 50);

    rotatableImg.addEventListener('mousedown', (e) => {
        isDragging = true;
        startX = e.clientX;
        rotatableImg.style.cursor = 'grabbing';
        e.preventDefault();
    });

    document.addEventListener('mousemove', (e) => {
        if (isDragging) {
            const deltaX = e.clientX - startX;
            rotation += deltaX * 0.5; // Adjust sensitivity
            rotatableImg.style.transform = `rotateY(${rotation}deg)`;
            startX = e.clientX;
        }
    });

    document.addEventListener('mouseup', () => {
        if (isDragging) {
            isDragging = false;
            rotatableImg.style.cursor = 'grab';
        }
    });

    // Pause auto-rotation on hover
    rotatableImg.addEventListener('mouseenter', () => {
        clearInterval(autoRotation);
    });

    rotatableImg.addEventListener('mouseleave', () => {
        autoRotation = setInterval(() => {
            if (!isDragging) {
                rotation += 0.5;
                rotatableImg.style.transform = `rotateY(${rotation}deg)`;
            }
        }, 50);
    });
}
