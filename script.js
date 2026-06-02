const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
const modal = document.getElementById('modal-image');
const img = document.getElementById('expanded-image');
const label = document.getElementById('modal-title');


function openImage(src, title) {
    img.src = src;
    label.textContent = title || '';
    modal.classList.add('ativo');
}

function closeImage() {
    document.getElementById('modal-image').classList.remove('ativo');
    document.body.style.overflow = '';
}

/* Close ESC */ 
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeImage();
});

/* Navbar */
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navLinks.forEach(a => {
                a.style.color = a.getAttribute('href') === `#${entry.target.id}`
                    ? '#f0ece4' : '';
            });
        }
    });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));