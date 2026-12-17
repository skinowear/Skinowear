document.addEventListener("DOMContentLoaded", function() {
    // Scroll-based nav border
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 80) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // IntersectionObserver for reveal animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.reveal-up').forEach(el => observer.observe(el));

    // Character counter for message field
    const msgInput = document.getElementById('message');
    const charCount = document.getElementById('charCount');
    if (msgInput && charCount) {
        msgInput.addEventListener('input', function() {
            charCount.textContent = this.value.length + ' / 1000';
        });
    }

    // Gmail form submission
    window.sendViaGmail = function(e) {
        e.preventDefault();
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const inquiry = document.getElementById('inquiry').value;
        const subject = document.getElementById('subject') ? document.getElementById('subject').value.trim() : '';
        const message = document.getElementById('message').value.trim();
        
        if (!name || !email || !message) return;
        
        const details = [];
        details.push('Name: ' + name);
        details.push('Email: ' + email);
        if (phone) details.push('Phone: ' + phone);
        if (inquiry) details.push('Inquiry Type: ' + inquiry);
        
        const body = details.join('%0A') + '%0A%0A' + message;
        window.location.href = 'mailto:skinowearofficial@gmail.com?subject=' + encodeURIComponent(subject || 'New Inquiry from ' + name) + '&body=' + body;
    };

    // Gallery lightbox
    let galleryImages = [];
    let currentIndex = 0;
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCounter = document.getElementById('lightboxCounter');

    function initGallery() {
        const items = document.querySelectorAll('.gallery-item');
        galleryImages = [];
        items.forEach((item, i) => {
            const img = item.querySelector('img');
            if (img) {
                galleryImages.push({ src: img.src, alt: img.alt });
                item.addEventListener('click', function(e) {
                    currentIndex = i;
                    openLightbox();
                });
            }
        });
    }

    window.openLightbox = function() {
        if (!galleryImages.length) return;
        lightboxImg.src = galleryImages[currentIndex].src;
        lightboxImg.alt = galleryImages[currentIndex].alt;
        lightboxCounter.textContent = (currentIndex + 1) + ' / ' + galleryImages.length;
        document.getElementById('lightboxPrev').style.display = galleryImages.length > 1 ? 'block' : 'none';
        document.getElementById('lightboxNext').style.display = galleryImages.length > 1 ? 'block' : 'none';
        lightbox.classList.add('show');
        document.body.style.overflow = 'hidden';
    };

    window.closeLightbox = function(e) {
        if (e && e.target !== e.currentTarget) return;
        lightbox.classList.remove('show');
        setTimeout(() => {
            document.body.style.overflow = '';
        }, 300);
    };

    window.navigateLightbox = function(dir) {
        currentIndex = (currentIndex + dir + galleryImages.length) % galleryImages.length;
        lightboxImg.style.transform = 'scale(0.9)';
        requestAnimationFrame(() => {
            lightboxImg.src = galleryImages[currentIndex].src;
            lightboxImg.alt = galleryImages[currentIndex].alt;
            lightboxCounter.textContent = (currentIndex + 1) + ' / ' + galleryImages.length;
            requestAnimationFrame(() => lightboxImg.style.transform = '');
        });
    };

    document.addEventListener('keydown', function(e) {
        if (!lightbox.classList.contains('show')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') navigateLightbox(-1);
        if (e.key === 'ArrowRight') navigateLightbox(1);
    });

    lightbox.addEventListener('click', closeLightbox);

    document.querySelector('.lightbox-close')?.addEventListener('touchend', function(e) {
        e.preventDefault();
        closeLightbox();
    });

    initGallery();

    // Hamburger Menu
    const hamburger = document.getElementById('hamburger');
    const navMobile = document.getElementById('navMobile');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMobile.classList.toggle('active');
    });
});

function closeMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMobile = document.getElementById('navMobile');
    hamburger.classList.remove('active');
    navMobile.classList.remove('active');
}