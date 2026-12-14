# Project Context

> This is the project's working source of truth. Update it after every meaningful requirement, decision, client message, implementation change, test result, or status change. Never store credentials or secrets.

## Overview

| Item | Details |
| --- | --- |
| Project | Synthify standalone HTML preview |
| Client | Synthify HR |
| Goal | Publish the supplied website and a design-reviewed version in a dedicated repository. |
| Tech stack | Static HTML, CSS, JavaScript and GitHub Pages |
| Repository / environment | abdulnafa/synthify-website-original, published from main /docs |

## Requirements

### Confirmed

- [x] Use the last supplied HTML as the source. Preserve its exact bytes and use the design skills listed on skills.sh.
- [x] Isolate this work from the published Synthify redesign in its own directory, Git history and GitHub repository.

### Assumptions awaiting confirmation

- The entry page can improve responsive layout and navigation while the exact source remains directly accessible at `original.html`.

## Work status

### In progress

- No open implementation tasks for this preview.

### Pending / next

- Client can review the published preview.

### Blocked / waiting on client

- No client input required for the preview.

### Completed

- [x] 2026-12-14. Established the independent Git repository and copied the original file.
- [x] Published from `main/docs` in the new repository. GitHub Pages completed run `49290933060` successfully. Both the homepage and original HTML returned HTTP 200.

## Client communication log

| Date | Type | Summary | Status |
| --- | --- | --- | --- |
| 2026-12-14 | Decision | Apply design skills from skills.sh and use a new repository and live website. | Completed |

## Key technical notes

- The published directory is `docs/`. The supplied HTML uses embedded images and hash routes. Forms compose email drafts. Legal text is marked for review.
- Design skills applied from the [Frontend Design](https://skills.sh/anthropics/skills/frontend-design) and [Web Design Guidelines](https://skills.sh/vercel-labs/agent-skills/web-design-guidelines) listings.

## Latest validation

- [x] SHA-256 of the supplied file and `docs/original.html` matched: `e5ccd4efa0efc4a2ff933e48b93b99d779c1b19b4dc3d5fb6e4792e13019772a`.
- [x] Verified the exact GitHub source blob and its deployed content length of 2,514,482 bytes. The existing redesign's remote branch stayed at `8f1ed2e`.
- [x] Local Chrome verified 35 route requests at five sizes and 16 interaction checks. The enhanced version redirects the unfinished article template to Insights. Checked the Contact form at 320px and all four banner faces on desktop, tablet and mobile. Evidence in `testing/`.
- [x] A slow-connection live test exposed the cost of embedding all photographs in the initial document. Extracted 55 unique images from the reviewed version and verified every image byte plus exact reconstruction of the pre-extraction markup. Initial HTML decreased from 2,514,634 to 112,473 bytes. The exact source version keeps all embedded images.
- [x] Reran 175 responsive and 16 interaction checks after extraction. All 55 images decoded in the browser, including CSS backgrounds.
