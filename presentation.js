// Presentation JavaScript
class Presentation {
    constructor() {
        this.slides = document.querySelectorAll('.slide');
        this.currentSlide = 0;
        this.totalSlides = this.slides.length;

        this.prevBtn = document.getElementById('prev-btn');
        this.nextBtn = document.getElementById('next-btn');
        this.slideCounter = document.getElementById('slide-counter');
        this.progressFill = document.querySelector('.progress-fill');

        this.init();
    }

    init() {
        this.prevBtn.addEventListener('click', () => this.previousSlide());
        this.nextBtn.addEventListener('click', () => this.nextSlide());

        document.addEventListener('keydown', (e) => this.handleKeyPress(e));

        let touchStartX = 0;
        let touchEndX = 0;

        document.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        });

        document.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            this.handleSwipe(touchStartX, touchEndX);
        });

        document.addEventListener('wheel', (e) => {
            if (e.deltaY > 0) {
                this.nextSlide();
            } else if (e.deltaY < 0) {
                this.previousSlide();
            }
        }, { passive: true });

        this.updateDisplay();
    }

    handleKeyPress(e) {
        switch (e.key) {
            case 'ArrowRight':
            case 'ArrowDown':
            case 'PageDown':
            case ' ':
                e.preventDefault();
                this.nextSlide();
                break;
            case 'ArrowLeft':
            case 'ArrowUp':
            case 'PageUp':
                e.preventDefault();
                this.previousSlide();
                break;
            case 'Home':
                e.preventDefault();
                this.goToSlide(0);
                break;
            case 'End':
                e.preventDefault();
                this.goToSlide(this.totalSlides - 1);
                break;
        }
    }

    handleSwipe(startX, endX) {
        const swipeThreshold = 50;
        const diff = startX - endX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                this.nextSlide();
            } else {
                this.previousSlide();
            }
        }
    }

    nextSlide() {
        if (this.currentSlide < this.totalSlides - 1) {
            this.goToSlide(this.currentSlide + 1);
        }
    }

    previousSlide() {
        if (this.currentSlide > 0) {
            this.goToSlide(this.currentSlide - 1);
        }
    }

    goToSlide(index) {
        if (index < 0 || index >= this.totalSlides) return;

        this.slides[this.currentSlide].classList.remove('active');
        this.currentSlide = index;
        this.slides[this.currentSlide].classList.add('active');

        this.updateDisplay();

        const event = new CustomEvent('slideChange', {
            detail: { currentSlide: this.currentSlide, totalSlides: this.totalSlides }
        });
        document.dispatchEvent(event);
    }

    updateDisplay() {
        this.slideCounter.textContent = `${this.currentSlide + 1} / ${this.totalSlides}`;

        const progress = ((this.currentSlide + 1) / this.totalSlides) * 100;
        this.progressFill.style.width = `${progress}%`;

        this.prevBtn.disabled = this.currentSlide === 0;
        this.nextBtn.disabled = this.currentSlide === this.totalSlides - 1;

        const currentSlideElement = this.slides[this.currentSlide];
        const mermaidElements = currentSlideElement.querySelectorAll('.mermaid:not([data-processed])');
        if (mermaidElements.length > 0 && typeof mermaid !== 'undefined') {
            if (typeof mermaid.run === 'function') {
                mermaid.run({ nodes: mermaidElements });
            } else if (typeof mermaid.init === 'function') {
                mermaid.init(undefined, mermaidElements);
            }
        }

        if (typeof echarts !== 'undefined') {
            const chartContainers = currentSlideElement.querySelectorAll('div[id$="-chart"]');
            chartContainers.forEach(container => {
                const chartInstance = echarts.getInstanceByDom(container);
                if (chartInstance) {
                    chartInstance.resize();
                }
            });
        }
    }

    getCurrentSlide() {
        return this.currentSlide;
    }

    getTotalSlides() {
        return this.totalSlides;
    }
}

let presentationInitialized = false;
let fullscreenHandlerBound = false;

function initializePresentation() {
    const slides = document.querySelectorAll('.slide');
    if (slides.length === 0) {
        return false;
    }

    if (presentationInitialized) {
        return true;
    }

    presentationInitialized = true;
    window.presentation = new Presentation();

    initImageModal();
    initImageCarousel();
    bindFullscreenShortcut();

    return true;
}

function bindFullscreenShortcut() {
    if (fullscreenHandlerBound) {
        return;
    }
    fullscreenHandlerBound = true;

    document.addEventListener('keydown', (e) => {
        if (e.key === 'f' || e.key === 'F') {
            toggleFullscreen();
        }
    });
}

// Initialize presentation when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    if (typeof mermaid !== 'undefined' && typeof mermaid.initialize === 'function') {
        mermaid.initialize({
            startOnLoad: false,
            theme: 'default',
            securityLevel: 'loose',
            themeVariables: {
                fontSize: '16px'
            },
            flowchart: {
                useMaxWidth: true,
                htmlLabels: true
            },
            gantt: {
                useMaxWidth: true
            }
        });
    }

    if (!initializePresentation()) {
        document.addEventListener('slidesLoaded', () => {
            initializePresentation();
        }, { once: true });
    }
});

function initImageModal() {
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImage');
    const closeModal = document.getElementById('closeModal');

    if (!modal || !modalImg || !closeModal) {
        return;
    }

    document.querySelectorAll('.slide-content img').forEach(img => {
        img.addEventListener('click', function() {
            modal.classList.add('active');
            modalImg.src = this.src;
        });
    });

    closeModal.addEventListener('click', () => {
        modal.classList.remove('active');
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal || e.target === modalImg) {
            modal.classList.remove('active');
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            modal.classList.remove('active');
        }
    });
}

function initImageCarousel() {
    document.querySelectorAll('.image-carousel').forEach(carousel => {
        const images = carousel.querySelectorAll('.carousel-images');
        const controls = carousel.querySelector('.carousel-controls');

        if (!controls || images.length <= 1) return;

        images.forEach((_, index) => {
            const dot = document.createElement('div');
            dot.classList.add('carousel-dot');
            if (index === 0) dot.classList.add('active-dot');
            dot.addEventListener('click', () => showCarouselImage(carousel, index));
            controls.appendChild(dot);
        });

        if (images.length > 0) {
            images[0].classList.add('active-carousel');
        }
    });
}

function showCarouselImage(carousel, index) {
    const images = carousel.querySelectorAll('.carousel-images');
    const dots = carousel.querySelectorAll('.carousel-dot');

    images.forEach(img => img.classList.remove('active-carousel'));
    dots.forEach(dot => dot.classList.remove('active-dot'));

    images[index].classList.add('active-carousel');
    dots[index].classList.add('active-dot');
}

function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(err => {
            console.log(`Error attempting to enable fullscreen: ${err.message}`);
        });
    } else if (document.exitFullscreen) {
        document.exitFullscreen();
    }
}

function createChart(containerId, option) {
    const container = document.getElementById(containerId);
    if (!container || typeof echarts === 'undefined') {
        console.error(`Chart container ${containerId} not found or echarts missing`);
        return null;
    }

    const chart = echarts.init(container);
    chart.setOption(option);

    window.addEventListener('resize', () => {
        chart.resize();
    });

    return chart;
}

function addSlide(slideHTML, position = -1) {
    const container = document.querySelector('.presentation-container');
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = slideHTML;
    const newSlide = tempDiv.firstElementChild;

    if (position === -1 || position >= container.children.length) {
        container.appendChild(newSlide);
    } else {
        const referenceSlide = container.children[position];
        container.insertBefore(newSlide, referenceSlide);
    }

    window.presentation = new Presentation();
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Presentation, createChart, addSlide, toggleFullscreen };
}
