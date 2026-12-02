/**
 * AvalynxScrollToTop
 *
 * AvalynxScrollToTop is a simple, lightweight, and customizable scroll-to-top button.
 *
 * @version 1.0.2
 * @license MIT
 * @author https://github.com/avalynx
 * @website https://github.com/avalynx/
 * @repository https://github.com/avalynx/avalynx-scrolltotop.git
 * @bugs https://github.com/avalynx/avalynx-scrolltotop/issues
 *
 */

export class AvalynxScrollToTop {
    /**
     * Constructor for AvalynxScrollToTop.
     *
     * @param {string} selector - The CSS selector for the container element (default: 'body').
     * @param {object} options - An object containing the following keys:
     * @param {number} options.scrollTrigger - The scroll position (in pixels) that triggers the button visibility (default: 100).
     * @param {boolean} options.smoothScroll - Whether the scrolling back to top should be smooth (default: true).
     * @param {string} options.position - The position of the button ('bottom-right', 'bottom-left', 'top-right', 'top-left') (default: 'bottom-right').
     * @param {string} options.className - Additional CSS classes for the button (default: 'btn btn-primary').
     * @param {string} options.icon - The icon to display in the button (HTML string; scripts, event-handler attributes and embedded/browsing elements are stripped) (default: svg arrow-up).
     * @param {string} options.ariaLabel - The aria-label for the button (default: 'Scroll to top').
     * @param {string} options.zIndex - The z-index of the scroll-to-top button (default: '1000').
     */
    constructor(selector = 'body', options = {}) {
        this.container = document.querySelector(selector);
        if (!this.container) {
            return;
        }

        const defaults = {
            scrollTrigger: 100,
            smoothScroll: true,
            position: 'bottom-right',
            className: 'btn btn-primary',
            icon: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path fill-rule="evenodd" d="M8 12a.5.5 0 0 0 .5-.5V5.707l2.146 2.147a.5.5 0 0 0 .708-.708l-3-3a.5.5 0 0 0-.708 0l-3 3a.5.5 0 1 0 .708.708L7.5 5.707V11.5a.5.5 0 0 0 .5.5z"/></svg>',
            ariaLabel: 'Scroll to top',
            zIndex: '1000'
        };

        this.options = {...defaults, ...options};
        this.button = null;

        this.init();
    }

    init() {
        this.button = document.createElement('button');
        this.button.className = `avalynx-scrolltotop ${this.options.className}`;
        this.button.replaceChildren(this.sanitizeIcon(this.options.icon));
        this.button.setAttribute('aria-label', this.options.ariaLabel);
        this.button.style.display = 'none';
        this.button.style.position = (this.container === document.body) ? 'fixed' : 'sticky';
        this.button.style.zIndex = this.options.zIndex;

        const positionStyles = {
            'bottom-right': { bottom: '20px', right: '20px' },
            'bottom-left': { bottom: '20px', left: '20px' },
            'top-right': { top: '20px', right: '20px' },
            'top-left': { top: '20px', left: '20px' }
        };

        const styles = positionStyles[this.options.position] || positionStyles['bottom-right'];
        Object.assign(this.button.style, styles);

        if (this.container === document.body) {
            document.body.appendChild(this.button);
        } else {
            this.container.appendChild(this.button);
        }

        this.setupScrollListener();
        this.setupButtonClick();
    }

    setupScrollListener() {
        const scrollTarget = (this.container === document.body) ? window : this.container;
        scrollTarget.addEventListener('scroll', () => {
            const scrollTop = (this.container === document.body) ? (window.pageYOffset || document.documentElement.scrollTop) : this.container.scrollTop;
            if (scrollTop > this.options.scrollTrigger) {
                this.button.style.display = 'block';
            } else {
                this.button.style.display = 'none';
            }
        });
    }

    setupButtonClick() {
        this.button.addEventListener('click', (e) => {
            e.preventDefault();
            const scrollTarget = (this.container === document.body) ? window : this.container;
            scrollTarget.scrollTo({
                top: 0,
                behavior: this.options.smoothScroll ? 'smooth' : 'auto'
            });
        });
    }

    /**
     * Parses the configured icon as markup into an inert DocumentFragment
     * and strips everything an icon must never carry: script/browsing
     * elements and event-handler attributes. Plain markup like the default
     * SVG or a font-awesome <i> passes through unchanged.
     */
    sanitizeIcon(html) {
        const template = document.createElement('template');
        template.innerHTML = html;
        template.content.querySelectorAll('script, style, iframe, frame, object, embed, link, meta, base, form').forEach((element) => element.remove());
        template.content.querySelectorAll('*').forEach((element) => {
            for (const attribute of [...element.attributes]) {
                const name = attribute.name.toLowerCase();
                const value = attribute.value.trim().toLowerCase();
                if (name.startsWith('on') || ('href' === name && value.startsWith('javascript:')) || ('src' === name && value.startsWith('javascript:'))) {
                    element.removeAttribute(attribute.name);
                }
            }
        });
        return template.content;
    }
}

/* istanbul ignore next */
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AvalynxScrollToTop;
}
