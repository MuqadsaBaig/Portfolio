# Muqadsa Nawaz — Full Stack Developer Portfolio

A production-oriented Angular + NestJS portfolio built from the supplied résumé. The public experience uses verified local content so it remains complete even when the API is offline; the admin and contact workflows use the NestJS API and PostgreSQL.

## Architecture

```text
Browser
  ├─ Angular public portfolio
  │    ├─ filtered projects and case studies
  │    ├─ responsive navigation and accessible motion
  │    └─ validated contact form
  └─ Angular admin dashboard
       └─ JWT bearer token
             ↓
         NestJS API (Fastify)
          ├─ Auth + RBAC guards
          ├─ Project and structured-content CRUD
          ├─ Contact messages
          └─ Validated image upload
             ↓
         PostgreSQL / TypeORM
```

The public architecture diagrams are intentionally high-level. No private client code, confidential screenshots, internal endpoints, or unsupported outcome metrics are included.

## Repository layout

```text
apps/web       Angular standalone application
apps/api       NestJS REST API and Swagger docs
packages/shared Shared enums and TypeScript contracts
uploads        Local development upload storage
```

## Prerequisites

- Node.js 20.19 or newer
- npm 10 or newer
- Docker with Compose, or an existing PostgreSQL database

## Local setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env` and replace `JWT_SECRET` and `ADMIN_PASSWORD`. Never commit the real file.

3. Start PostgreSQL:

   ```bash
   docker compose up -d postgres
   ```

4. Start the Angular and NestJS development servers:

   ```bash
   npm run dev
   ```

   Or start PostgreSQL and both applications together:

   ```bash
   npm run dev:full
   ```

5. Open:

   - Portfolio: `http://localhost:4200`
   - Admin: `http://localhost:4200/admin/login`
   - Swagger/OpenAPI: `http://localhost:3000/api/docs`

The initial admin account is created once from `ADMIN_EMAIL` and `ADMIN_PASSWORD` when the API first connects to an empty database. Change or remove bootstrap credentials after provisioning a deployed environment.

## Customizing portfolio content

- Identity, navigation, contact information, experience, education, and social-link availability: `apps/web/src/app/data/site.config.ts`
- Projects and grouped technical skills: `apps/web/src/app/data/portfolio.data.ts`
- Design tokens, responsive rules, and the animation system: `apps/web/src/styles.css`
- Frontend API endpoint: `apps/web/src/environments/environment.ts`
- Downloadable résumé: `apps/web/public/assets/Muqadsa_Nawaz_Resume.pdf`

Missing LinkedIn and GitHub URLs are rendered as unavailable labels rather than dead links. Add authorized profile URLs to `SITE_CONFIG.social` before converting those labels into anchors.

The motion system uses GSAP ScrollTrigger through small Angular directives for reveal, parallax, tilt, and magnetic interactions. Components clean up timelines and pointer listeners when destroyed, and touch or `prefers-reduced-motion` environments receive the static experience. Space Grotesk and Inter variable-font subsets are stored locally under `apps/web/public/assets/fonts`.

## Quality checks

```bash
npm run typecheck
npm run build
npm test
```

## Content and routes

- `/` — portfolio, experience, education, contact
- `/projects/:slug` — project case studies
- `/admin/login` — protected admin authentication
- `/admin` — project, profile, skills, experience, education, and article management
- `/api/projects` and `/api/content` — published public data
- `/api/admin/*` — JWT + admin-role protected management endpoints

The public site currently reads its verified résumé content from `apps/web/src/app/data/portfolio.data.ts`. Admin-managed records are stored separately and exposed through the API. A future content migration can swap the public data provider to `/api/projects` and `/api/content` without changing presentation components.

## Contact and uploads

Contact submissions are validated by Angular and NestJS, then stored in PostgreSQL. Image uploads accept JPG, PNG, WebP, or AVIF files up to 5 MB. For production, replace local upload storage with managed object storage and add email delivery or a queue if notifications are required.

If the API is unavailable, the contact form shows a direct-email fallback instead of reporting a false success. Admin project uploads are authenticated and automatically populate the project image URL field.

LinkedIn and GitHub URLs were not supplied in the résumé, so the UI explicitly marks them as unavailable instead of inventing profile links.

## Production deployment

Build all workspaces with `npm run build`. Deploy `apps/web/dist/web/browser` to a static host and route unknown paths to `index.html`. Run `apps/api/dist/main.js` on a Node.js host with PostgreSQL, HTTPS, a restricted `CORS_ORIGIN`, a strong `JWT_SECRET`, and persistent object storage for uploads. The API uses NestJS with the Fastify adapter and its native security, multipart, and static-file plugins. Set `apps/web/src/environments/environment.ts` to the deployed API URL as part of the environment-specific build pipeline.

TypeORM schema synchronization is disabled when `NODE_ENV=production`; add reviewed migrations before the first production API rollout. Place the API behind a reverse proxy with rate limiting for `/api/auth/login`, `/api/contact`, and `/api/admin/uploads`.

## Resume

The downloadable source résumé is served from `apps/web/public/assets/Muqadsa_Nawaz_Resume.pdf`.
