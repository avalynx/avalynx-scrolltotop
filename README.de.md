# AvalynxScrollToTop

[![npm version](https://jbs-newmedia.de/badge/npm/avalynx-scrolltotop/version.svg)](https://www.npmjs.com/package/avalynx-scrolltotop)
[![npm downloads](https://jbs-newmedia.de/badge/npm/avalynx-scrolltotop/download.svg)](https://www.npmjs.com/package/avalynx-scrolltotop)
[![Composer version](https://jbs-newmedia.de/badge/composer/avalynx/avalynx-scrolltotop/version.svg)](https://packagist.org/packages/avalynx/avalynx-scrolltotop)
[![Composer downloads](https://jbs-newmedia.de/badge/composer/avalynx/avalynx-scrolltotop/download.svg)](https://packagist.org/packages/avalynx/avalynx-scrolltotop)
[![jsDelivr](https://jbs-newmedia.de/badge/jsdelivr/avalynx-scrolltotop/hits.svg)](https://www.jsdelivr.com/package/npm/avalynx-scrolltotop)
[![License](https://jbs-newmedia.de/badge/npm/avalynx-scrolltotop/license.svg)](LICENSE)
[![Tests](https://jbs-newmedia.de/badge/github/avalynx/avalynx-scrolltotop/tests.svg)](https://github.com/avalynx/avalynx-scrolltotop/actions/workflows/tests.yml)
[![codecov](https://jbs-newmedia.de/badge/codecov/avalynx/avalynx-scrolltotop/coverage.svg)](https://codecov.io/gh/avalynx/avalynx-scrolltotop)
[![GitHub stars](https://jbs-newmedia.de/badge/github/avalynx/avalynx-scrolltotop/stars.svg)](https://github.com/avalynx/avalynx-scrolltotop)

AvalynxScrollToTop ist eine einfache, leichtgewichtige und anpassbare Scroll-to-top-Button-Komponente. Sie basiert auf Bootstrap (ab Version 5.3) und benötigt keine weiteren Framework-Abhängigkeiten.

## Funktionen

- **Flexible Positionierung**: Der Button sitzt wahlweise `bottom-right`, `bottom-left`, `top-right` oder `top-left`.
- **Container-Unterstützung**: An die Seite (`position: fixed`) oder an einen beliebigen scrollbaren Container (`position: sticky`) anhängbar.
- **Sanftes Scrollen**: Scrollt mit nativem Smooth Scroll nach oben (abschaltbar).
- **Eigene Icons**: Standard-SVG-Pfeil oder beliebiges Icon-Markup (z. B. Font Awesome). Das Markup wird zur XSS-Prävention bereinigt.
- **Optionales Theme**: Quadratischer Button mit scharfen Ecken, Farben aus Bootstrap-Variablen, mit Light- und Dark-Mode.
- **Barrierearm**: Konfigurierbares `aria-label` und sichtbarer Fokusring.

## Beispiele

Hier ist eine Übersicht über verschiedene Anwendungsfälle von AvalynxScrollToTop:

* [Übersicht](https://avalynx-scrolltotop.jbs-newmedia.de/examples/index.html)
* [Einfacher Scroll-to-top-Button](https://avalynx-scrolltotop.jbs-newmedia.de/examples/simple-scrolltotop.html)
* [Scroll-to-top-Button mit Optionen](https://avalynx-scrolltotop.jbs-newmedia.de/examples/scrolltotop-with-options.html)
* [Scroll-to-top-Button in einem Container](https://avalynx-scrolltotop.jbs-newmedia.de/examples/scrolltotop-in-container.html)
* [Scroll-to-top-Button in jeder Position](https://avalynx-scrolltotop.jbs-newmedia.de/examples/scrolltotop-every-position.html)
* [Scroll-to-top-Button mit Theme](https://avalynx-scrolltotop.jbs-newmedia.de/examples/scrolltotop-theme.html)

## Installation

Um AvalynxScrollToTop in Ihrem Projekt zu verwenden, können Sie es direkt in Ihre HTML-Datei einbinden. Stellen Sie sicher, dass Bootstrap 5.3 oder höher in Ihrem Projekt enthalten ist, damit AvalynxScrollToTop korrekt funktioniert.

Zuerst Bootstrap einbinden:

```html
<!-- Bootstrap -->
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3/dist/css/bootstrap.min.css" rel="stylesheet">
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3/dist/js/bootstrap.bundle.min.js"></script>
```

Dann AvalynxScrollToTop einbinden:

```html
<link href="pfad/zu/avalynx-scrolltotop.css" rel="stylesheet">
<script src="pfad/zu/avalynx-scrolltotop.js"></script>
```

Ersetzen Sie `pfad/zu/avalynx-scrolltotop.*` durch den tatsächlichen Pfad zu den Dateien in Ihrem Projekt. Das Stylesheet ist das optionale Theme; ohne es verwendet der Button die Bootstrap-Klassen aus der Option `className`.

## Installation über jsDelivr ([Link](https://cdn.jsdelivr.net/npm/avalynx-scrolltotop/))

AvalynxScrollToTop ist auch über [jsDelivr](https://www.jsdelivr.com/) verfügbar. Sie können es wie folgt in Ihr Projekt einbinden:

```html
<link href="https://cdn.jsdelivr.net/npm/avalynx-scrolltotop@1.0.2/dist/css/avalynx-scrolltotop.css" rel="stylesheet">
<script src="https://cdn.jsdelivr.net/npm/avalynx-scrolltotop@1.0.2/dist/js/avalynx-scrolltotop.js"></script>
```

Stellen Sie sicher, dass Sie auch Bootstrap JS/CSS in Ihr Projekt einbinden, um eine korrekte Anzeige von AvalynxScrollToTop zu gewährleisten.

## Installation über NPM ([Link](https://www.npmjs.com/package/avalynx-scrolltotop))

AvalynxScrollToTop ist auch als NPM-Paket verfügbar. Sie können es mit dem folgenden Befehl zu Ihrem Projekt hinzufügen:

```bash
npm install avalynx-scrolltotop
```

Nach der Installation können Sie AvalynxScrollToTop wie folgt in Ihre JavaScript-Datei importieren:

```javascript
import { AvalynxScrollToTop } from 'avalynx-scrolltotop';
import 'avalynx-scrolltotop/dist/css/avalynx-scrolltotop.css';
```

Stellen Sie sicher, dass Sie auch Bootstrap JS/CSS in Ihr Projekt einbinden, um eine korrekte Anzeige von AvalynxScrollToTop zu gewährleisten.

## Installation über Symfony AssetMapper

```bash
php bin/console importmap:require avalynx-scrolltotop
```

Nach der Installation können Sie AvalynxScrollToTop wie folgt in Ihre JavaScript-Datei importieren:

```javascript
import { AvalynxScrollToTop } from 'avalynx-scrolltotop';
import 'avalynx-scrolltotop/dist/css/avalynx-scrolltotop.css';
```

Stellen Sie sicher, dass Sie auch Bootstrap JS/CSS in Ihr Projekt einbinden, um eine korrekte Anzeige von AvalynxScrollToTop zu gewährleisten.

## Installation über Symfony AssetComposer

Weitere Informationen zum Symfony AssetComposer Bundle finden Sie [hier](https://github.com/jbsnewmedia/asset-composer-bundle).

```twig
{% do addAssetComposer('avalynx/avalynx-scrolltotop/dist/css/avalynx-scrolltotop.css') %}
{% do addAssetComposer('avalynx/avalynx-scrolltotop/dist/js/avalynx-scrolltotop.js') %}
```

Stellen Sie sicher, dass Sie auch Bootstrap JS/CSS in Ihr Projekt einbinden, um eine korrekte Anzeige von AvalynxScrollToTop zu gewährleisten.

## Installation über Composer ([Link](https://packagist.org/packages/avalynx/avalynx-scrolltotop))

AvalynxScrollToTop ist auch als Composer-Paket verfügbar. Sie können es mit dem folgenden Befehl zu Ihrem Projekt hinzufügen:

```bash
composer require avalynx/avalynx-scrolltotop
```

Nach der Installation können Sie AvalynxScrollToTop wie folgt in Ihre HTML-Datei einbinden:

```html
<link href="vendor/avalynx/avalynx-scrolltotop/dist/css/avalynx-scrolltotop.css" rel="stylesheet">
<script src="vendor/avalynx/avalynx-scrolltotop/dist/js/avalynx-scrolltotop.js"></script>
```

Stellen Sie sicher, dass Sie auch Bootstrap JS/CSS in Ihr Projekt einbinden, um eine korrekte Anzeige von AvalynxScrollToTop zu gewährleisten.

## Verwendung

Einen Scroll-to-top-Button für die Seite erzeugen Sie, indem Sie ein neues `AvalynxScrollToTop`-Objekt instanziieren:

```javascript
new AvalynxScrollToTop();
```

Mit eigenen Optionen:

```javascript
new AvalynxScrollToTop('body', {
    scrollTrigger: 200,
    position: 'bottom-left',
    className: 'btn btn-dark shadow-sm',
    smoothScroll: true
});
```

Für einen scrollbaren Container:

```javascript
new AvalynxScrollToTop('#my-scrollable-container', {
    scrollTrigger: 50,
    position: 'bottom-right'
});
```

## Theme

Das optionale Stylesheet `avalynx-scrolltotop.css` stellt einen quadratischen Button mit scharfen Ecken dar. Die Farben kommen aus Bootstrap-Variablen (`--bs-primary`, `--bs-btn-*`) und lassen sich mit echten Werten überschreiben:

```css
button.avalynx-scrolltotop {
    --avalynx-scrolltotop-color: #ffffff;
    --avalynx-scrolltotop-bg: #a42636;
    --avalynx-scrolltotop-bg-hover: #8b202e;
    --avalynx-scrolltotop-bg-active: #831e2b;
    --avalynx-scrolltotop-focus-ring: rgba(164, 38, 54, 0.35);
}
```

## Optionen

AvalynxScrollToTop ermöglicht die folgenden Optionen zur Anpassung:

- `selector`: (string) Der CSS-Selektor des Container-Elements (Standard: `'body'`).
- `options`: Ein Objekt, das die folgenden Schlüssel enthält:
    - `scrollTrigger`: (number) Scrollposition in Pixeln, ab der der Button sichtbar wird (Standard: `100`).
    - `smoothScroll`: (boolean) Ob sanft nach oben gescrollt wird (Standard: `true`).
    - `position`: (string) Position des Buttons. Einer von `bottom-right`, `bottom-left`, `top-right`, `top-left` (Standard: `'bottom-right'`).
    - `className`: (string) Zusätzliche CSS-Klassen für den Button (Standard: `'btn btn-primary'`).
    - `icon`: (string) Das Icon-Markup. Skripte, Event-Handler-Attribute, `javascript:`-URLs und eingebettete Elemente werden entfernt (Standard: SVG-Pfeil nach oben).
    - `ariaLabel`: (string) Das aria-label des Buttons (Standard: `'Scroll to top'`).
    - `zIndex`: (string) Der z-index des Buttons (Standard: `'1000'`).

## Beitragen

Beiträge sind willkommen! Wenn Sie etwas beitragen möchten, forken Sie bitte das Repository und senden Sie einen Pull-Request mit Ihren Änderungen oder Verbesserungen. Wir suchen Beiträge in den folgenden Bereichen:

- Fehlerbehebungen (Bug fixes)
- Funktionserweiterungen
- Dokumentationsverbesserungen

Bevor Sie Ihren Pull-Request einreichen, stellen Sie bitte sicher, dass Ihre Änderungen gut dokumentiert sind und dem bestehenden Codestil des Projekts entsprechen.

## Lizenz

AvalynxScrollToTop ist quelloffene Software, die unter der [MIT-Lizenz](LICENSE) lizenziert ist.

## Kontakt

Wenn Sie Fragen, Funktionswünsche oder Probleme haben, eröffnen Sie bitte ein Issue in unserem [GitHub-Repository](https://github.com/avalynx/avalynx-scrolltotop/issues) oder reichen Sie einen Pull-Request ein.

Vielen Dank, dass Sie AvalynxScrollToTop für Ihr Projekt in Betracht ziehen!
