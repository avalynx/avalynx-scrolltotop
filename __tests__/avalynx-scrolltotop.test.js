const AvalynxScrollToTop = require('../src/js/avalynx-scrolltotop.js');

describe('AvalynxScrollToTop', () => {
    let windowScrollToSpy;

    beforeEach(() => {
        document.body.innerHTML = '';
        windowScrollToSpy = jest.spyOn(window, 'scrollTo').mockImplementation(() => {});
    });

    afterEach(() => {
        windowScrollToSpy.mockRestore();
        // Remove own-property mocks for scroll positions (prototype accessors return 0 again)
        delete window.pageYOffset;
        delete document.documentElement.scrollTop;
        document.body.innerHTML = '';
    });

    describe('Constructor and selector handling', () => {
        test('does nothing when no container matches the selector', () => {
            const instance = new AvalynxScrollToTop('.does-not-exist');
            expect(instance.container).toBeNull();
            expect(instance.button).toBeUndefined();
            expect(document.body.children.length).toBe(0);
        });

        test('initializes on body with default selector', () => {
            const instance = new AvalynxScrollToTop();
            expect(instance.container).toBe(document.body);
            expect(instance.button).toBeInstanceOf(HTMLButtonElement);
            expect(document.body.contains(instance.button)).toBe(true);
        });
    });

    describe('Button creation and options', () => {
        test('applies all default options', () => {
            const instance = new AvalynxScrollToTop();
            const button = instance.button;

            expect(button.className).toBe('avalynx-scrolltotop btn btn-primary');
            expect(button.innerHTML).toContain('<svg');
            expect(button.getAttribute('aria-label')).toBe('Scroll to top');
            expect(button.style.display).toBe('none');
            expect(button.style.position).toBe('fixed');
            expect(button.style.zIndex).toBe('1000');
            expect(button.style.bottom).toBe('20px');
            expect(button.style.right).toBe('20px');
        });

        test('applies custom options', () => {
            const instance = new AvalynxScrollToTop('body', {
                position: 'bottom-left',
                className: 'btn btn-dark shadow-sm',
                icon: '<i class="bi bi-arrow-up"></i>',
                ariaLabel: 'Nach oben',
                zIndex: '5000'
            });
            const button = instance.button;

            expect(button.className).toBe('avalynx-scrolltotop btn btn-dark shadow-sm');
            expect(button.innerHTML).toBe('<i class="bi bi-arrow-up"></i>');
            expect(button.getAttribute('aria-label')).toBe('Nach oben');
            expect(button.style.zIndex).toBe('5000');
            expect(button.style.bottom).toBe('20px');
            expect(button.style.left).toBe('20px');
            expect(button.style.right).toBe('');
        });

        test('strips scripts, event handlers and javascript: URLs from the icon', () => {
            const instance = new AvalynxScrollToTop('body', {
                icon: '<svg onload="alert(1)"><path d="M0 0" fill="red"></path><script>alert(2)</script><iframe src="https://evil.example"></iframe></svg><img src="javascript:alert(3)">'
            });
            const button = instance.button;

            expect(button.querySelector('script')).toBeNull();
            expect(button.querySelector('iframe')).toBeNull();
            expect(button.querySelector('svg').getAttribute('onload')).toBeNull();
            expect(button.querySelector('img')).not.toBeNull();
            expect(button.querySelector('img').getAttribute('src')).toBeNull();
            expect(button.innerHTML).not.toContain('onload');
            expect(button.innerHTML).not.toContain('<script');
        });

        test('sanitizeIcon returns inert markup for font-awesome icons', () => {
            const instance = new AvalynxScrollToTop('body', {
                icon: '<i class="fa-solid fa-arrow-up"></i>'
            });

            expect(instance.button.innerHTML).toBe('<i class="fa-solid fa-arrow-up"></i>');
        });

        test('strips javascript: hrefs from anchor icons', () => {
            const instance = new AvalynxScrollToTop('body', {
                icon: '<a href="javascript:alert(1)"><svg><circle></circle></svg></a>'
            });
            const anchor = instance.button.querySelector('a');

            expect(anchor).not.toBeNull();
            expect(anchor.getAttribute('href')).toBeNull();
            expect(instance.button.querySelector('svg')).not.toBeNull();
        });

        test('applies top-right position', () => {
            const instance = new AvalynxScrollToTop('body', { position: 'top-right' });
            expect(instance.button.style.top).toBe('20px');
            expect(instance.button.style.right).toBe('20px');
            expect(instance.button.style.bottom).toBe('');
        });

        test('applies top-left position', () => {
            const instance = new AvalynxScrollToTop('body', { position: 'top-left' });
            expect(instance.button.style.top).toBe('20px');
            expect(instance.button.style.left).toBe('20px');
        });

        test('falls back to bottom-right for an unknown position', () => {
            const instance = new AvalynxScrollToTop('body', { position: 'center' });
            expect(instance.button.style.bottom).toBe('20px');
            expect(instance.button.style.right).toBe('20px');
        });
    });

    describe('Container mode', () => {
        test('pins the button inside the container with sticky positioning', () => {
            const box = document.createElement('div');
            box.id = 'scroll-box';
            box.style.width = '200px';
            box.style.height = '200px';
            document.body.appendChild(box);

            const instance = new AvalynxScrollToTop('#scroll-box');
            expect(instance.button.style.position).toBe('sticky');
            expect(instance.button.parentElement).toBe(box);
        });
    });

    describe('Scroll listener (body mode)', () => {
        test('shows the button when window scroll passes the trigger', () => {
            const instance = new AvalynxScrollToTop('body', { scrollTrigger: 100 });

            Object.defineProperty(window, 'pageYOffset', { value: 200, configurable: true, writable: true });
            window.dispatchEvent(new Event('scroll'));

            expect(instance.button.style.display).toBe('block');
        });

        test('shows the button via documentElement.scrollTop fallback when pageYOffset is 0', () => {
            const instance = new AvalynxScrollToTop('body', { scrollTrigger: 100 });

            Object.defineProperty(document.documentElement, 'scrollTop', { value: 200, configurable: true });
            window.dispatchEvent(new Event('scroll'));

            expect(instance.button.style.display).toBe('block');
        });

        test('hides the button when window scroll is below the trigger', () => {
            const instance = new AvalynxScrollToTop('body', { scrollTrigger: 100 });

            Object.defineProperty(window, 'pageYOffset', { value: 50, configurable: true, writable: true });
            window.dispatchEvent(new Event('scroll'));

            expect(instance.button.style.display).toBe('none');
        });
    });

    describe('Scroll listener (container mode)', () => {
        test('shows the button when container scroll passes the trigger', () => {
            const box = document.createElement('div');
            box.id = 'container-scroll';
            box.style.height = '200px';
            document.body.appendChild(box);

            const instance = new AvalynxScrollToTop('#container-scroll', { scrollTrigger: 50 });

            Object.defineProperty(box, 'scrollTop', { value: 100, configurable: true });
            box.dispatchEvent(new Event('scroll'));

            expect(instance.button.style.display).toBe('block');
        });

        test('hides the button when container scroll is below the trigger', () => {
            const box = document.createElement('div');
            box.id = 'container-scroll-below';
            box.style.height = '200px';
            document.body.appendChild(box);

            const instance = new AvalynxScrollToTop('#container-scroll-below', { scrollTrigger: 50 });

            Object.defineProperty(box, 'scrollTop', { value: 10, configurable: true });
            box.dispatchEvent(new Event('scroll'));

            expect(instance.button.style.display).toBe('none');
        });
    });

    describe('Click behavior', () => {
        test('scrolls the window smoothly on click by default', () => {
            const instance = new AvalynxScrollToTop();
            const event = new MouseEvent('click', { bubbles: true, cancelable: true });
            const preventDefaultSpy = jest.spyOn(event, 'preventDefault');

            instance.button.dispatchEvent(event);

            expect(preventDefaultSpy).toHaveBeenCalled();
            expect(windowScrollToSpy).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
        });

        test('scrolls the window instantly when smoothScroll is disabled', () => {
            const instance = new AvalynxScrollToTop('body', { smoothScroll: false });

            instance.button.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));

            expect(windowScrollToSpy).toHaveBeenCalledWith({ top: 0, behavior: 'auto' });
        });

        test('scrolls the container on click', () => {
            const box = document.createElement('div');
            box.id = 'container-click';
            box.style.height = '200px';
            document.body.appendChild(box);

            const containerScrollToSpy = jest.fn();
            box.scrollTo = containerScrollToSpy;

            const instance = new AvalynxScrollToTop('#container-click');

            instance.button.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));

            expect(containerScrollToSpy).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
            expect(windowScrollToSpy).not.toHaveBeenCalled();
        });
    });
});
