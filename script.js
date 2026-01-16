// ==========================================
// UTILITIES
// ==========================================

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ==========================================
// SMOOTH SCROLLING (LENIS)
// ==========================================

const lenis = new Lenis({
    duration: 3.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    mouseMultiplier: 0.5,
    smoothTouch: false,
    touchMultiplier: 1.5,
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// Handle anchor links with Lenis
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            lenis.scrollTo(target);
        }
    });
});

// ==========================================
// MAIN INITIALIZATION
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Dot Grid Animation ---
    const dotGrid = document.querySelector('.interests-dot-grid');
    if (dotGrid) {
        function updateDotGridGap() {
            const rect = dotGrid.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            const centerY = rect.top + rect.height / 2;
            const viewportCenter = windowHeight / 2;
            const dist = Math.abs(centerY - viewportCenter);
            if (dist < windowHeight * 0.22) {
                dotGrid.classList.add('dots-spread');
            } else {
                dotGrid.classList.remove('dots-spread');
            }
        }
        window.addEventListener('scroll', updateDotGridGap, { passive: true });
        updateDotGridGap();
    }

    // --- 2. Interactive Parallax (Interests) ---
    const interestsSection = document.querySelector('.interests-editorial-section');
    const interestsList = document.querySelector('.interests-list');
    if (interestsSection && dotGrid && interestsList) {
        interestsSection.addEventListener('mousemove', (e) => {
            const rect = interestsSection.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            dotGrid.style.transform = `translate(-50%, -50%) scale(1.04) rotateX(${y * 10}deg) rotateY(${x * 12}deg)`;
            interestsList.style.transform = `translateY(${y * 18}px) scale(${1 + x * 0.04})`;
        });
        interestsSection.addEventListener('mouseleave', () => {
            dotGrid.style.transform = 'translate(-50%, -50%)';
            interestsList.style.transform = 'none';
        });
    }

    // --- 3. Archive Hope Parallax ---
    function updateArchiveHopeParallax() {
        const archiveSections = document.querySelectorAll('.archive-hope-section');
        if (!archiveSections.length) return;
        const windowHeight = window.innerHeight;
        archiveSections.forEach((section) => {
            const rect = section.getBoundingClientRect();
            const sectionCenter = rect.top + rect.height / 2;
            const viewportCenter = windowHeight / 2;
            const strength = section.dataset.parallaxStrength ? parseFloat(section.dataset.parallaxStrength) : 0.18;
            const offset = (sectionCenter - viewportCenter) * strength;
            
            if (!section._parallaxY) section._parallaxY = 0;
            section._parallaxY += (offset - section._parallaxY) * 0.12;
            section.style.transform = `translateY(${section._parallaxY.toFixed(2)}px)`;
        });
        requestAnimationFrame(updateArchiveHopeParallax);
    }
    requestAnimationFrame(updateArchiveHopeParallax);

    // --- 4. About Image Parallax ---
    const aboutImage = document.querySelector('.about-center-image img');
    if (aboutImage) {
        function updateAboutImageParallax() {
            const rect = aboutImage.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            if (rect.top < windowHeight && rect.bottom > 0) {
                const scrollProgress = (windowHeight - rect.top) / (windowHeight + rect.height);
                const parallaxOffset = (scrollProgress - 0.5) * 80;
                aboutImage.style.transform = `translateY(${parallaxOffset}px)`;
            }
        }
        window.addEventListener('scroll', updateAboutImageParallax, { passive: true });
        updateAboutImageParallax();
    }

    // --- 5. Intersection Observer (Fade In) ---
    const observerOptions = { root: null, rootMargin: '0px', threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    const animateElements = document.querySelectorAll('.intro-header, .studio, .featured-work, .work-grid, .footer');
    animateElements.forEach(el => observer.observe(el));

    // --- 6. Typewriter Effect ---
    document.querySelectorAll('.heading-typewriter').forEach(el => {
        if (el.dataset.typewritten === 'true') return;
        const text = el.textContent || '';
        el.innerHTML = '';
        Array.from(text).forEach((ch, i) => {
            const span = document.createElement('span');
            span.className = 'letter';
            span.textContent = ch;
            const delay = el.classList.contains('heading-typewriter') ? (i * 0.05) : (i * 0.15);
            span.style.animationDelay = `${delay}s`;
            el.appendChild(span);
        });
        el.dataset.typewritten = 'true';
    });

    // --- 7. Word Animation (Intro Header) ---
    const introTitle = document.querySelector('.intro-title.word-animate');
    if (introTitle) {
        const wrapWords = (node) => {
            if (node.nodeType === Node.TEXT_NODE) {
                const words = node.textContent.trim().split(/\s+/);
                if (words.length === 0 || (words.length === 1 && words[0] === '')) return null;
                const fragment = document.createDocumentFragment();
                words.forEach((word, index) => {
                    const span = document.createElement('span');
                    span.className = 'word';
                    span.textContent = word;
                    fragment.appendChild(span);
                    if (index < words.length - 1) fragment.appendChild(document.createTextNode(' '));
                });
                return fragment;
            } else if (node.nodeType === Node.ELEMENT_NODE) {
                Array.from(node.childNodes).forEach(child => {
                    const replacement = wrapWords(child);
                    if (replacement) node.replaceChild(replacement, child);
                });
            }
            return null;
        };
        wrapWords(introTitle);
        const words = introTitle.querySelectorAll('.word');
        words.forEach((word, index) => {
            word.style.animationDelay = `${index * 0.05 + 0.2}s`;
        });
    }

    // --- 8. About Popup Logic ---
    const aboutLink = document.getElementById('about-link');
    const aboutPopup = document.getElementById('about-popup');
    const archiveClose = document.querySelector('.archive-close');
    
    if (aboutLink && aboutPopup && archiveClose) {
        aboutLink.addEventListener('click', (e) => {
            e.preventDefault();
            aboutPopup.style.display = 'flex';
            requestAnimationFrame(() => {
                aboutPopup.classList.add('open');
                const triangle = document.querySelector('.about-triangle');
                const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                if (triangle && !prefersReduced) {
                    triangle.classList.remove('animate');
                    setTimeout(() => triangle.classList.add('animate'), 160);
                }
            });
            document.body.style.overflow = 'hidden';
            const customCursor = document.querySelector('.custom-cursor');
            if (customCursor) {
                customCursor.style.display = 'block';
                customCursor.style.zIndex = '100001';
            }
            const popupContent = aboutPopup.querySelector('.archive-popup-content');
            if (popupContent) popupContent.scrollTop = 0;
        });

        function closeAbout() {
            aboutPopup.classList.remove('open');
            const triangle = document.querySelector('.about-triangle');
            if (triangle) triangle.classList.remove('animate');
            const timeout = setTimeout(() => { if (aboutPopup.style.display !== 'none') aboutPopup.style.display = 'none'; }, 420);
            function handler(e) {
                if (e.target === aboutPopup) {
                    clearTimeout(timeout);
                    aboutPopup.style.display = 'none';
                    aboutPopup.removeEventListener('transitionend', handler);
                }
            }
            aboutPopup.addEventListener('transitionend', handler);
            document.body.style.overflow = '';
            const customCursor = document.querySelector('.custom-cursor');
            if (customCursor) customCursor.style.zIndex = '100001';
        }

        archiveClose.addEventListener('click', closeAbout);
        aboutPopup.addEventListener('click', (e) => {
            if (e.target === aboutPopup) closeAbout();
        });

        // Popup Cursor Logic
        aboutPopup.addEventListener('mousemove', (e) => {
            const cursor = document.querySelector('.custom-cursor');
            if (cursor) {
                cursor.style.left = e.clientX + 'px';
                cursor.style.top = e.clientY + 'px';
                cursor.style.display = 'block';
                cursor.style.zIndex = '100001';
            }
        });
        aboutPopup.addEventListener('mouseenter', () => {
            const cursor = document.querySelector('.custom-cursor');
            if (cursor) {
                cursor.style.display = 'block';
                cursor.style.zIndex = '100001';
            }
        });
        aboutPopup.addEventListener('mouseleave', () => {
            const cursor = document.querySelector('.custom-cursor');
            if (cursor) cursor.style.zIndex = '100001';
        });

        // Triangle Interaction
        const triangleSvg = document.getElementById('about-triangle-svg');
        if (triangleSvg && window.matchMedia) {
            const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            const nodes = triangleSvg.querySelectorAll('.node');
            const line = triangleSvg.querySelector('.line-group path');

            if (!prefersReduced && triangleSvg) {
                triangleSvg.addEventListener('mousemove', (evt) => {
                    const rect = triangleSvg.getBoundingClientRect();
                    const px = (evt.clientX - rect.left) / rect.width;
                    nodes.forEach((n) => {
                        const key = n.getAttribute('data-key');
                        const xShift = key === 'concept' ? (px - 0.5) * -6 : (px - 0.5) * 6;
                        n.style.transform = `translateX(${xShift}px)`;
                    });
                    if (line) {
                        const strength = 1 + Math.abs(px - 0.5) * 1.2;
                        line.style.strokeWidth = (1.5 * strength).toFixed(2) + 'px';
                    }
                });
                triangleSvg.addEventListener('mouseleave', () => {
                    nodes.forEach((n) => { n.style.transform = ''; });
                    if (line) line.style.strokeWidth = '';
                });
            }
            nodes.forEach(n => {
                n.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        n.classList.add('active');
                        setTimeout(() => n.classList.remove('active'), 400);
                    }
                });
                n.addEventListener('focus', () => n.classList.add('focused'));
                n.addEventListener('blur', () => n.classList.remove('focused'));
            });
        }
    }

    // --- 9. Video Handling (Lazy Load & Play) ---
    const allGridVideos = Array.from(document.querySelectorAll('.grid-item .grid-image video'));
    allGridVideos.forEach((video, idx) => {
        // If video has data-lazy="true" (set in HTML now), we respect it.
        // If not, and it's index >= 5, we enforce it (fallback for dynamic content).
        if (idx >= 5 && !video.dataset.lazy) {
            try { video.setAttribute('preload', 'none'); } catch (e) {}
            video.dataset.lazy = 'true';
            const sources = video.querySelectorAll('source');
            sources.forEach(s => {
                if (s.src) {
                    s.dataset.src = s.src;
                    s.removeAttribute('src');
                }
            });
        }
        video.play().catch(() => {});
    });

    const lazyVideos = document.querySelectorAll('video[data-lazy="true"]');
    if ('IntersectionObserver' in window && lazyVideos.length) {
        const vObserver = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const v = entry.target;
                v.querySelectorAll('source[data-src]').forEach(s => {
                    s.src = s.dataset.src;
                    s.removeAttribute('data-src');
                });
                try { v.load(); } catch(e){}
                v.play().catch(() => {});
                obs.unobserve(v);
            });
        }, { rootMargin: '400px 0px' });
        lazyVideos.forEach(v => vObserver.observe(v));
    }

    // --- 10. BVS Slideshow ---
    const bvsSlideshow = document.querySelector('.bvs-slideshow');
    const bvsImg = bvsSlideshow ? bvsSlideshow.querySelector('.bvs-img') : null;
    if (bvsSlideshow && bvsImg) {
        const bvsImages = [
            'assets/images/BVS/bvs2.png', 'assets/images/BVS/bvs3.png',
            'assets/images/BVS/bvs4.png', 'assets/images/BVS/bvs5.png',
            'assets/images/BVS/bvs6.png', 'assets/images/BVS/bvs7.png',
            'assets/images/BVS/bvs8.png', 'assets/images/BVS/bvs_2.png'
        ];
        let currentIndex = 0;
        bvsImages.forEach(src => { const img = new Image(); img.src = src; });
        setInterval(() => {
            currentIndex = (currentIndex + 1) % bvsImages.length;
            bvsImg.src = bvsImages[currentIndex];
        }, 1000);
    }

    // --- 11. Media Loading Indicators ---
    function createSpinnerNode() {
        const holder = document.createElement('div');
        holder.className = 'media-spinner';
        holder.setAttribute('aria-hidden', 'false');
        holder.setAttribute('role', 'status');
        holder.innerHTML = '<span class="spinner" aria-hidden="true"></span><span class="sr-only">Loading</span>';
        return holder;
    }
    function handleMediaLoaded(container, spinner, cleanupFn) {
        container.classList.remove('media-loading');
        container.classList.add('media-loaded');
        try { spinner.remove(); } catch (e) {}
        if (typeof cleanupFn === 'function') cleanupFn();
    }
    function attachLoaderForMedia(mediaEl) {
        if (!mediaEl) return;
        const container = mediaEl.closest('.grid-image') || mediaEl.parentElement;
        if (!container || container.querySelector('.media-spinner')) return;
        
        container.classList.add('media-loading');
        const spinner = createSpinnerNode();
        container.appendChild(spinner);

        let tidy = false;
        let cleanup = () => { tidy = true; };

        if (mediaEl.tagName.toLowerCase() === 'img') {
            if (mediaEl.complete && mediaEl.naturalWidth > 1) {
                handleMediaLoaded(container, spinner, cleanup);
                return;
            }
            const onLoad = () => { if (!tidy) handleMediaLoaded(container, spinner, cleanup); };
            mediaEl.addEventListener('load', onLoad, { once: true });
            mediaEl.addEventListener('error', onLoad, { once: true });
            setTimeout(() => { if (!tidy) handleMediaLoaded(container, spinner, cleanup); }, 9000);
        } else if (mediaEl.tagName.toLowerCase() === 'video') {
            if (mediaEl.readyState >= 3) {
                handleMediaLoaded(container, spinner, cleanup);
                return;
            }
            const onLoaded = () => { if (!tidy) handleMediaLoaded(container, spinner, cleanup); };
            mediaEl.addEventListener('loadeddata', onLoaded, { once: true });
            mediaEl.addEventListener('canplay', onLoaded, { once: true });
            mediaEl.addEventListener('error', onLoaded, { once: true });
            mediaEl.addEventListener('playing', onLoaded, { once: true });
            const fallback = setTimeout(() => { if (!tidy) handleMediaLoaded(container, spinner, cleanup); }, 12000);
            cleanup = () => { clearTimeout(fallback); tidy = true; };
        }
    }
    document.querySelectorAll('.grid-image img, .grid-image video, .about-image').forEach(el => attachLoaderForMedia(el));

    // --- 12. Nav Toggle ---
    const navToggle = document.querySelector('.nav-toggle');
    const navWrapper = document.querySelector('.nav-menu-wrapper');
    if (navToggle && navWrapper) {
        navToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            navWrapper.classList.toggle('active');
        });
        document.addEventListener('click', (e) => {
            if (!navWrapper.contains(e.target)) navWrapper.classList.remove('active');
        });
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => navWrapper.classList.remove('active'));
        });
    }

    // --- 13. Smart Grid Loading ---
    document.body.classList.add('loaded');
    const gridItems = document.querySelectorAll('.grid-item');
    const gridObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                gridObserver.unobserve(entry.target);
            }
        });
    }, { root: null, rootMargin: '-50px', threshold: 0.15 });
    gridItems.forEach(item => gridObserver.observe(item));

    // --- 14. Scroll Reveal Text ---
    const textContainers = document.querySelectorAll('.scroll-reveal-text');
    if (textContainers.length > 0) {
        textContainers.forEach(textContainer => {
            const text = textContainer.textContent.trim();
            const words = text.split(/\s+/);
            textContainer.innerHTML = '';
            words.forEach(word => {
                const span = document.createElement('span');
                span.textContent = word + ' ';
                textContainer.appendChild(span);
            });
            const spans = textContainer.querySelectorAll('span');
            function updateTextReveal() {
                const containerRect = textContainer.getBoundingClientRect();
                const windowHeight = window.innerHeight;
                const windowCenter = windowHeight / 2;
                const elementTop = containerRect.top;
                const elementHeight = containerRect.height;
                const startReveal = windowCenter + (elementHeight * 0.2);
                const endReveal = windowCenter - (elementHeight * 0.8);
                let progress = (startReveal - elementTop) / (startReveal - endReveal);
                progress = Math.max(0, Math.min(1, progress));
                const wordIndex = Math.floor(progress * spans.length);
                spans.forEach((span, index) => {
                    if (index <= wordIndex) span.classList.add('active');
                    else span.classList.remove('active');
                });
            }
            window.addEventListener('scroll', updateTextReveal);
            updateTextReveal();
        });
    }

    // --- 15. Label Animation ---
    const labels = document.querySelectorAll('.anim-label-text');
    if (labels.length > 0) {
        function updateLabels() {
            const windowHeight = window.innerHeight;
            labels.forEach(label => {
                const rect = label.getBoundingClientRect();
                const targetPos = windowHeight * 0.3;
                const startPos = windowHeight * 1.1;
                let progress = (startPos - rect.top) / (startPos - targetPos);
                progress = Math.max(0, Math.min(1, progress));
                const scale = 3 - (2 * progress);
                const translateX = 100 - (100 * progress);
                label.style.transform = `scale(${scale}) translate3d(${translateX}px, 0, 0)`;
            });
        }
        window.addEventListener('scroll', updateLabels);
        updateLabels();
    }

    // --- 16. Footer Logo Reveal ---
    const footerLogo = document.querySelector('.logo-3d-footer');
    if (footerLogo) {
        const footerObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    footerObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        footerObserver.observe(footerLogo);
    }

    // --- 17. Custom Cursor ---
    initCustomCursor();

    // --- 18. Side Navigation ---
    const sideNavList = document.querySelector('.side-nav-list');
    if (sideNavList) {
        sideNavList.innerHTML = '';
        const navItems = [
            { title: 'PROJECTS', id: 'work' },
            { title: 'ABOUT', id: 'about' }
        ];
        navItems.forEach(item => {
            const section = document.getElementById(item.id);
            if (!section) return;
            const li = document.createElement('li');
            li.className = 'side-nav-item';
            const a = document.createElement('a');
            a.href = `#${item.id}`;
            a.className = 'side-nav-link';
            a.textContent = item.title;
            a.addEventListener('click', (e) => {
                e.preventDefault();
                lenis.scrollTo(section);
            });
            section.addEventListener('mouseenter', () => {
                sideNavList.classList.add('has-hover');
                a.classList.add('hover-target');
            });
            section.addEventListener('mouseleave', () => {
                sideNavList.classList.remove('has-hover');
                a.classList.remove('hover-target');
            });
            li.appendChild(a);
            sideNavList.appendChild(li);
        });

        const sideNavLinks = document.querySelectorAll('.side-nav-link');
        
        // Track currently visible sections
        const visibleSections = new Set();

        const sideNavObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    visibleSections.add(entry.target.id);
                } else {
                    visibleSections.delete(entry.target.id);
                }
            });

            // Update active state based on priority
            sideNavLinks.forEach(link => link.classList.remove('active'));
            
            let activeId = null;
            // "about" takes precedence over "work" since it's nested/specific
            if (visibleSections.has('about')) {
                activeId = 'about';
            } else if (visibleSections.has('work')) {
                activeId = 'work';
            }

            if (activeId) {
                const activeLink = document.querySelector(`.side-nav-link[href="#${activeId}"]`);
                if (activeLink) activeLink.classList.add('active');
            }
        }, { root: null, rootMargin: '-45% 0px -45% 0px', threshold: 0 });

        navItems.forEach(item => {
            const section = document.getElementById(item.id);
            if (section) sideNavObserver.observe(section);
        });
    }

    // --- 9. About Image Rotation ---
    const aboutImages = [
        "assets/images/about/Bildschirmfoto 2025-12-19 um 14.41.24.png",
        "assets/images/about/Bildschirmfoto 2025-12-19 um 14.41.31.png",
        "assets/images/about/Bildschirmfoto 2025-12-19 um 14.41.37.png",
        "assets/images/about/IMG_1312.jpg"
    ];
    
    const rotatingImages = document.querySelectorAll('.about-rotating-image');
    let currentImageIndex = 0;
    
    if (rotatingImages.length > 0) {
        setInterval(() => {
            currentImageIndex = (currentImageIndex + 1) % aboutImages.length;
            rotatingImages.forEach(img => {
                img.style.opacity = '0.8'; // Slight fade out
                setTimeout(() => {
                    img.src = aboutImages[currentImageIndex];
                    img.style.opacity = '1'; // Fade in
                }, 150);
            });
        }, 1000);
    }
});

// ==========================================
// GLOBAL EVENT LISTENERS
// ==========================================

// Image Preloader
window.addEventListener('load', () => {
    document.querySelectorAll('img').forEach(img => {
        if (img.dataset.src) img.src = img.dataset.src;
    });
});

// Navigation Scroll Effect
let lastScroll = 0;
const nav = document.querySelector('.nav');
if (nav) {
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        if (currentScroll > lastScroll && currentScroll > 100) {
            nav.classList.add('nav-hidden');
            const navWrapper = document.querySelector('.nav-menu-wrapper');
            if (navWrapper) navWrapper.classList.remove('active');
        } else {
            nav.classList.remove('nav-hidden');
        }
        nav.style.boxShadow = currentScroll > 50 ? '0 2px 10px rgba(0,0,0,0.1)' : 'none';
        lastScroll = currentScroll;
    }, { passive: true });
}

// Active Nav Link Update
function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.pageYOffset >= sectionTop - 200) current = section.getAttribute('id');
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) link.classList.add('active');
    });
}
window.addEventListener('scroll', debounce(updateActiveNav, 100), { passive: true });

// Parallax Scroll Effect
const parallaxItems = document.querySelectorAll('.parallax-item');
let isParallaxEnabled = window.innerWidth > 768;
const parallaxState = new Map();

window.addEventListener('resize', () => {
    isParallaxEnabled = window.innerWidth > 768;
});

function updateParallax() {
    if (!isParallaxEnabled) {
        parallaxItems.forEach(item => {
            item.style.transform = '';
            parallaxState.set(item, { currentY: 0, currentRotate: 0, currentScale: 1 });
        });
        requestAnimationFrame(updateParallax);
        return;
    }

    const windowHeight = window.innerHeight;
    const viewportCenter = windowHeight / 2;

    parallaxItems.forEach((item, index) => {
        if (!parallaxState.has(item)) {
            parallaxState.set(item, { currentY: 0, currentRotate: 0, currentScale: 1 });
        }
        const state = parallaxState.get(item);
        if (state.currentScale === undefined) state.currentScale = 1;

        const rect = item.getBoundingClientRect();
        const naturalTop = rect.top - state.currentY; 
        const itemCenter = naturalTop + item.offsetHeight / 2;
        const distanceFromCenter = viewportCenter - itemCenter;
        
        let speed = 0.08;
        let rotateSpeed = 0;
        let scaleSpeed = 0;
        
        if (item.dataset.parallaxSpeed) {
            speed = parseFloat(item.dataset.parallaxSpeed);
        } else if (!item.dataset.parallaxRotateSpeed && !item.dataset.parallaxScaleSpeed) {
            if (index % 3 === 0) speed = 0.12;
            else if (index % 2 === 0) speed = 0.06;
            else speed = 0.09;
        }

        if (item.dataset.parallaxRotateSpeed) rotateSpeed = parseFloat(item.dataset.parallaxRotateSpeed);
        if (item.dataset.parallaxScaleSpeed) scaleSpeed = parseFloat(item.dataset.parallaxScaleSpeed);
        
        const targetY = distanceFromCenter * speed * -1;
        const targetRotate = distanceFromCenter * rotateSpeed * 0.1;
        const targetScale = 1 + (distanceFromCenter * scaleSpeed * 0.001);
        
        state.currentY += (targetY - state.currentY) * 0.08;
        state.currentRotate += (targetRotate - state.currentRotate) * 0.08;
        state.currentScale += (targetScale - state.currentScale) * 0.08;
        
        let transform = `translateY(${state.currentY.toFixed(3)}px)`;
        if (Math.abs(state.currentRotate) > 0.01) transform += ` rotate(${state.currentRotate.toFixed(3)}deg)`;
        if (Math.abs(state.currentScale - 1) > 0.001) transform += ` scale(${state.currentScale.toFixed(3)})`;
        
        item.style.transform = transform;
    });
    requestAnimationFrame(updateParallax);
}
requestAnimationFrame(updateParallax);

// Custom Cursor Init
function initCustomCursor() {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    document.body.appendChild(cursor);
    
    let rafCursor = false;
    let cursorX = 0;
    let cursorY = 0;
    document.addEventListener('mousemove', (e) => {
        cursorX = e.clientX;
        cursorY = e.clientY;
        if (!rafCursor) {
            rafCursor = true;
            requestAnimationFrame(() => {
                cursor.style.left = cursorX + 'px';
                cursor.style.top = cursorY + 'px';
                rafCursor = false;
            });
        }
    }, { passive: true });
    
    const interactiveElements = document.querySelectorAll('a, button, .cv-item, .archive-close, #about-popup a, .nav-link');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });

    // Image hover - white "MORE"
    const projectImages = document.querySelectorAll('.grid-item .grid-image');
    projectImages.forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('project-hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('project-hover'));
    });

    // Info hover - black "MORE"
    const projectInfos = document.querySelectorAll('.grid-item .tesir-info');
    projectInfos.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('project-hover');
            cursor.classList.add('dark-text');
        });
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('project-hover');
            cursor.classList.remove('dark-text');
        });
    });

    const textElements = document.querySelectorAll('p, h1, h2, h3, h4, h5, h6, li, span, .intro-title, .grid-description, .logo-text');
    textElements.forEach(el => {
        if (el.closest('a') || el.closest('button') || el.closest('.grid-item')) return;
        el.addEventListener('mouseenter', (e) => {
            e.stopPropagation();
            cursor.classList.add('text-hover');
        });
        el.addEventListener('mouseleave', () => cursor.classList.remove('text-hover'));
    });
}

// Project Modal Logic
const modal = document.getElementById('project-modal');
const modalClose = document.querySelector('.modal-close');
const modalMedia = document.querySelector('.modal-media');
const modalTitle = document.querySelector('.modal-title');
const modalDesc = document.querySelector('.modal-description');
const gridItems = document.querySelectorAll('.grid-item');

function openModal(item) {
    if (!modal || !modalTitle || !modalDesc || !modalMedia) return;
    const titleEl = item.querySelector('.grid-title');
    const descEl = item.querySelector('.grid-description');
    const infoRows = item.querySelectorAll('.tesir-info .info-left .info-row');
    const mediaContainer = item.querySelector('.grid-image');
    const originalVideo = mediaContainer ? mediaContainer.querySelector('video') : null;
    const originalImg = mediaContainer ? mediaContainer.querySelector('img') : null;

    const title = (titleEl && titleEl.textContent.trim()) || item.dataset.navTitle || (item.querySelector('.tesir-info .huge-id') && item.querySelector('.tesir-info .huge-id').textContent.trim()) || 'Project';
    const desc = (descEl && descEl.innerHTML.trim()) || (infoRows.length ? Array.from(infoRows).map(row => row.textContent.trim()).join('<br>') : '');

    modalTitle.textContent = title;
    modalDesc.innerHTML = desc;
    modalMedia.innerHTML = '';

    if (originalVideo) {
        const video = document.createElement('video');
        video.autoplay = true;
        video.loop = true;
        video.muted = true;
        video.playsInline = true;
        video.controls = false;
        const source = originalVideo.querySelector('source');
        video.src = source ? (source.src || source.dataset.src) : originalVideo.src;
        modalMedia.appendChild(video);
    } else if (originalImg) {
        const img = document.createElement('img');
        img.src = originalImg.src || originalImg.dataset.src;
        img.alt = originalImg.alt;
        modalMedia.appendChild(img);
    }

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
    setTimeout(() => { modalMedia.innerHTML = ''; }, 400);
}

if (modal) {
    gridItems.forEach(item => {
        if (item.classList.contains('narrative-header') || item.classList.contains('about-grid-text')) return;
        item.addEventListener('click', () => openModal(item));
    });
    if (modalClose) modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal || e.target === document.querySelector('.modal-content')) closeModal();
    });
}
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('active')) closeModal();
});

console.log('%c Hakan Can Portfolio ', 'background: #000; color: #fff; padding: 10px 20px; font-size: 16px;');
console.log('%c Designed with passion. Built with care. ', 'color: #666; font-size: 12px;');


// ==========================================
// SCROLL GLITCH EFFECT
// ==========================================
const displacementMap = document.querySelector('#scroll-glitch feDisplacementMap');
const turbulence = document.querySelector('#scroll-glitch feTurbulence');

if (displacementMap && turbulence) {
    lenis.on('scroll', ({ velocity }) => {
        const v = Math.abs(velocity);
        // Scale factor: adjust 5 to control intensity
        const scale = Math.min(v * 5, 150); 
        displacementMap.setAttribute('scale', scale);
    });
}

// ==========================================
// TEXT WAVE EFFECT (About & Fields)
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    const waveTexts = document.querySelectorAll('.gallery-text-large');
    
    // 1. Split text into characters
    waveTexts.forEach(text => {
        // Skip if already processed
        if (text.querySelector('.char')) return;
        
        const nodes = Array.from(text.childNodes);
        const newContent = document.createDocumentFragment();
        
        nodes.forEach(node => {
            if (node.nodeType === Node.TEXT_NODE) {
                const chars = node.textContent.split('');
                chars.forEach(char => {
                    // Preserve spaces
                    if (char === ' ') {
                        newContent.appendChild(document.createTextNode(' '));
                        return;
                    }
                    // Preserve newlines
                    if (char === '\n') {
                         newContent.appendChild(document.createTextNode('\n'));
                         return;
                    }
                    
                    const span = document.createElement('span');
                    span.className = 'char';
                    span.textContent = char;
                    newContent.appendChild(span);
                });
            } else {
                newContent.appendChild(node.cloneNode(true));
            }
        });
        
        text.innerHTML = '';
        text.appendChild(newContent);
    });

    // 2. Animation Loop
    function animateWave() {
        const windowHeight = window.innerHeight;
        
        waveTexts.forEach(text => {
            const rect = text.getBoundingClientRect();
            // Check if in view (with some buffer)
            if (rect.bottom < -100 || rect.top > windowHeight + 100) return;
            
            // Calculate progress relative to viewport center
            const center = rect.top + rect.height / 2;
            const progress = (center - windowHeight / 2) / (windowHeight / 2);
            
            const chars = text.querySelectorAll('.char');
            chars.forEach((char, i) => {
                // Wave formula:
                // Based on scroll position (progress) and character index (i)
                const wave = Math.sin(progress * 3 + i * 0.2);
                
                // Amplitude increases slightly towards edges of screen
                const amplitude = 10 + Math.abs(progress) * 10;
                
                const y = wave * amplitude;
                const skew = wave * 5;
                
                char.style.transform = `translateY(${y}px) skewX(${skew}deg)`;
            });
        });
        
        requestAnimationFrame(animateWave);
    }
    
    // Start animation
    requestAnimationFrame(animateWave);
});

// ==========================================
// ABOUT SIDE PANEL
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    const openBtn = document.getElementById('open-about-btn');
    const closeBtn = document.getElementById('close-about-btn');
    const panel = document.getElementById('about-side-panel');
    
    if (openBtn && closeBtn && panel) {
        openBtn.addEventListener('click', () => {
            panel.classList.add('open');
            // Optional: Pause Lenis scroll
            if (window.lenis) window.lenis.stop();
            document.body.style.overflow = 'hidden';
        });
        
        closeBtn.addEventListener('click', () => {
            panel.classList.remove('open');
            // Optional: Resume Lenis scroll
            if (window.lenis) window.lenis.start();
            document.body.style.overflow = '';
        });
        
        // Close on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && panel.classList.contains('open')) {
                panel.classList.remove('open');
                if (window.lenis) window.lenis.start();
                document.body.style.overflow = '';
            }
        });
    }
});
