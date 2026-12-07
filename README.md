# infinalab.github.io

Personal homepage of Xiaotao Feng: work, experience, research, CV and writing.
Static site built with [Astro](https://astro.build/), deployed to GitHub Pages at <https://infinalab.github.io/>.

The four project sites (`/clv/`, `/data-engineer/`, `/game-theory/`, `/ocean-explorer/`) are separate repositories.
This site only links to them and defines no routes with those names.

## Run locally

Requires Node.js 22.23.4 or newer (`.nvmrc` pins 24 for CI).

```
npm install
npm run dev        # http://localhost:4321, drafts are visible here
npm run build      # type-check + static build into dist/
npm run preview    # serve dist/
```

## Where things live

```
src/data/site.ts           name, links, optional email / headshot / CV PDF
src/data/experience.ts     roles, education, technical focus, languages
src/data/projects.ts       project cards: URL, text, screenshot
src/data/publications.ts   selected publications
src/content/blog/          posts (Markdown or MDX)
src/content.config.ts      post front-matter schema
src/pages/                 index, cv, blog, 404, rss.xml
src/components, layouts    SiteHeader, SiteFooter, ProjectCard, ExperienceEntry, PublicationEntry, PostLayout
src/styles/global.css      all styling, including dark mode and the CV print style
templates/post-template.md front-matter template for a new post
```

## Editing guide

### Publish a post

1. Copy `templates/post-template.md` to `src/content/blog/shuffle-notes.md`. The file name is the URL: `/blog/shuffle-notes/`.
2. Fill in the front matter:

   ```yaml
   ---
   title: "Notes on shuffle"
   description: "What a shuffle costs and when it can be avoided."
   publishedAt: 2027-01-15
   tags: ["spark", "data-systems"]
   draft: false
   language: en        # or zh
   ---
   ```

3. Write the body in Markdown. Code blocks, tables, images, quotes and math (`$...$`, `$$...$$`) are supported.
4. `npm run build` (or push to `main`). The post appears on `/blog/`, on the home page, in `/rss.xml` and in the sitemap.

While `draft: true` (the default) a post is visible only under `npm run dev`. It gets no page, no feed entry
and no sitemap entry in a build. `src/content/blog/example-draft.md` is such a draft and shows every supported format.
Files whose names start with `_` are ignored. A table of contents appears automatically on long posts;
tag pages and the RSS link appear once there is something to show.

### Add or change a project

Edit one entry in `src/data/projects.ts`. For a new screenshot, put a PNG in `src/assets/projects/` and import it at the
top of that file (16:10 works best; it is resized and converted to WebP at build time). Set `source` only for a
repository that is verified to be public. `group: 'work'` places the card under Selected Work, `'curiosity'` under Built for Curiosity.

### Add a publication

Append to `src/data/publications.ts`. Add `authors` only after checking the list against the paper.

### Experience, education, skills

Edit `src/data/experience.ts`. `highlights` appear on the home page and the CV, `more` only on the CV.
Add `dates` to an education entry once confirmed.

### Email, headshot, CV file

In `src/data/site.ts`:

- `email`: shown as plain text in the contact section, footer and CV, exactly as written. It is deliberately not a
  `mailto:` link, so keep the "name at domain" spelling. Empty hides it.
- `cvPdf`: path of the downloadable CV under `public/` (currently `/xiaotao-feng-cv.pdf`). The PDF is a print of the
  `/cv/` page and does not update by itself: after changing CV content, open `/cv/`, use Print → Save as PDF
  (Letter, no headers and footers), and replace the file. Set `cvPdf` to `''` to show only the print button.
- `headshot`: reserved; no image is rendered while it is empty. Showing one needs a small addition to the hero in `src/pages/index.astro`.

## Deploy

`.github/workflows/deploy.yml` builds and deploys on every push to `main`.

1. Create the repository `infinalab/infinalab.github.io` (the name must match exactly for a user site at the root).
2. Push this project to its `main` branch.
3. In the repository: Settings → Pages → Build and deployment → Source: **GitHub Actions**.

The site is configured for the domain root (`site: 'https://infinalab.github.io'`, no `base`). Project sites keep their
own paths because GitHub Pages serves each project repository under `/<repo>/` ahead of the user site.
