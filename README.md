# KONJA POWER — KJ-BESS-125-261L Landing Page

Pure static HTML + Tailwind CSS (CDN) + Vanilla JS landing page for the **125kW / 261kWh Liquid-Cooled C&I BESS Cabinet (`KJ-BESS-125-261L`)**.

## Project Structure

```text
konja-kj-bess-125-261l/
├── index.html
├── README.md
├── assets/
│   ├── logo.png
│   ├── cabinet-front.png
│   ├── cabinet-left.png
│   ├── cabinet-right.png
│   └── case-poland.png
├── css/
│   └── custom.css
└── js/
    ├── languages.js   # 37 language codes, native names, flags, and clean directory URLs
    ├── i18n/
    │   └── en.js      # Decoupled English copy dictionary
    └── app.js         # UI hydration, angle switcher, spec tabs, Formspree AJAX handler
```

## Multi-Language Deployment (37 Languages)
- All 37 language links in the header dropdown point directly to directory URLs without `index.html` (e.g., `https://european-bess.github.io/125Kw-261kWh-cabinet/de`).
- To add another language (e.g., German):
  1. Copy `js/i18n/en.js` to `js/i18n/de.js` and translate values under `window.I18N_DATA.de`.
  2. Create a `de/index.html` (pointing `<html lang="de" data-lang="de">` and loading `../js/i18n/de.js`).

## Formspree Integration
The inquiry form is bound to `https://formspree.io/f/xzegkvpe` via AJAX `POST` with front-end validation, a hidden `_gotcha` honeypot anti-spam field, and inline success/error feedback.

## Local Preview
Simply open `index.html` in any browser, or run:
```bash
python -m http.server 8080
```
