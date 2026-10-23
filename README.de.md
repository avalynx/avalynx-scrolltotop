# AvalynxScrollToTop

[![npm version](https://img.shields.io/npm/v/avalynx-scrolltotop)](https://www.npmjs.com/package/avalynx-scrolltotop)
[![npm downloads](https://img.shields.io/npm/dt/avalynx-scrolltotop)](https://www.npmjs.com/package/avalynx-scrolltotop)
[![jsDelivr](https://img.shields.io/jsdelivr/npm/hm/avalynx-scrolltotop)](https://www.jsdelivr.com/package/npm/avalynx-scrolltotop)
[![License](https://img.shields.io/npm/l/avalynx-scrolltotop)](LICENSE)
[![GitHub stars](https://img.shields.io/github/stars/avalynx/avalynx-scrolltotop?style=flat&logo=github)](https://github.com/avalynx/avalynx-scrolltotop)

AvalynxScrollToTop ist eine einfache, leichtgewichtige und anpassbare Scroll-to-top-Button-Komponente. Sie wurde für die Verwendung mit Bootstrap Version 5.3 oder höher entwickelt und benötigt keine Framework-Abhängigkeiten.

## Funktionen

- **Anpassbar**: Ändern Sie Position, Symbol, Stile und mehr.
- **Sanftes Scrollen**: Integrierte Unterstützung für sanftes Scrollverhalten (Smooth Scroll).
- **Container-Unterstützung**: Kann an den Body oder einen beliebigen scrollbaren Container angehängt werden.
- **Bootstrap-Integration**: Entwickelt für die nahtlose Zusammenarbeit mit Bootstrap 5.3+.
- **Leichtgewichtig**: Minimaler Platzbedarf und keine Abhängigkeiten (außer Bootstrap für das Styling).

## Beispiele

Hier ist eine Übersicht über verschiedene Anwendungsfälle für AvalynxScrollToTop:

* [Übersicht](https://avalynx-scrolltotop.jbs-newmedia.de/examples/index.html)
* [Einfacher ScrollToTop](https://avalynx-scrolltotop.jbs-newmedia.de/examples/simple-scrolltotop.html)
* [ScrollToTop mit Optionen](https://avalynx-scrolltotop.jbs-newmedia.de/examples/scrolltotop-with-options.html)
* [ScrollToTop im Container](https://avalynx-scrolltotop.jbs-newmedia.de/examples/scrolltotop-in-container.html)
* [ScrollToTop in jeder Position](https://avalynx-scrolltotop.jbs-newmedia.de/examples/scrolltotop-every-position.html)
* [ScrollToTop Theme](https://avalynx-scrolltotop.jbs-newmedia.de/examples/scrolltotop-theme.html)

## Installation

Um AvalynxScrollToTop in Ihrem Projekt zu verwenden, können Sie es direkt in Ihre HTML-Datei einbinden. Stellen Sie sicher, dass Sie Bootstrap 5.3 oder höher in Ihrem Projekt eingebunden haben.

Zuerst Bootstrap einbinden:

```html
<!-- Bootstrap -->
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3/dist/css/bootstrap.min.css" rel="stylesheet">
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3/dist/js/bootstrap.bundle.min.js"></script>
```

Dann AvalynxScrollToTop einbinden:

```html
<!-- AvalynxScrollToTop -->
<link href="pfad/zu/avalynx-scrolltotop.css" rel="stylesheet">
<script src="pfad/zu/avalynx-scrolltotop.js"></script>
```

Ersetzen Sie `pfad/zu/` durch den tatsächlichen Pfad zur Datei in Ihrem Projekt.

## Installation über jsDelivr

```html
<link href="https://cdn.jsdelivr.net/npm/avalynx-scrolltotop@1.0.0/dist/css/avalynx-scrolltotop.css" rel="stylesheet">
<script src="https://cdn.jsdelivr.net/npm/avalynx-scrolltotop@1.0.0/dist/js/avalynx-scrolltotop.js"></script>
```

## Installation über NPM

```bash
npm install avalynx-scrolltotop
```

Nach der Installation können Sie AvalynxScrollToTop in Ihre JavaScript-Datei importieren:

```javascript
import { AvalynxScrollToTop } from 'avalynx-scrolltotop';
```

## Verwendung

Um einen Scroll-to-top-Button zu erstellen, instanziieren Sie einfach ein neues `AvalynxScrollToTop`-Objekt:

```javascript
new AvalynxScrollToTop();
```

Mit benutzerdefinierten Optionen:

```javascript
new AvalynxScrollToTop('body', {
    scrollTrigger: 200,
    position: 'bottom-right',
    className: 'btn btn-dark shadow-sm',
    smoothScroll: true
});
```

Für einen spezifischen Container:

```javascript
new AvalynxScrollToTop('#mein-scrollbarer-container', {
    scrollTrigger: 50,
    position: 'bottom-right'
});
```

## Optionen

AvalynxScrollToTop ermöglicht die folgenden Optionen zur Anpassung:

- `selector`: (string) Der CSS-Selektor für das Container-Element (Standard: `'body'`).
- `options`: (object)
    - `scrollTrigger`: (number) Die Scroll-Position (in Pixeln), die die Sichtbarkeit des Buttons auslöst (Standard: `100`).
    - `smoothScroll`: (boolean) Ob das Zurückscrollen nach oben sanft erfolgen soll (Standard: `true`).
    - `position`: (string) Die Position des Buttons (`'bottom-right'`, `'bottom-left'`, `'top-right'`, `'top-left'`) (Standard: `'bottom-right'`).
    - `className`: (string) Zusätzliche CSS-Klassen für den Button (Standard: `'btn btn-primary'`).
    - `icon`: (string) Das im Button anzuzeigende Symbol als HTML-String (Standard: SVG arrow-up).
    - `ariaLabel`: (string) Das aria-label für den Button (Standard: `'Scroll to top'`).
    - `zIndex`: (string) Der z-index des Scroll-to-top-Buttons (Standard: `'1000'`).

## Mitwirken

Beiträge sind willkommen! Wenn Sie beitragen möchten, forken Sie bitte das Repository und senden Sie einen Pull-Request.

## Lizenz

AvalynxScrollToTop ist Open-Source-Software, die unter der [MIT-Lizenz](LICENSE) lizenziert ist.
