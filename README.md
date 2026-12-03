# Muqadsa Nawaz — Full Stack Developer Portfolio

A simple, fast React portfolio built with Vite. The public site keeps the original design, content, projects, images, colors, and animations, with no backend, database, admin panel, or authentication.

## Stack

- React 19
- Vite 7
- React Router
- Plain CSS and local assets
- Static deployment (no server or database)

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Production build

```bash
npm run build
npm run preview
```

The build is written to `dist/`.

## Free deployment

The project is ready for free static hosting with client-side route support.

### GitLab Pages (already configured)

This repo lives on GitLab, so `.gitlab-ci.yml` builds and publishes it automatically.

1. Push to the default branch (`main`).
2. Open **Build → Pipelines** and wait for the `pages` job.
3. The site is published at `https://<namespace>.gitlab.io/<project>/`.

The CI job sets `VITE_BASE_PATH` to the project path automatically, and copies `index.html` to `404.html` so deep links work.

### Render (Blueprint)

1. Push this repository to GitHub.
2. In Render, choose **New → Blueprint**, connect the repository, and select `render.yaml`.
3. Deploy. Every push to the connected branch rebuilds the site automatically.

### Netlify

1. Import the repository in Netlify.
2. Build command: `npm run build`
3. Publish directory: `dist`

`netlify.toml` and `public/_redirects` already configure the SPA fallback.

### Vercel

Import the repository in Vercel. Vite is detected automatically; `vercel.json` handles the SPA fallback.

## Editing content

- Profile, contact details, navigation, experience, and education: `src/data/site.config.js`
- Projects and skill groups: `src/data/portfolio.data.js`
- Global styles, colors, and animations: `src/styles.css`
- Images, fonts, résumé, and favicon assets: `public/`

## Routes

- `/` — portfolio home
- `/projects/:slug` — project case study
- `*` — not found page

## Contact form

The contact form sends messages directly from the browser to the inbox in `src/data/site.config.js` using [FormSubmit](https://formsubmit.co). No backend or database is required.

1. The first submission sends a one-time activation email from FormSubmit to the receiver inbox. Click the activation link once.
2. After activation, every form submission is delivered to that inbox, with the visitor's email set as the reply-to address.

To change the receiver, update `profile.email` in `src/data/site.config.js`.
