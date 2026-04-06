# JSONer

JSONer is a small static JSON toolkit and Chrome extension for formatting, validating, minifying, escaping, and diffing JSON locally in the browser.

## Status

This repository is now in **archived / maintenance mode**.

- No active feature development is planned.
- The project remains available as a reference implementation and a usable static tool.
- This archive snapshot removes the bundled analytics scripts that previously existed in the website code.

## Links

- Website: https://jsoner.dev
- GitHub repository: https://github.com/yudawdev/jsoner-toolkit
- Issues: https://github.com/yudawdev/jsoner-toolkit/issues
- Chrome extension: https://chromewebstore.google.com/detail/jsoner-json-toolkit/pdahnlmnmkiggkclhmfbnnlmonakofom

## Screenshot

![JSONer interface](docs/assets/jsoner-app-screenshot.png)

## Features

- Format and beautify JSON
- Minify JSON
- Escape and unescape JSON strings
- Real-time validation
- Collapsible tree view
- JSON diff / compare
- Local history
- English and Chinese UI

## Privacy

- JSON input is processed locally in the browser.
- This repository snapshot does not include website analytics or tracking scripts.
- The website may still request static assets from third-party CDNs such as Google Fonts or Tailwind CDN when opened online.
- The Chrome extension stores preferences and local history in browser storage only.

## Project Layout

```text
jsoner-toolkit/
├── README.md
├── LICENSE
├── docs/plans/
├── extension/
│   ├── manifest.json
│   ├── background.js
│   ├── content.js
│   ├── content.css
│   └── _locales/
└── web/
    ├── index.html
    ├── privacy.html
    ├── app.js
    ├── favicon.svg
    ├── logo-light.png
    ├── logo-dark.png
    ├── site.webmanifest
    ├── robots.txt
    └── sitemap.xml
```

## Local Development

This is a static frontend project with no build step.

```bash
python -m http.server 8000
```

Then open `http://localhost:8000/web/`.

## Archive Notes

The project is preserved as:

- a lightweight offline JSON utility
- an example of a small static developer tool
- a reference for a Manifest V3 browser extension that injects a JSON panel on demand

## License

Released under the MIT License. See [LICENSE](LICENSE).
