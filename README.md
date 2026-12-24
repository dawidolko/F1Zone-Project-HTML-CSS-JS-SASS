<p align="center">
  <a href="https://f1.dawidolko.pl/"><img src="docs/readme/banner.webp" alt="F1 Zone: frontend. A demo poster shop without a framework" width="100%"></a>
</p>

# F1 Zone

> **A poster shop without a framework** — plain HTML, SCSS and vanilla JavaScript, with a cart that persists in the browser

**F1 Zone** is an unofficial demo poster shop for race fans. Nothing is for sale, and it is not affiliated with Formula 1, the FIA or any team. It lists car, circuit, helmet and detail posters made from real race photography found on Wikimedia Commons under free licences, around a Monaco action shot in the hero. The catalogue lives in a JavaScript data file, a modal opens any poster full size, and the cart keeps its contents in `localStorage`, so closing the tab does not empty it.

There is no framework and no build step beyond compiling SCSS. Every behaviour — the modal, the cart, the totals in the navigation, the "already in your cart" message — is a few dozen lines of vanilla JavaScript, which is the point of the exercise.

![HTML5](https://img.shields.io/badge/HTML5-semantic-E34F26?logo=html5&logoColor=white)
![Sass](https://img.shields.io/badge/Sass-SCSS-CC6699?logo=sass&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)
![Images](https://img.shields.io/badge/Images-AVIF%20%2B%20WebP-0A84FF)
![License](https://img.shields.io/badge/License-MIT-green)

**[Live site](https://f1.dawidolko.pl/)** · [Screenshots](#screenshots) · [Getting started](#getting-started)

## Features

- **A cart that survives the tab**: items are mirrored into `localStorage` on every change, with quantity, unit price and a running total recomputed on load.
- **Duplicate protection with feedback**: adding something already in the basket shows a message instead of silently doing nothing or adding it twice.
- **The catalogue is data**: `js/data.js` holds every poster with its id, price, stock, category, brand, code and alt text. Adding a product means adding an object.
- **A product modal built by hand**: `js/modal.js` renders the detail view from the same data, so the listing and the modal can never disagree.
- **Live totals in the navigation**: quantity and value update in the header as the cart changes, without a page reload.
- **Modern image formats**: the hero ships as AVIF with a WebP fallback and separate desktop and phone crops, and posters ship as WebP at two sizes, one for the grid and one for the product view.
- **Photos with clear rights**: every photo comes from Wikimedia Commons under CC0, CC BY or CC BY-SA, checked on its file page. A credits page on the site and [CREDITS.md](CREDITS.md) name the author, source, licence and changes for each one.
- **SCSS split by concern**: colours, sizes, mixins, reset and one partial per breakpoint, compiled into a single stylesheet.
- **Alt text written per product**: it lives in the data file next to the image path, so it cannot be forgotten when a poster is added.

## Design

The hero is a single action shot: a silver car panned at speed through a Monaco corner, with the headline over the blurred hotel behind it and a soft dark gradient to keep the text readable. Phones get their own crop with the whole car under the text.

The catalogue is shown the way a real print shop shows it: each photo sits in a thin black frame with a white mat on a warm grey wall, landscape for cars and circuits and square for helmets and close-ups, so every category keeps one shape. All photos went through the same light grade, a touch of contrast and warmth and nothing heavier, so pictures from different photographers read as one set. Oswald carries the headlines, Roboto the text, and red stays the one accent colour.

## Screenshots

<p align="center">
  <img src="docs/readme/desktop.webp" alt="F1 Zone on a desktop screen" width="74%">
  <img src="docs/readme/mobile.webp" alt="F1 Zone on a phone" width="22%">
</p>

## Demo

<p align="center">
  <img src="docs/readme/demo.webp" alt="F1 Zone: a short scroll through the live site" width="80%">
</p>

## Technology Stack

| Technology      | Role                                                          |
| --------------- | ------------------------------------------------------------- |
| **HTML5**       | Semantic markup across the two pages.                         |
| **SCSS**        | Variables, mixins and per-breakpoint partials.                |
| **JavaScript**  | Cart, modal, totals and rendering — no framework.             |
| **localStorage**| Cart persistence between visits.                              |
| **Font Awesome**| Icon set.                                                     |

## Getting Started

### Prerequisites

- Any static web server (or just a browser)
- Sass, if you intend to change the styles

### 1. Clone the repository

```bash
git clone https://github.com/dawidolko/F1Zone-Project-HTML-CSS-JS-SASS.git
cd F1Zone-Project-HTML-CSS-JS-SASS
```

### 2. Open it

```bash
open index.html          # or serve the directory
python3 -m http.server   # http://localhost:8000
```

### 3. Work on the styles

Edit `css/main.css`, `css/cart.css` and `css/site.css` directly. These are the files the pages load, and they have moved ahead of `sass/`, so running Sass over them would undo later fixes.

## Accessibility

An accessibility panel in the corner of every page changes text size, contrast, font and motion, and remembers the choice on the device. It sits on top of the markup and does not replace accessible markup.

## Project Structure

```
F1Zone-Project-HTML-CSS-JS-SASS/
├── index.html          # catalogue
├── cart.html           # basket and totals
├── credits.html        # photo authors, sources and licences
├── js/
│   ├── data.js         # every poster: price, stock, category, shape, image, alt, photo credit
│   ├── main.js         # rendering and filters
│   ├── modal.js        # the product detail view
│   ├── cart.js         # cart state, localStorage, totals
│   └── footer.js
├── sass/
│   ├── main.scss       # entry point
│   ├── _colors.scss  _sizes.scss  _mixins.scss  _reset.scss
│   ├── _medium.scss  _large.scss   # breakpoints
│   └── cart/           # basket-specific styles
├── css/                # the stylesheets the pages load
├── img/                # hero, posters, collection tiles, wordmark and icons
├── CREDITS.md          # assets, authors and licences
└── robots.txt
```

## Support

If F1 Zone was useful to you, you can support further work through [GitHub Sponsors](https://github.com/sponsors/dawidolko) or [Buy Coffee](https://buycoffee.to/dawidolko).

## Credits

The photos are by Wikimedia Commons authors, among them Steffen Prößdorf, Morio, United Autosports and others, under CC0, CC BY and CC BY-SA licences. Adapted CC BY-SA photos stay under CC BY-SA. The site's [credits page](https://f1.dawidolko.pl/credits.html) and [CREDITS.md](CREDITS.md) list every photo with its author, source, licence and changes. The site uses the Oswald and Roboto fonts and Font Awesome Free icons under the SIL Open Font License.

F1 Zone is an unofficial study project and a demo shop that sells nothing. It is not affiliated with Formula 1, the FIA or any team, and their trademarks belong to their owners.

## License

MIT © [Dawid Olko](https://dawidolko.pl) for the code. The photos keep their own licences, listed in [CREDITS.md](CREDITS.md).

## Author

**Dawid Olko**, Fullstack / AI Developer

[Website](https://dawidolko.pl) · [Portfolio](https://olkodawid.dawidolko.pl) · [CV](https://cv.dawidolko.pl) · [LinkedIn](https://www.linkedin.com/in/dawidolko/) · [GitHub](https://github.com/dawidolko)
