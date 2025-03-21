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
 * @param {string} options.className
 * @param {string} options.color - The color of the icon (default: '#fff').
 */

class AvalynxScrollToTop {
    constructor(containerSelector = '#avalynx-app-container', buttonSelector = '#avalynx-scroll-to-top', options = {}) {
        this.container = document.querySelector(containerSelector);
        this.button = document.querySelector(buttonSelector);

        if (!this.container || !this.button) {
            return;
        }

        this.options = {
            scrollTrigger: options.scrollTrigger || 10,
            smoothScroll: options.smoothScroll !== undefined ? options.smoothScroll : true,
            ...options
        };

        this.setupScrollListener();
        this.setupButtonClick();
    }

    setupScrollListener() {
        this.container.addEventListener('scroll', () => {
            if (this.container.scrollTop > this.options.scrollTrigger) {
                this.button.style.display = 'block';
            } else {
                this.button.style.display = 'none';
            }
        });
    }

    setupButtonClick() {
        this.button.addEventListener('click', (e) => {
            e.preventDefault();
            this.container.scrollTo({
                top: 0,
                behavior: this.options.smoothScroll ? 'smooth' : 'auto'
            });
        });
    }
}
