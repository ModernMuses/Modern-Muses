# my-app

A modern Next.js + TypeScript + Tailwind CSS (App Router) starter with ESLint and Prettier.

## Requirements
- Node.js 18+ (Node 20+ recommended)
- npm (bundled with Node)

## Getting Started

Install dependencies and start the dev server:

```bash
npm install
npm run dev
```

Then open `http://localhost:3000` in your browser.

## Scripts
- `npm run dev`: Start the Next.js dev server
- `npm run build`: Build the production bundle
- `npm run start`: Start the production server
- `npm run lint`: Run ESLint
- `npm run format`: Format with Prettier
- `npm run format:check`: Check formatting

## Project Structure
- `src/app`: App Router routes (`/` and `/about`)
- `src/components`: Reusable UI components (`Navbar`, `Footer`)
- `src/app/layout.tsx`: Global layout with SEO and shared UI
- `src/app/globals.css`: Tailwind v4 styles and CSS variables

## SEO
- Base `metadata` configured in `src/app/layout.tsx` for title, description, and favicon.

## Deploy
### Vercel (recommended)
1. Push this repo to GitHub/GitLab/Bitbucket.
2. Create a new project on Vercel and import the repo.
3. Framework preset: Next.js. Build command: `next build`. Output: default.

### Other platforms
- Any Node host that can run `next start` after `next build` works.

## Customization
- Update branding, colors, and copy in `src/app/page.tsx`, `src/app/about/page.tsx`, and `src/app/globals.css`.
- Adjust SEO in `src/app/layout.tsx`.
