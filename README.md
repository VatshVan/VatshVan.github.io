# vatshvan.github.io

My portfolio site, built with [Hugo](https://gohugo.io) and published to GitHub Pages by `.github/workflows/hugo.yaml` on every push to `main`.

## Preview it

```bash
hugo server
```

Use Hugo 0.125.4 (extended), the version the workflow uses.

## Where things live

| To change | Edit |
| --- | --- |
| Homepage text, skills, education, awards | `data/site_content.yaml` |
| The four results on the homepage | `data/metrics.yaml` |
| Key projects on the homepage, project filters | `data/home.yaml` |
| A project | `content/project/<name>/index.md` |
| A role | `content/experience/<name>/index.md` |
| A publication | `content/publications/<name>/index.md` |
| Activities on the resume page | `content/resume/_index.md` |
| Menu | `config/_default/hugo.yaml` |
| Templates and styles | `layouts/`, `static/css/site.css` |
| Drawings on the project cards, one per project folder name | `static/js/art.js` |
| Planner, its 3D scene, terminal, WorldQuant demo, page background | `static/js/planner.js`, `scene.js`, `terminal.js`, `signals.js`, `backdrop.js` |

The resume page, the terminal page (`/cmd/`) and the admin console (`/console/`) read these same files, so each fact is written once.

## Add a project

Create `content/project/my-project/index.md`:

```yaml
---
title: "My Project"
organization: "Course, club or competition"
date: 2026-11-01
date_end: 2026-12-31
summary: "One plain sentence: what it does and for whom."
tags:
  - "AI & software"
---
```

Include one of the filter names from `data/home.yaml` as a tag so the project shows up under that filter. Equations work with `$$ ... $$` and `\( ... \)`.

## Resume PDF

`Technology_2_Pager.pdf` is the public copy, served at `/Vatsh_Van_Resume.pdf`. It leaves out the phone number and CPI; check that when replacing it.
