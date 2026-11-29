# Shreya V Holla – Portfolio

Personal portfolio built with [Astro](https://astro.build), deployed on Vercel.

## Commands

| Command           | Action                                  |
| :---------------- | :-------------------------------------- |
| `npm install`     | Install dependencies                    |
| `npm run dev`     | Dev server at `localhost:4321`          |
| `npm run build`   | Build the static site to `./dist/`      |
| `npm run preview` | Preview the production build            |

## Editing content

- **Profile, skills, experience, awards:** `src/data/profile.ts`
- **Case studies:** one Markdown file per project in `src/content/work/`
- **Résumé download:** drop `resume.pdf` into `public/` and the About page shows a download button

## Adding a case study

1. Copy `src/content/work/_template.md` to `src/content/work/<slug>.md` (files starting with `_` are ignored).
2. Fill in the frontmatter (`kind`, `status`, `stack`, `outcome`, `links`, `order`, `featured`).
3. Write the sections: Context, Architecture, System design, Key decisions, Testing & delivery, Results.
   Use a ```` ```text ```` block for simple diagrams, or put images in `public/work/<slug>/` and reference them as `/work/<slug>/diagram.png`.
4. Set `draft: false` to publish. `featured: true` shows it on the home page.

The page appears at `/work/<slug>`.

Search for `TODO (Shreya)` to find content that still needs real details.
