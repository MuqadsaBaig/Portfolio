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

The initial admin account is created once from `ADMIN_EMAIL` and `ADMIN_PASSWORD` when the API first connects to an empty database. Rotating the environment variable later does not change the stored password hash.

## Customizing portfolio content

- Identity, navigation, contact information, experience, education, and social-link availability: `apps/web/src/app/data/site.config.ts`
- Projects and grouped technical skills: `apps/web/src/app/data/portfolio.data.ts`
- Design tokens, responsive rules, and the animation system: `apps/web/src/styles.css`
- Frontend API endpoint: `apps/web/public/config.js` locally and the `API_URL` build variable in production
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

Contact submissions are validated by Angular and NestJS, then stored in PostgreSQL before email delivery is attempted. A notification failure is logged without losing the submitted message. Image uploads accept JPG, PNG, WebP, or AVIF files up to 5 MB. Local development uses `uploads/`; production uploads require the three `CLOUDINARY_*` variables and otherwise fail safely instead of writing to ephemeral storage.

If the API is unavailable, the contact form shows a direct-email fallback instead of reporting a false success. Admin project uploads are authenticated and automatically populate the project image URL field.

LinkedIn and GitHub URLs were not supplied in the résumé, so the UI explicitly marks them as unavailable instead of inventing profile links.

## Production deployment (Render + Neon)

The repository includes `render.yaml`, which provisions a free Render web service for the API and a free static site for Angular. It wires the generated Render URLs into CORS and the frontend build, enables a health check at `/api/health`, and applies static-site security headers and the Angular route fallback.

1. Create a Neon project and copy its pooled PostgreSQL connection URL.
2. In Render, choose **New → Blueprint**, connect this repository, and select `render.yaml`.
3. When prompted, enter `DATABASE_URL`, `ADMIN_EMAIL`, and a strong `ADMIN_PASSWORD`. Render generates `JWT_SECRET`.
4. After the first deployment, optionally add SMTP and Cloudinary variables from `.env.example` to the API service.

The API binds to Render's `PORT` on `0.0.0.0`. Reviewed TypeORM migrations run automatically at startup; schema synchronization remains disabled in every environment. The frontend's generated `config.js` receives the API's public Render URL without committing deployment-specific values.

Render blocks SMTP ports 25, 465, and 587 on free web services. For email notifications, use an SMTP provider that supports port 2525, such as Brevo, with `SMTP_SECURE=false`. Messages remain available in the admin dashboard even when SMTP is omitted or temporarily unavailable.

For persistent production uploads, configure `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET`. Existing images compiled into `apps/web/public/assets` do not require Cloudinary.

## Resume

The downloadable source résumé is served from `apps/web/public/assets/Muqadsa_Nawaz_Resume.pdf`.
