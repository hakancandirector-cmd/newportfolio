/* ===========================
   BRANDINGPROJECTS — SCRIPTS
   =========================== */

// ── Nav scroll effect ──────────────────────────
const nav = document.getElementById('nav');

window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });


// ── Mobile burger menu ─────────────────────────
const burger = document.getElementById('nav-burger');
const mobileMenu = document.getElementById('mobile-menu');

burger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
});

// Close mobile menu on link click
mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
    });
});


// ── Smooth scroll ──────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        const offset = nav.offsetHeight + 20;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
    });
});


// ── Fade-in on scroll ──────────────────────────
const fadeEls = document.querySelectorAll('.fade-in');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
});

fadeEls.forEach(el => observer.observe(el));


// ── File upload label ──────────────────────────
const fileInput = document.getElementById('file-upload');
const fileText = document.querySelector('.file-upload-text');

if (fileInput && fileText) {
    fileInput.addEventListener('change', () => {
        const files = Array.from(fileInput.files);
        if (files.length === 0) {
            fileText.textContent = 'Dateien auswählen oder hierhin ziehen';
        } else if (files.length === 1) {
            fileText.textContent = files[0].name;
        } else {
            fileText.textContent = `${files.length} Dateien ausgewählt`;
        }
    });
}


// ── Drag & drop on file upload ─────────────────
const fileLabel = document.querySelector('.file-upload-label');

if (fileLabel) {
    fileLabel.addEventListener('dragover', (e) => {
        e.preventDefault();
        fileLabel.style.borderColor = 'var(--black)';
        fileLabel.style.background = 'rgba(26,25,24,0.03)';
    });

    fileLabel.addEventListener('dragleave', () => {
        fileLabel.style.borderColor = '';
        fileLabel.style.background = '';
    });

    fileLabel.addEventListener('drop', (e) => {
        e.preventDefault();
        fileLabel.style.borderColor = '';
        fileLabel.style.background = '';
        if (fileInput && e.dataTransfer.files.length > 0) {
            fileInput.files = e.dataTransfer.files;
            fileInput.dispatchEvent(new Event('change'));
        }
    });
}


// ── Contact form (placeholder handler) ────────
const form = document.getElementById('kontakt-form');
const formSuccess = document.getElementById('form-success');

if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        // TODO: Connect to email service (Formspree / EmailJS / backend)
        const btn = form.querySelector('button[type="submit"]');
        btn.textContent = 'Wird gesendet…';
        btn.disabled = true;

        setTimeout(() => {
            form.reset();
            if (fileText) fileText.textContent = 'Dateien auswählen oder hierhin ziehen';
            btn.textContent = 'Anfrage absenden →';
            btn.disabled = false;
            formSuccess.classList.add('show');
            setTimeout(() => formSuccess.classList.remove('show'), 5000);
        }, 800);
    });
}
