# The Wise Guy KC — Website Redesign Demo

> **Unofficial speculative redesign concept. Not affiliated with The Wise Guy restaurant.**
> This demo site includes a noindex/nofollow robots meta tag and a visible disclaimer.

A modern, mobile-first restaurant homepage demo built with Vite + React + Tailwind CSS v4.

---

## Run Locally

```bash
cd wiseguy-demo
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

---

## Build for Production

```bash
npm run build
```

Output goes to the `dist/` folder.

---

## Deploy to GitHub Pages

### One-time setup

1. **Create a new GitHub repo** — suggested name: `wise-guy-demo`
   - Go to github.com → New repository
   - Name it `wise-guy-demo` (or another name — but see the note below)
   - Set to Public, no README (you already have one)

2. **Check vite.config.js matches your repo name**
   Open `vite.config.js` and confirm:
   ```js
   base: '/wise-guy-demo/',
   ```
   If you named your repo differently, change `/wise-guy-demo/` to `/<your-repo-name>/`.

3. **Initialize git and push**
   Run these commands from inside the `wiseguy-demo/` folder:

   ```bash
   git init
   git add .
   git commit -m "Initial commit: Wise Guy redesign demo"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/wise-guy-demo.git
   git push -u origin main
   ```

4. **Deploy to GitHub Pages**
   ```bash
   npm run deploy
   ```
   This runs `npm run build` then pushes the `dist/` folder to the `gh-pages` branch automatically.

5. **Enable GitHub Pages in repo settings**
   - Go to your repo on GitHub → Settings → Pages
   - Source: **Deploy from a branch**
   - Branch: **gh-pages** / root
   - Click Save

6. **Your live URL will be:**
   ```
   https://YOUR-USERNAME.github.io/wise-guy-demo/
   ```

### Future updates

Every time you want to publish changes:

```bash
npm run deploy
```

That's it — it rebuilds and pushes automatically.

---

## Before Going Live — Client Approval Checklist

### Photos / Media (all placeholder blocks need real images)
- [ ] Hero section full-bleed photo or video (`src/components/Hero.jsx`)
- [ ] "Pizza & Italian Classics" card photo (`src/components/Experience.jsx`)
- [ ] "Cocktails & Martinis" card photo (`src/components/Experience.jsx`)
- [ ] "Crossroads Night Out" ambiance photo (`src/components/Experience.jsx`)
- [ ] Private events / dining room photo (`src/components/PrivateEvents.jsx`)
- [ ] 3x gallery photos or videos (`src/components/InstagramSection.jsx`)
- [ ] Replace map placeholder with embedded Google Map (`src/components/LocationHours.jsx`)

### Links (verify before publishing)
- [ ] Resy reservation link — currently `https://resy.com/cities/kan/venues/the-wise-guy`
- [ ] Toast carryout link — currently `https://www.toasttab.com/the-wise-guy/v3`
- [ ] Menu deep links — update to confirmed LingoEats/Toast menu URLs
- [ ] Private events CTA — currently `mailto:info@thewiseguykc.com` (replace with form URL if one exists)
- [ ] Instagram — currently `https://www.instagram.com/thewiseguykc/`

### Content
- [ ] Happy hour pricing/deals — currently generic copy; replace with actual specials
- [ ] Happy hour hours — confirm with restaurant before publishing
- [ ] Hours of operation — sourced from thewiseguykc.com; verify before launch
- [ ] Remove demo disclaimer banner from Footer once approved and live

### Legal / Sign-off
- [ ] Restaurant has approved use of name, address, branding
- [ ] All photos are approved and rights-cleared
- [ ] Demo disclaimer removed from footer before official launch

---

## Tech Stack

| Tool | Purpose |
|---|---|
| [Vite](https://vitejs.dev/) | Build tool |
| [React](https://react.dev/) | UI components |
| [Tailwind CSS v4](https://tailwindcss.com/) | Styling |
| [gh-pages](https://github.com/tschaub/gh-pages) | GitHub Pages deploy |

**No backend. No database. No payments. No auth.**
All reservation, ordering, and menu links route to existing third-party services (Resy, Toast).
