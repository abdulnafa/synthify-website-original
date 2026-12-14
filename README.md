# Synthify HR website preview

[Open the reviewed website](https://abdulnafa.github.io/synthify-website-original/) or [open the exact supplied HTML](https://abdulnafa.github.io/synthify-website-original/original.html).

GitHub Pages serves static files from `docs/` on `main`. The original document contains the supplied images, styles and hash-based pages. The entry document loads the same images from `assets/images/` and uses `assets/review.css` and `assets/review.js` for responsive layout and keyboard navigation. Enquiry forms open a draft in the visitor's email application.

The published source copy has SHA-256 `e5ccd4efa0efc4a2ff933e48b93b99d779c1b19b4dc3d5fb6e4792e13019772a`.

Design review uses [Anthropic Frontend Design](https://skills.sh/anthropics/skills/frontend-design) and [Vercel Web Design Guidelines](https://skills.sh/vercel-labs/agent-skills/web-design-guidelines). The two skills can be installed in a new checkout with:

```sh
npx skills add https://github.com/anthropics/skills --skill frontend-design --agent codex
npx skills add https://github.com/vercel-labs/agent-skills --skill web-design-guidelines --agent codex
```
