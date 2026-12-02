# AvalynxScrollToTop

[![npm version](https://img.shields.io/npm/v/avalynx-scrolltotop)](https://www.npmjs.com/package/avalynx-scrolltotop)
[![npm downloads](https://img.shields.io/npm/dt/avalynx-scrolltotop)](https://www.npmjs.com/package/avalynx-scrolltotop)
[![jsDelivr](https://img.shields.io/jsdelivr/npm/hm/avalynx-scrolltotop)](https://www.jsdelivr.com/package/npm/avalynx-scrolltotop)
[![License](https://img.shields.io/npm/l/avalynx-scrolltotop)](LICENSE)
[![GitHub stars](https://img.shields.io/github/stars/avalynx/avalynx-scrolltotop?style=flat&logo=github)](https://github.com/avalynx/avalynx-scrolltotop)

AvalynxScrollToTop is a simple, lightweight, and customizable scroll-to-top button component. It is designed to be used with Bootstrap version 5.3 or higher and does not require any framework dependencies.

## Features

- **Customizable**: Change position, icon, styles, and more.
- **Smooth Scrolling**: Built-in support for smooth scroll behavior.
- **Container Support**: Can be attached to the body or any scrollable container.
- **Bootstrap Integration**: Designed to work seamlessly with Bootstrap 5.3+.
- **Lightweight**: Minimal footprint and no dependencies (other than Bootstrap for styling).

## Examples

Here is an overview of various use cases for AvalynxScrollToTop:

* [Overview](https://avalynx-scrolltotop.jbs-newmedia.de/examples/index.html)
* [Simple scrolltotop](https://avalynx-scrolltotop.jbs-newmedia.de/examples/simple-scrolltotop.html)
* [Scrolltotop with options](https://avalynx-scrolltotop.jbs-newmedia.de/examples/scrolltotop-with-options.html)
* [Scrolltotop in container](https://avalynx-scrolltotop.jbs-newmedia.de/examples/scrolltotop-in-container.html)
* [Scrolltotop in every position](https://avalynx-scrolltotop.jbs-newmedia.de/examples/scrolltotop-every-position.html)
* [Scrolltotop theme](https://avalynx-scrolltotop.jbs-newmedia.de/examples/scrolltotop-theme.html)

## Installation

To use AvalynxScrollToTop in your project, you can directly include it in your HTML file. Ensure you have Bootstrap 5.3 or higher included in your project.

First, include Bootstrap:

```html
<!-- Bootstrap -->
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3/dist/css/bootstrap.min.css" rel="stylesheet">
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3/dist/js/bootstrap.bundle.min.js"></script>
```

Then, include AvalynxScrollToTop:

```html
<!-- AvalynxScrollToTop -->
<link href="path/to/avalynx-scrolltotop.css" rel="stylesheet">
<script src="path/to/avalynx-scrolltotop.js"></script>
```

Replace `path/to/` with the actual path to the file in your project.

## Installation via jsDelivr

```html
<link href="https://cdn.jsdelivr.net/npm/avalynx-scrolltotop@1.0.0/dist/css/avalynx-scrolltotop.css" rel="stylesheet">
<script src="https://cdn.jsdelivr.net/npm/avalynx-scrolltotop@1.0.0/dist/js/avalynx-scrolltotop.js"></script>
```

## Installation via NPM

```bash
npm install avalynx-scrolltotop
```

After installation, you can import AvalynxScrollToTop into your JavaScript file:

```javascript
import { AvalynxScrollToTop } from 'avalynx-scrolltotop';
```

## Usage

To create a scroll-to-top button, simply instantiate a new `AvalynxScrollToTop` object:

```javascript
new AvalynxScrollToTop();
```

With custom options:

```javascript
new AvalynxScrollToTop('body', {
    scrollTrigger: 200,
    position: 'bottom-right',
    className: 'btn btn-dark shadow-sm',
    smoothScroll: true
});
```

For a specific container:

```javascript
new AvalynxScrollToTop('#my-scrollable-container', {
    scrollTrigger: 50,
    position: 'bottom-right'
});
```

## Options

AvalynxScrollToTop allows the following options for customization:

- `selector`: (string) The CSS selector for the container element (default: `'body'`).
- `options`: (object)
    - `scrollTrigger`: (number) The scroll position (in pixels) that triggers the button visibility (default: `100`).
    - `smoothScroll`: (boolean) Whether the scrolling back to top should be smooth (default: `true`).
    - `position`: (string) The position of the button (`'bottom-right'`, `'bottom-left'`, `'top-right'`, `'top-left'`) (default: `'bottom-right'`).
    - `className`: (string) Additional CSS classes for the button (default: `'btn btn-primary'`).
    - `icon`: (string) The icon to display in the button as an HTML string (default: SVG arrow-up).
    - `ariaLabel`: (string) The aria-label for the button (default: `'Scroll to top'`).
    - `zIndex`: (string) The z-index of the scroll-to-top button (default: `'1000'`).

## Contributing

Contributions are welcome! If you'd like to contribute, please fork the repository and submit a pull request.

## License

AvalynxScrollToTop is open-source software licensed under the [MIT license](LICENSE).
