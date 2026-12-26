# Portfolio v1 — Akarsit Dubey

Personal developer portfolio showcasing computer science fundamentals (**C, DSA, recursion, and OS**) alongside **AI-assisted web development workflows**, built with zero frameworks using pure **HTML5, CSS3, and Vanilla JavaScript**.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-portfolio--v1-c4f042?style=flat-square&logo=cloudflare&logoColor=white)](https://portfolio-v1.akarsit-dubey.workers.dev/)
[![GitHub](https://img.shields.io/badge/GitHub-Akarsit--Dubeyy-181717?style=flat-square&logo=github)](https://github.com/Akarsit-Dubeyy)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](./LICENSE)
[![Hosting: Cloudflare](https://img.shields.io/badge/Hosting-Cloudflare-F38020?style=flat-square&logo=cloudflare&logoColor=white)](https://portfolio-v1.akarsit-dubey.workers.dev/)

**Live Site:** [portfolio-v1.akarsit-dubey.workers.dev](https://portfolio-v1.akarsit-dubey.workers.dev/)

> **Version note:** This is `v1` of my portfolio, intentionally kept versioned as a snapshot of my early learning and engineering journey.

---

## Overview

Designed to stay fast, lightweight, and easy to inspect — no build tools, no external JS dependencies, and no exposed secrets. Every algorithm snippet displayed in the interactive lab matches the exact C source files in [`30-Days-Of-C`](https://github.com/Akarsit-Dubeyy/30-Days-Of-C).

## AI-Assisted Workflow

- **Core Logic First** — Solve C and DSA problems independently (`30-Days-Of-C`) to build genuine programming fundamentals.
- **Faster Iteration** — Leverage AI tools for UI prototyping, refactoring, debugging, and clear technical documentation.
- **Review & Verify** — Validate every output against real source files, keep code dependency-free, and ship clean commits.

## Key Features

- **Live GitHub Sync** — Fetches public profile stats and newly pushed repositories from GitHub's unauthenticated REST API, with an instant offline fallback.
- **30 Days of C Tracker** — Interactive Day 01–30 grid linking directly to each completed folder and `.c` file on GitHub.
- **Interactive Algorithm Lab** — Browser-native JavaScript ports of my actual C programs (`armstrong-range.c`, `decimal-to-binary.c`, `binary-to-decimal.c`, `prime-range.c`, `recursive-gcd.c`, `recursive-lcm.c`, and `recursive-palindrome.c`), displayed side by side with the original C code.
- **Command Palette (`Ctrl+K`)** — Keyboard-accessible mini shell supporting `whoami`, `repos`, `day 1..6+`, `lab`, `theme`, `github`, `help`, and `clear`.
- **Responsive & Accessible** — Dark/light theme toggle persisted in `localStorage`, mobile navigation drawer, semantic HTML, and `prefers-reduced-motion` support.

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| Markup | HTML5 |
| Styling | CSS3 (Custom Properties, Grid, Flexbox) |
| Logic | Vanilla JavaScript (ES6+, Canvas API, IntersectionObserver) |
| Data | GitHub Public REST API (read-only, no API key required) |
| Deployment | Cloudflare Workers (Static Assets) |

## Project Structure

```text
Portfolio-V1/
├── index.html
├── styles.css
├── script.js
├── .gitignore
├── LICENSE
└── README.md
```

## Run Locally

```bash
git clone https://github.com/Akarsit-Dubeyy/Portfolio-V1.git
cd Portfolio-V1
```

Open `index.html` in a browser, or start a quick local server:

```bash
python -m http.server 8000
```

## Deployment

Deployed via **Cloudflare Workers (Static Assets)** directly from the `main` branch of `Portfolio-V1`:
- **Live URL:** [`https://portfolio-v1.akarsit-dubey.workers.dev/`](https://portfolio-v1.akarsit-dubey.workers.dev/)
- **Build Command:** None (static site)
- **Auto-Deploy:** Updates automatically on every push to `main`

## Security & Privacy

This repository contains zero API keys, tokens, credentials, or private personal data. Only public GitHub profile details and unauthenticated public endpoints are used.

## Contact

- **GitHub:** [@Akarsit-Dubeyy](https://github.com/Akarsit-Dubeyy)
- **Location:** Uttar Pradesh, India

## License

Released under the [MIT License](./LICENSE) &copy; 2026 Akarsit Dubey.
