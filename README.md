# Jayvon Portfolio (new)

Next.js 16 · React 19 · Tailwind 4 · Framer Motion

## Run
```bash
npm install
cp .env.example .env.local   # fill in your keys
npm run dev
```

## Before it looks complete
Copy your old `public/` images (project screenshots, `von-pics.png`, `Logo.svg`, `hero`, gallery photos) into this project's `public/` folder.
Logos already live in `public/logos/`.

## Where to edit things (you rarely touch components)
| To change...            | Edit this file         |
|-------------------------|------------------------|
| Name, email, socials    | `data/site.ts`         |
| Add a project           | `data/projects.ts`     |
| Add a hobby project     | `data/hobby.ts`        |
| Skills and levels       | `data/skills.ts`       |
| Services                | `data/services.ts`     |
| Tools / logos           | `data/stack.ts` + `public/logos/` |
| Work + education story  | `data/journey.ts`      |
| Typing words in hero    | `WORDS` in `components/home/Hero.tsx` |

## Deploy
Push to GitHub, import in Vercel, add the env vars from `.env.example`.
