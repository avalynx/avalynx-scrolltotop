/**
 * AvalynxScrollToTop
 *
 * AvalynxScrollToTop is a simple, lightweight, and customizable scroll-to-top button.
 *
 * @version 0.0.1
 * @license MIT
 * @author https://github.com/avalynx
 * @website https://github.com/avalynx/
 * @repository https://github.com/avalynx/avalynx-scroll-to-top.git
 * @bugs https://github.com/avalynx/avalynx-scroll-to-top/issues
 *
 * @param {string} selector - The CSS selector for the scroll-to-top button (default: '#btnbacktotop').
 * @param {object} options - An object containing the following keys:
 * @param {number} options.scrollTrigger - The scroll position (in pixels) that triggers the button visibility (default: 50).
 * @param {boolean} options.smoothScroll - Whether the scrolling back to top should be smooth (default: true).
 * @param {number} options.zIndex - The z-index of the scroll-to-top button (default: 1200).
 * @param {string} options.position - The position of the button (default: 'bottom-right').
 * @param {number} options.bottomOffset - The distance from the bottom of the page (default: 45px).
 * @param {number} options.rightOffset - The distance from the right side of the page (default: 20px).
 * @param {string} options.backgroundColor - The background color of the button (default: '#000').
 * @param {string} options.color - The color of the icon (default: '#fff').
 */

export class AvalynxScrollToTop {
    constructor(selector, options = {}) {
        if (!selector) {
            selector = '#btnbacktotop';
        }
        if (!selector.startsWith('.') && !selector.startsWith('#')) {
            selector = '#' + selector;
        }

        this.selector = selector;
        this.options = {
            scrollTrigger: options.scrollTrigger || 50,
            smoothScroll: options.smoothScroll !== undefined ? options.smoothScroll : true,
            zIndex: options.zIndex || 1200,
            position: options.position || 'bottom-right',
            bottomOffset: options.bottomOffset || '45px',
            rightOffset: options.rightOffset || '20px',
            backgroundColor: options.backgroundColor || '#000',
            color: options.color || '#fff',
            ...options
        };

        this.setupScrollListener();
        this.setupButtonStyle();
        this.setupButtonClick();
    }

    setupScrollListener() {
        const backToTopBtn = document.querySelector(this.selector);
        if (!backToTopBtn) {
            console.error(`Button with selector ${this.selector} not found.`);
            return;
        }

        window.addEventListener('scroll', () => {
            if (window.scrollY > this.options.scrollTrigger) {
                backToTopBtn.style.display = 'block';
            } else {
                backToTopBtn.style.display = 'none';
            }
        });
    }

    setupButtonStyle() {
        const backToTopBtn = document.querySelector(this.selector);
        if (!backToTopBtn) {
            console.error(`Button with selector ${this.selector} not found.`);
            return;
        }

        // Set basic styles
        backToTopBtn.style.position = 'fixed';
        backToTopBtn.style.bottom = this.options.bottomOffset;
        backToTopBtn.style.right = this.options.rightOffset;
        backToTopBtn.style.display = 'none';
        backToTopBtn.style.zIndex = this.options.zIndex;
        backToTopBtn.style.backgroundColor = this.options.backgroundColor;
        backToTopBtn.style.color = this.options.color;
        backToTopBtn.style.border = 'none';
        backToTopBtn.style.cursor = 'pointer';
        backToTopBtn.style.height = '50px';
        backToTopBtn.style.width = '50px';
        backToTopBtn.style.borderRadius = '50%';

        // Add icon if no content is present
        if (!backToTopBtn.innerHTML.trim()) {
            const svg = document.createElement('svg');
            svg.setAttribute('viewBox', '0 0 24 24');
            svg.style.fill = this.options.color;
            svg.innerHTML = `
                <path d="M12 2l6 6H13v6H11V8H6l6-6z"/>
            `;
            backToTopBtn.appendChild(svg);
        }
    }

    setupButtonClick() {
        const backToTopBtn = document.querySelector(this.selector);
        if (!backToTopBtn) {
            console.error(`Button with selector ${this.selector} not found.`);
            return;
        }

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: this.options.smoothScroll ? 'smooth' : 'auto'
            });
        });
    }
}
