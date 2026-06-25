# EL — 360° Advertising Agency Website

Next.js 14 (App Router) + TypeScript. Black & gold brand.

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
```

## Build for production
```bash
npm run build
npm start
```

## Deploy
Push to GitHub and import into **Vercel** — zero config. Or `npm run build` and host the output anywhere that runs Node.

## Where to edit things

| What | File |
|------|------|
| Phone number, email, LinkedIn & Instagram links | `src/lib/site.ts` |
| Services / departments | `src/lib/services.ts` |
| Team & open job roles | `src/lib/services.ts` |
| Blog posts (content) | `src/lib/posts.ts` |
| Colours, fonts, all styling | `src/app/globals.css` (`:root` variables at top) |

### Social links
Currently placeholders (`#`) in `src/lib/site.ts`. Replace with your real LinkedIn and Instagram URLs.

### Pages
- `/`            Home
- `/what-we-do`  All 9 service departments
- `/about`       Story + team structure
- `/blog`        Journal index (7 detailed posts)
- `/blog/[slug]` Individual article (auto-generated per post)
- `/become-el`   Careers + application form

## Moving the blog to a CMS later (Sanity / Contentful)
The whole site reads blog content through two functions in `src/lib/posts.ts`:
`getAllPosts()` and `getPost(slug)`. To switch to a CMS, keep those function
names and signatures, and replace their bodies with a fetch to your CMS.
No page component needs to change. The content "blocks" model (p / h2 / h3 /
ul / ol / quote) maps cleanly onto Sanity Portable Text or Contentful Rich Text.

## Note on the logo
The "El." logo is set in live type (Cormorant Garamond italic). To use your
exact PNG instead, drop it in `/public` and swap the `.logo` markup in
`src/components/Header.tsx` and `src/components/Footer.tsx` for an `<img>`.
