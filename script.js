document.addEventListener('DOMContentLoaded', function() {
    // Sticky header scroll behavior
    const stickyHeader = document.querySelector('.sticky-header');
    const threshold = window.innerHeight * 0.85;
    let rafPending = false;

    function updateStickyHeader() {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        if (scrollTop > threshold) {
            stickyHeader.classList.add('visible');
        } else {
            stickyHeader.classList.remove('visible');
        }
        rafPending = false;
    }

    window.addEventListener('scroll', function() {
        if (!rafPending) {
            rafPending = true;
            window.requestAnimationFrame(updateStickyHeader);
        }
    }, { passive: true });

    // Carousel functionality
    const mainImage = document.getElementById('main-image');
    const thumbnails = document.querySelectorAll('.thumb');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    const zoomPreview = document.getElementById('zoom-preview');
    const carouselMain = document.querySelector('.carousel-main');

    const imageUrls = [
        'https://images.unsplash.com/photo-1581092162692-8644ffc20f20?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1581092163292-7820ee320737?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1581092163162-4c3ee59c3b1c?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1581092156881-2e276c4ba73b?q=80&w=800&auto=format&fit=crop'
    ];

    let currentIndex = 0;

    function updateCarousel(index) {
        currentIndex = (index + imageUrls.length) % imageUrls.length;
        mainImage.src = imageUrls[currentIndex];
        
        // Update thumbnail styles
        thumbnails.forEach((thumb, i) => {
            thumb.classList.toggle('active', i === currentIndex);
        });

        // Update zoom preview background
        zoomPreview.style.backgroundImage = `url('${imageUrls[currentIndex]}')`;
    }

    // Initialize carousel
    updateCarousel(0);

    // Arrow buttons
    prevBtn.addEventListener('click', () => updateCarousel(currentIndex - 1));
    nextBtn.addEventListener('click', () => updateCarousel(currentIndex + 1));

    // Thumbnail clicks
    thumbnails.forEach((thumb, index) => {
        thumb.addEventListener('click', () => updateCarousel(index));
        thumb.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                updateCarousel(index);
            }
        });
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') updateCarousel(currentIndex - 1);
        if (e.key === 'ArrowRight') updateCarousel(currentIndex + 1);
    });

    // Zoom preview on hover (desktop only)
    const canHover = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    if (canHover) {
        carouselMain.addEventListener('mouseenter', () => {
            zoomPreview.classList.add('visible');
        });

        carouselMain.addEventListener('mousemove', (e) => {
            const rect = carouselMain.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            zoomPreview.style.backgroundPosition = `${x}% ${y}%`;
        });

        carouselMain.addEventListener('mouseleave', () => {
            zoomPreview.classList.remove('visible');
        });
    }

    // Accessibility - ensure buttons are focusable
    [prevBtn, nextBtn].forEach(btn => btn.setAttribute('tabindex', '0'));
    thumbnails.forEach(thumb => thumb.setAttribute('tabindex', '0'));

    // Applications Carousel functionality
    const appPrevBtn = document.getElementById('appPrevBtn');
    const appNextBtn = document.getElementById('appNextBtn');
    const carouselWrapper = document.querySelector('.carousel-wrapper');
    const carouselTrack = document.querySelector('.carousel-track');

    if (appPrevBtn && appNextBtn && carouselWrapper) {
        const cardWidth = document.querySelector('.app-card')?.offsetWidth || 0;
        const cardGap = 20;
        const scrollAmount = cardWidth + cardGap;

        appNextBtn.addEventListener('click', () => {
            carouselWrapper.scrollBy({
                left: scrollAmount,
                behavior: 'smooth'
            });
        });

        appPrevBtn.addEventListener('click', () => {
            carouselWrapper.scrollBy({
                left: -scrollAmount,
                behavior: 'smooth'
            });
        });

        // Handle FAQ accordion
        const faqItems = document.querySelectorAll('.faq-item');
        
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            const toggle = item.querySelector('.faq-toggle');
            
            question.addEventListener('click', () => {
                // Close all other items
                faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('active');
                    }
                });
                
                // Toggle current item
                item.classList.toggle('active');
            });
        });

        // Handle Manufacturing Tabs
        const tabBtns = document.querySelectorAll('.tab-btn');
        const tabContents = document.querySelectorAll('.tab-content');

        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const tabId = btn.getAttribute('data-tab');

                // Remove active class from all buttons and contents
                tabBtns.forEach(b => b.classList.remove('active'));
                tabContents.forEach(content => content.classList.remove('active'));

                // Add active class to clicked button and corresponding content
                btn.classList.add('active');
                document.getElementById(tabId).classList.add('active');
            });
        });
    }
});
