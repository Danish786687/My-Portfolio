# Danish Khan — Personal Portfolio

Next.js App Router portfolio built with TypeScript, SCSS, GSAP, Lenis, Motion, Anime.js, and a dynamically loaded Three.js/GLSL ambient field.

## Run locally

Install dependencies with `pnpm install`, then start the development server with `pnpm dev` and open `http://localhost:3000`.

Set `NEXT_PUBLIC_SITE_URL` to the deployed site URL before publishing so metadata, structured data, `robots.txt`, and `sitemap.xml` use the correct canonical host. The site defaults to localhost during development.

## Deploy to Vercel

From this project directory, run `npx vercel` and follow the prompts to sign in and create/link the Vercel project. This creates a preview deployment. When you are ready to publish it as the production deployment, run `npx vercel --prod`. Set `NEXT_PUBLIC_SITE_URL` in the Vercel project settings to the stable production URL, then redeploy so metadata and sitemap URLs use that host.

## Assets

The selected portrait and two supporting photos are in `public/images/`. Replace or remove them there if you want different photos.
