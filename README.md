<div align="center">

<img src="./assets/rustorium.svg" width="128" alt="Rustorium Logo">

# Rustorium

**A Chromium-based browser with experimental tab management in Rust.**

[Website](https://devk1pp.github.io/rustoriumweb/) · [Issues](https://github.com/devk1pp/rustoriumweb/issues)

![Status](https://img.shields.io/badge/Status-In%20Development-E86A33?style=flat-square)
![Platform](https://img.shields.io/badge/Platform-Windows%20x64-0078D4?style=flat-square)
![Hosting](https://img.shields.io/badge/Hosting-GitHub%20Pages-181717?style=flat-square&logo=github)

</div>

---

## About

This repository contains the official website of Rustorium, a Chromium-based browser for Windows exploring Rust-powered tab management.

Rustorium is currently in development.

## Website

![Rustorium Website](./assets/share.png)

- Responsive single-screen design
- Animated copper-inspired backgrounds
- Light and dark themes
- English and Russian localization
- Smooth, lightweight animations
- Reduced motion support
- GitHub Pages compatibility

## Technologies

| Technology | Purpose |
| --- | --- |
| HTML5 | Page structure |
| CSS3 | Styling and responsive layouts |
| JavaScript | Interactions and preferences |
| Anime.js | Animations |
| GitHub Pages | Static hosting |

## Project Structure

```text
rustoriumweb/
├── assets/           # Images, fonts and icons
├── css/              # Stylesheets
├── js/               # JavaScript modules
├── vendor/           # Third-party libraries
├── index.html        # Main landing page
├── 404.html          # Error page
├── config.js         # Website configuration
├── .nojekyll
└── README.md
```

## Local Development

Clone the repository:

```bash
git clone https://github.com/devk1pp/rustoriumweb.git
cd rustoriumweb
```

Start a local HTTP server using Python:

```bash
python -m http.server 8000
```

Open [localhost:8000](http://localhost:8000) in your browser.

No build step is required.

## Configuration

Website links and release information are managed through `config.js`.

```js
window.Rustorium = {
  repositoryUrl: '',
  installerUrl: '',
  portableUrl: '',
  privacyUrl: '',
  licenseUrl: '',
  version: '',
  status: 'development'
}
```

Downloads remain disabled until a published release and valid download URLs are configured.

## Browser Availability

Rustorium is currently in pre-alpha development.

| Platform | Status |
| --- | --- |
| Windows x64 | In development |
| Linux | Not announced |
| macOS | Not announced |

## Third-Party Licenses

- [Anime.js — MIT License](./vendor/Anime-MIT.md)
- [Manrope — SIL Open Font License](./vendor/Manrope-OFL.txt)
- [Familjen Grotesk — SIL Open Font License](./vendor/Familjen-OFL.txt)

## Disclaimer

Rustorium is an independent project and is not affiliated with or endorsed by Google, the Chromium Project or the Rust Foundation.

---

<div align="center">

<img src="./assets/rustorium.svg" width="40" alt="Rustorium">

**Rustorium**

Designed and developed by [devk1pp](https://github.com/devk1pp)

</div>
