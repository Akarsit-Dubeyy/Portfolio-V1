# Akarsit Dubey — Portfolio (`akarsit.dev`)

Personal portfolio built with pure **HTML, CSS, and Vanilla JavaScript** for [`github.com/Akarsit-Dubeyy`](https://github.com/Akarsit-Dubeyy).

## What's Inside
- **Live GitHub Sync** — pulls your latest profile info and any newly pushed public repos automatically via the GitHub API (with an instant offline fallback).
- **30 Days of C Tracker** — clickable Day 01–30 grid inspecting your real files from `30-Days-Of-C`.
- **Interactive Lab** — runnable browser-native ports of your C programs (`armstrong-range.c`, `decimal-to-binary.c`, `prime-range.c`, `recursive-gcd.c`, `recursive-palindrome.c`) paired with the actual C source snippets.
- **Command Palette (`Ctrl+K`)** — built-in mini shell supporting `whoami`, `repos`, `day 1..5`, `lab`, `theme`, `github`, `help`, and `clear`.
- **Dark / Light Theme** — persisted in `localStorage`, plus responsive layout and reduced-motion support.

## Run Locally
Double-click `index.html`, or run a quick local server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Customize Your Projects
1. **Add new projects** in `BASE_PROJECTS` inside [`script.js`](./script.js) (new public GitHub repos also appear automatically).
2. **Update 30 Days of C** by appending new entries to `DAYS_DATA` inside [`script.js`](./script.js).
3. **Update colors/fonts** via the CSS variables at the top of [`styles.css`](./styles.css).

## Host Free on GitHub Pages
1. Create a public repo named **`Akarsit-Dubeyy.github.io`**.
2. Push `index.html`, `styles.css`, `script.js`, and `README.md` to the `main` branch.
3. In **Settings → Pages**, ensure source is set to **`main` / `(root)`**.
4. Your portfolio goes live at `https://akarsit-dubeyy.github.io/`!
