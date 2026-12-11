# scalasoft.cloud

The homepage at https://scalasoft.cloud, built from the organization profile
([`.github/profile/README.md`](https://github.com/scalasoft-cloud/.github/blob/main/profile/README.md)).

**To change the text**, edit the profile README. The site rebuilds daily, or right away with
Actions → *Publish homepage* → *Run workflow*.

**To change the look**, edit `site/template.html`.

Local preview: `npm install && node build.mjs ../.github/profile/README.md && open _site/index.html`

## Blog

One folder per post: `posts/<slug>/index.md` plus its images (`![alt](image.png)`).
Front matter: `title`, `date`, `summary`, `draft`. Posts with `draft: true` are not published.
Preview drafts: `node build.mjs ../.github/profile/README.md --drafts && open _site/blog/index.html`

This repo is public, so drafts are readable on GitHub. Write anything client-related in
`.github-private` and move it here only once it's anonymized.
