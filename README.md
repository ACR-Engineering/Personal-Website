# Portfolio Website

Personal portfolio and credentials site in a dashboard (bento) layout with a live structural-engineering background. Plain HTML, CSS and JavaScript: no build step, so it runs on GitHub Pages as is.

## Edit the content
Everything you see comes from **`assets/js/config.js`**: name, photo, socials, hero text, tools, projects, software, credentials, services, testimonials and the About page. Text in `[square brackets]` is a placeholder.

- **Photo:** put it at `assets/img/profile.jpg` and set `photo: "assets/img/profile.jpg"`.
- **Project images:** set `image: "assets/img/<file>.jpg"` on a project; otherwise a blueprint drawing is used (`thumb`: `frame`, `truss`, `plan`, `foundation`, `wall`).
- **Background:** `background.mode` = `mesh` (stress mesh that reacts to the pointer), `contour` (parametric stress contours) or `grid`. Visitors can switch it with the pill at the bottom right.

Public site: no client names, licence numbers or other IDs.

## Files
| File | Role |
|---|---|
| `index.html` | Page shell |
| `assets/js/config.js` | All content |
| `assets/js/app.js` | Renders the sidebar and pages (hash routes `#/projects` …) |
| `assets/js/background.js` | Animated canvas background |
| `assets/css/style.css` | Styles, light / dark theme |

## Run locally
```bash
python -m http.server 8765
```
Then open http://localhost:8765. Test: `python tests/smoke_test.py`.

## Publish on GitHub Pages
1. Publish the repo from GitHub Desktop.
2. On GitHub: **Settings → Pages → Deploy from a branch → `main` / root**.
3. The site appears at `https://<user>.github.io/<repo>/` (name the repo `<user>.github.io` to get the root address).
