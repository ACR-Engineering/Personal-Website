# Portfolio Website

Personal portfolio and credentials site in a dashboard (bento) layout with a live structural-engineering background. Plain HTML, CSS and JavaScript: no build step, so it runs on GitHub Pages as is.

## Edit the content
Everything you see comes from **`assets/js/config.js`**: name, photo, socials, hero text, tools, projects, software, credentials, services, design portfolio and the About page. Text in `[square brackets]` is a placeholder.

- **Photo:** put it at `assets/img/profile.jpg` and set `photo: "assets/img/profile.jpg"`.
- **Project images:** set `image: "assets/img/<file>.jpg"` on a project; otherwise a blueprint drawing is used (`thumb`: `frame`, `truss`, `plan`, `foundation`, `wall`).
- **Background:** `background.mode` = `mesh` (stress mesh that reacts to the pointer), `contour` (parametric stress contours) or `grid`. Visitors can switch it with the pill at the bottom right.

Public site: no client names, licence numbers or other IDs.

## Design Portfolio (flip book)
The Design Portfolio page shows the A3 portfolio PDF as a flip book. The pages are `assets/img/portfolio/page-01.webp` … `page-NN.webp`, rendered from the PDF at 1600 px wide. Set `portfolio.pages` in `config.js` to the page count. When the PDF changes, re-render the pages and check each one for client names, licence numbers, signatures and QR codes before committing.

## Contact form
The inquiry form on the Contact page posts to Formspree (`contact.form.action` in `config.js`). It sends text only: the account is on the free plan, which refuses file attachments.

## Certificates
The slideshow images in `assets/img/certificates/` are made from the PDF certificates with `tools/convert.py`. `tools/redact.py` then blurs the licence numbers, signatures and QR codes, using the areas in `tools/boxes.json`. Always run the redact step before committing new certificate images. This repo is public.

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
Live address: **https://arvinkyleroullo.acrengineeringph.com/** (repo **ACR-Engineering/portfolio-website**; KyleChua10 pushes as a collaborator).
1. As ACR-Engineering: create the public repo `portfolio-website` (no README) and add `KyleChua10` under **Settings → Collaborators**.
2. As KyleChua10: accept the invite; in GitHub Desktop set the remote to `https://github.com/ACR-Engineering/portfolio-website.git` and push.
3. As ACR-Engineering: **Settings → Pages → Deploy from a branch → `main` / root**. The `CNAME` file sets the custom domain; tick **Enforce HTTPS** once the certificate is ready.
4. DNS (at the acrengineeringph.com registrar): a **CNAME** record, host `arvinkyleroullo`, value `acr-engineering.github.io`.
5. The address is written into `index.html` (canonical, og:url, og:image, JSON-LD), `robots.txt`, `sitemap.xml` and `CNAME`; `404.html` links to `/`. Change all of them together.
6. Formspree: if the form limits allowed domains, add `arvinkyleroullo.acrengineeringph.com`, then send one test from the live site.
7. Google Search Console: add the property (or verify the whole acrengineeringph.com domain), then submit `sitemap.xml`.
