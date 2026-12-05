# Changelog

## 2026-12-05 · v0.17.2 (custom domain)
- **Note:** the GitHub repo was created as **ACR-Engineering/Personal-Website** (not `portfolio-website`). The remote, README and the `index.html` comment use that name; the site address is unchanged.
### Changed
- **Live address is now https://arvinkyleroullo.acrengineeringph.com/**, hosted from the repo **ACR-Engineering/portfolio-website**. KyleChua10 pushes as a collaborator.
  - Updated the canonical, og:url, og:image and twitter:image tags, the JSON-LD `url` and `image`, `robots.txt` and `sitemap.xml`.
  - `404.html` links now point to `/` (the site is at the root of its own domain).
- README: new publish steps (repo under ACR-Engineering, collaborator access, Pages, the DNS CNAME record, Formspree, Search Console).
### Added
- `CNAME` file (`arvinkyleroullo.acrengineeringph.com`) for the GitHub Pages custom domain. The smoke test checks that it matches the canonical host.
### Verified
- The smoke test passes. Not checked live: that needs the push, the Pages setting and the DNS record.

## 2026-12-05 · v0.17.1 (ready to publish)
### Added
- **Live address set to https://kylechua10.github.io/portfolio-website/** (GitHub Pages; repo name `portfolio-website`).
  - `index.html`: canonical link, `og:url`, absolute `og:image` / `twitter:image`, and absolute `image` + `url` in the search data.
  - `sitemap.xml` (one URL, since the sections are `#/` views of one page); `robots.txt` now points to it.
- The smoke test checks that the canonical URL is absolute and that og:url, the share image, the sitemap and robots.txt all use the same address.
### Fixed
- `404.html` links use `/portfolio-website/`, so "Back to the dashboard" and the icon work from any missing path.
### Changed
- README: publish steps for this address, plus the Formspree allowed-domain and Search Console steps.
### Verified
- The smoke test passes. Not checked in the browser this time (only head tags and new files changed).

## 2026-12-03 · v0.17.0 (audit fixes)
### Added
- **SEO:**
  - **Static text in `index.html`:** the hero line, the About text, the services list and the contact details. Search engines and link previews can now read the page without running JavaScript; `app.js` replaces it with the dashboard. The smoke test checks that it matches `config.js`.
  - **A title and description for each page** (`pageMeta` in `config.js`). For example, `#/projects` is titled "Projects · Engr. Arvin Kyle C. Roullo, RMP".
  - **Share image** `assets/img/og-card.jpg` (1200 × 630: photo, name, title, "Structural Design for Everyone"), plus `og:image` and Twitter/X card tags.
  - `robots` meta, `robots.txt`, a `404.html` page, a PNG favicon and an Apple touch icon. The profile photo is added to the search data.
- **Performance:**
  - 720 px copies of the project photos (`proj-0N-sm.webp`), chosen automatically with `srcset`. The home page loads about 320 KB of project photos instead of about 940 KB; the 1400 px originals are still used on sharp, high-density screens.
  - Width and height on the photos so cards don't shift while loading.
  - `?v=<version>` on the CSS and JS links, so returning visitors get new code after each update. The smoke test checks that it matches the version.
- **Accessibility:**
  - A "Skip to content" link for keyboard users.
  - The current page is announced (`aria-current`).
  - The phone menu reports open or closed, moves focus into the menu, and closes with Escape.
  - Social links have clear names ("LinkedIn (opens in a new tab)").
  - Tap targets on phones are 44 px.
### Changed
- Only one `<h1>` per page (the hero). Page titles on the board are now `<h2>`.
### Verified
- The smoke test passes.
- 1440 × 900 and 1214 × 690: no overflow; titles and descriptions change per page; one `<h1>`; the 720 px photos load.
- 375 px phone: the menu opens and closes and focus behaves correctly; no sideways scroll; no tap target under 44 px.
### Still to do at publish time
- Make `og:image` an absolute URL, add `og:url` + canonical, add a sitemap line to `robots.txt`, and submit to Google Search Console.

## 2026-12-03 · v0.16.0
### Added
- **Profile photo** (`assets/img/profile.webp`, 480 × 480): cropped from the user's cut-out PNG to show the head and upper body. The crop stops above the event ID badge, so its QR code is not shown. It sits on a soft light-blue backdrop.
- The smoke test now checks that the profile photo file exists.
### Changed
- The avatar circle is larger: 112 → 136 px, and 72 → 92 px on short desktop windows.
### Verified
- 1214 × 690 and 1440 × 900: the photo loads and the sidebar still fits with no scrolling. The smoke test passes.

## 2026-12-03 · v0.15.1
### Changed
- **Software page:** the Struxion Pro and Struxion GeoFND descriptions are rewritten to describe each app's current features more professionally.
  - Struxion Pro: the live link to ETABS and STAAD.Pro, NSCP 2015 / ASCE 7 drift and irregularity checks, concrete, steel and foundation design, and calculation reports.
  - Struxion GeoFND: borehole logs to final design, bearing and pile capacities, soil-structure interaction analysis, and footing, mat and pile cap design to NSCP 2015.
### Verified
- 1214 × 690 and 1440 × 900: both descriptions show in full with no clipping. The smoke test passes.

## 2026-11-06 · v0.15.0
### Changed
- **Software page:** the ACR Engineering Website card is replaced by a dashed **"Stay tuned · More apps on the way"** card: "Stay tuned for more engineering applications. New tools for design, analysis and automation are in the works." The text is set in `softwareSoon` in `config.js`; removing that block hides the card.
- The ACR site is still linked from the sidebar (globe icon) and in the Google profile data.
### Verified
- 1214 × 690: the three cards fit, and the coming-soon text shows in full. The smoke test passes.

## 2026-11-06 · v0.14.0
### Changed
- **Hero title:** "Design it right. Build it to last." → "**Structural Design for Everyone**". The last word, "Everyone", is in accent blue.
- **Tools strip labels:** "Daily drivers / Tools I work with" → "**Design stack / Software I design with**". They now live in `toolsLabel` in `config.js`.
### Verified
- 1214 × 690: the title fits on one line with "Everyone" in blue. The smoke test passes.

## 2026-11-06 · v0.13.0
### Changed
- **Software page:**
  - **StructAnalyzerPro → Struxion Pro**, with a new short description: reads ETABS models, 3D force diagrams, drift and irregularity checks, and RC beam, column, shear wall, slab and footing design to NSCP 2015.
  - **etabs-tools → Struxion GeoFND**, with a new short description: reactions from ETABS or STAAD, soil strata in 3D, footings, pile caps and piled mats.
  - Both are marked "In development".
### Added
- **Screenshots** on top of each Software card (`assets/img/software/struxion-pro.webp`, `struxion-geofnd.webp`, 1400 px, about 155 KB in total, from the user's Desktop). Clicking one opens it full size. The ACR website card shows a globe and its address instead.
- The smoke test checks that each software screenshot exists.
### Verified
- 1214 × 690 and 1440 × 900: the cards fit, and both descriptions show in full. The smoke test passes.

## 2026-11-02 · v0.12.0
### Added
- **Organisation seals** in the Credentials badge, replacing the line icons:
  - NAMPAP's seal, `assets/img/logos/nampap.png` (512 px, from nampap.com)
  - Central Philippine University's 2026 seal, `assets/img/logos/cpu.png` (150 px, from cpu.edu.ph)
  - Both were downloaded with the user's approval. The seal sits on a white disc inside the tick ring.
- `logo` option on credential items in `config.js`. Without it, the badge shows the line icon as before.
- The smoke test checks that every `logo` file exists.
### Verified
- 1214 × 690: the NAMPAP and Education panels show their seals, and the licence badges are unchanged. The smoke test passes.

## 2026-11-02 · v0.11.2
### Changed
- Credentials panel for **NAMPAP** and **BS Civil Engineering**: the link button now sits just under the text, and the group is centered in the card, instead of the button being pinned to the bottom with a big gap. Licence panels (with a board rating) keep their layout.
### Verified
- 1214 × 690: NAMPAP and Education panels are compact and centered. The smoke test passes.

## 2026-11-02 · v0.11.1
### Changed
- Sidebar social links:
  - **Facebook:** facebook.com/akroullo
  - **LinkedIn:** linkedin.com/in/arvin-kyle-roullo-37ab20193
  - **GitHub removed.**
  - The ACR website link stays.
- Google profile data (`sameAs`) now lists Facebook, LinkedIn and the ACR website instead of GitHub, so Google can connect these profiles to the site.
### Verified
- The sidebar shows Facebook, LinkedIn and Website, each opening in a new tab. The structured data is valid, and the smoke test passes.

## 2026-11-02 · v0.11.0
### Changed
- **Design Portfolio is now a flip book** of the user's A3 portfolio PDF ("Engineering Portfolio v3", 30 pages), replacing the 6 placeholder cards.
  - It reads as spreads, as the PDF was designed: the cover (centered, like a closed book), pages 2–3, 4–5 … 28–29, then the back cover.
  - Pages turn with a 3D page-turn animation over the spine.
  - **Ways to turn:** click the right page for next and the left page for back, use the arrow buttons or the ← → keys, or swipe on touch screens.
  - The bar shows "Pages 2–3 of 30", a progress line and a **full-screen** button for reading the drawings.
  - On phones it shows one page at a time.
- The Home tile shows the cover and page 2 as a small open book, with "30 pages".
### Added
- `assets/img/portfolio/page-01…30.webp` (1600 px wide, about 2.3 MB in total), made from the PDF with PyMuPDF. Every page was checked visually, including high-res crops of the full plans: there are no client names, title blocks, seals, signatures, licence numbers or QR codes.
- The smoke test checks that every portfolio page image exists.
### Verified
- 1214 × 690 (spreads), phone 375 × 812 (single page): forward and back turns, the arrow keys, the back cover (Next disabled) and the Home tile all work. The smoke test passes.

## 2026-11-02 · v0.10.6
### Changed
- **Search description** (shown under the title on Google, and in Facebook, Messenger and LinkedIn link previews) cut to 160 characters so Google shows it in full. It now matches the new About text: Civil Engineer, Master Plumber, Principal Structural Engineer of ACR Engineering, Iloilo City, 3D BIM, Panay and Negros.
- Profile data for Google (schema.org Person): adds BIM, plumbing and sanitary design, cost estimating, quantity take-off, retrofitting, bridge condition inspection and evacuation simulation, plus Iloilo City in the areas served.
### Added
- `og:site_name` and `og:locale` (en_PH) for link previews.
### Verified
- The structured data is valid JSON, and the smoke test passes.

## 2026-11-02 · v0.10.5
### Changed
- **About text replaced with the user's new version**, in two paragraphs. Punctuation lost in the paste was restored, and "3 D", "2 D" and the stray "(" were cleaned up.
  1. Licences, the start as a Government Contractual Engineer, the move into private practice, and ACR Engineering across Panay, Negros and the Philippines.
  2. The full design package through a network of associates; cost estimating, take-off, retrofitting and evacuation simulation; the user's own scope, built on 3D BIM; and agentic AI tools.
- The About text column is wider (1.9 : 1) so the longer text fits.
### Verified
- 1214 × 690 and 1440 × 900: the About card fits. The smoke test passes.

## 2026-11-01 · v0.10.4
### Removed
- About: the Understand / Model / Design / Document strip along the bottom. The text and By the numbers cards now fill the full height. `about.process` can stay empty, and the strip then hides.
### Verified
- 1214 × 690: the About page fits. The smoke test passes.

## 2026-11-01 · v0.10.3
### Changed
- **About now reads as a story, in the user's words.** It opens with a small "Where I started" label, followed by one bold paragraph covering:
  - the licences
  - the career start as a contractual engineer in government service (cost estimating, bridge condition inspection, public buildings and evacuation centers)
  - the move into private design and consultancy
  - Owner and Principal Structural Engineer of ACR Engineering
  - structures designed across Iloilo, Panay, Negros Island and the Philippines
- A second paragraph covers the move from 2D drafting to 3D BIM and structural design, and the use of agentic super intelligence in the workflow.
- The separate highlight callout is removed: the label is now `about.label` in `config.js`.
### Verified
- 1214 × 690 and 1440 × 900: the About card fits. The smoke test passes.

## 2026-11-01 · v0.10.2
### Removed
- About: the two paragraphs under the "Where I started" callout (CPU and board exams, design codes and software).
- About: the design-code chips (NSCP 2015, ACI 318, AISC 360, ASCE 7) under By the numbers. `about.codes` can stay empty, and the chips then hide.
### Changed
- The Understand / Model / Design / Document strip shows again on short windows (titles only), since the text is shorter now.
### Verified
- 1214 × 690: the About card fits. The smoke test passes.

## 2026-11-01 · v0.10.1
### Changed
- **About intro** now uses the user's wording: "…I have design experience in residential, commercial, institutional and government structures across Iloilo, Panay, Negros Island and the rest of the Philippines."
- The services paragraph is shortened to one sentence, on the design codes and the software and spreadsheets I build. The full services list is on the Services page.
- The About text column is wider (1.6 : 1).
- On windows under 760 px tall, the Understand / Model / Design / Document strip is hidden so the text fits.
### Added
- A **"Where I started" callout** under the intro: a career start as a contractual engineer in government service, covering cost estimating, bridge condition inspection, and the design of public buildings and evacuation centers. It's set in `about.highlight` in `config.js`.
### Verified
- 1214 × 690 and 1440 × 900: the About text fits with no overflow. The smoke test passes.

## 2026-11-01 · v0.10.0
### Changed
- **Testimonials replaced by Design Portfolio** in the menu, the Home tile and the page (`#/portfolio`). The testimonials data and styles were removed.
### Added
- **Design Portfolio page**: 6 work cards in a 3 × 2 grid (3D Model, Structural Plans, Details, Steel, Details, Calc Report), each with a category chip, a title and a one-line note.
  - Each card shows its blueprint drawing until a real image is set in `config.js` → `portfolio[].image`. Cards with an image open it full size on click.
  - The text is still a `[placeholder]`.
- Home tile: a 2 × 2 mosaic of the first four portfolio pictures.
### Verified
- 1214 × 690: the Design Portfolio page and Home fit. The smoke test now checks `portfolio` and passes.

## 2026-11-01 · v0.9.1
### Changed
- **PDF upload removed** from the Contact form. Formspree refused attachments ("File Uploads Not Permitted") because the account is on the free plan. The project brief box now fills the space (about 160 px tall at 1214 × 690). Its placeholder asks clients to mention any plans, which you then request by email.
- **Left card reworded** so it's no longer a copy of the ACR site: "Start a project", "Got plans on the table? Let's make them stand.", a new intro, and the labels Practice / Email / See the work. The facts are unchanged.
### Fixed
- Formspree error messages now end with a full stop before "Please email …".
### Verified
- A live test without an attachment was accepted by Formspree. The PDF test was refused, which led to this change.
- 1214 × 690: both cards fit, and the empty-form message shows. The smoke test passes.

## 2026-11-01 · v0.9.0
### Changed
- **Contact, left card**: now follows the ACR Engineering site's contact section. It has a "Get in touch" heading, "Let's build something remarkable.", a two-business-day reply line, and Office (ACR Engineering, Iloilo City 5000), Email and Socials (Instagram, Facebook).
- The public email is now acr.engineering10@gmail.com, the same as the ACR site.
### Added
- **Contact, right card**: an inquiry form that posts to Formspree (`xnjrvkdr`, the same form as the ACR site). It has name, email, phone, project type (the 6 services) and a project brief.
  - **PDF drag-and-drop or browse**: several PDFs, up to 25 MB in total, shown as removable chips. Non-PDF files are rejected.
  - The form sends without leaving the page and shows a success or error message, including Formspree's own reason, with the email as a fallback. A hidden spam trap field (`_gotcha`) is included.
- Contact details live in a new `contact` block in `config.js`.
### Verified
- 1214 × 690: the form fits with a file attached. The PDF filter, size limit and required-field message work. The smoke test passes. No real submission was sent.
- Formspree accepts file uploads only on paid plans; on the free plan it returns an error, which the form shows.

## 2026-11-01 · v0.8.0
### Changed
- **About** subtitle: "Civil/Structural Engineer · Master Plumber · Iloilo City, Philippines". The browser tab title now reads "… · Civil/Structural Engineer · Iloilo City".
- **By the numbers:** 4+ years in practice, 80+ structures designed, 10+ engineering apps & spreadsheets built, and a 6-Storey highest building designed (this replaces "Design codes in daily use").
- **About text** rewritten for search: licences, ACR Engineering, Iloilo City, Panay, Negros Island, CPU, board exam years, services and design codes. The two placeholder paragraphs are gone.
- About paragraphs scale slightly with window height so the longer text fits.
### Added
- SEO: a new page description and Open Graph tags, an author tag, and schema.org **Person** structured data (name, titles, ACR Engineering, CPU, Iloilo City, areas served, links).
### Verified
- 1214 × 690 and 1440 × 900: the About card fits. The smoke test passes.

## 2026-11-01 · v0.7.1
### Fixed
- Home Projects card: the photo preview was squeezed to a sliver on mid-size windows, because the long project titles in the list set the column width. The columns are now fixed shares, so the preview gets its full width.
- Slide caption: the title and location now sit on two lines, so the title is no longer cut to "2..".
- Card descriptions show again on shorter windows, clamped to 3 lines (2 under 760 px tall). They hide only under 640 px tall.
- The Home project list and services list cut long titles with "…" instead of pushing past the card edge. The "Ongoing" column was dropped from the Home project list to give the titles room.
- Service descriptions on the Services page are clamped on short windows instead of being cut mid-line.
### Verified
- 1214 × 690 (the user's pane) and 1440 × 900: no overflowing rows, and the board fits. No console errors, and the smoke test passes.

## 2026-11-01 · v0.7.0
### Changed
- **Projects** now shows the 5 real ACR Engineering projects from acrengineeringph.com:
  - 5-Storey Building with Roof Deck (Sta. Barbara)
  - 2-Storey High-End Residence and 2-Storey Residential Building (Oton)
  - Dialysis Center (Ajuy)
  - Multi-Purpose Gym (Roxas City)
- The photos came from the ACR site as 5 WebP files in `assets/img/projects/`, about 1 MB.
- The architect's and school's names were left out of the descriptions.
- The Projects page now works like Credentials: a list on the left, and hovering a project shows its photo, type, location, status, description and tags on the right. The Home slideshow caption shows the location.
- **Services** now lists the 6 ACR Engineering services:
  - Structural Analysis & Design
  - Building Inspection & Assessment
  - Construction Management
  - Structural BIM Modeling
  - Evacuation Simulation
  - Other Services
- Services have matching icons, and the page uses the ACR "Serving people through structures" line.
### Verified
- 1440 × 900: Projects hover swaps the detail correctly, and Services and Home fit without overflow. No console errors, and the smoke test passes.

## 2026-11-01 · v0.6.1
### Changed
- Privacy: the PRC licence numbers, signatures and QR codes on all 24 certificate images are blurred. Each area is pixelated and then softened, so it can't be sharpened back.
- Where a signature crosses the signatory's printed name, a small part of the name is blurred too.
- The conversion and blur scripts are kept in `tools/`:
  - `convert.py`: PDF to WebP
  - `redact.py` and `boxes.json`: blur areas as percentages of each image
  - Rerun them when certificates are added.
- The v0.6.0 commit was folded into this one before any push, so the unblurred images never enter the Git history.
### Verified
- Every certificate was reviewed visually after blurring, with no licence number, signature or QR code left readable. The smoke test passes.

## 2026-11-01 · v0.6.0
### Added
- **Trainings & Certifications** row on the Credentials page. Hovering it turns the right panel into a slideshow of 24 training certificates, newest first:
  - Each slide shows the title and the organiser and date below it, with a counter and progress bar.
  - It slides every 2.8 s and pauses while the pointer is on it.
  - Previous/next arrows appear on hover, and clicking a certificate opens it full size.
- Certificate images live in `assets/img/certificates/`. They were made from the PDFs in `Desktop\Certificates`: 24 WebP files, longest side 1600 px, about 3.4 MB in total. Images load only when they're about to show.
- **Membership** row for NAMPAP (National Master Plumbers Association of the Philippines), with a people badge icon and a "Visit nampap.com" button.
- A "Visit cpu.edu.ph" button on the Education panel.
- The smoke test checks that every certificate image in config.js exists.
### Notes
- Two certificates were stored sideways in their PDFs (ASEP RC SMRF seminar, Feb 2020, and ASEP Performance-Based Seismic Design, Mar 2026) and were rotated upright.
- One duplicate PDF (`ETABS CERT 2024-E2-W13-001.pdf`, identical to the Oct 2024 XStructures ETABS certificate) was skipped.
### Verified
- Hovered every row. The slideshow advances and shows the right titles, and the NAMPAP and Education buttons appear. No console errors, and the smoke test passes.

## 2026-11-01 · v0.5.0
### Added
- Credentials page is interactive. Hovering, focusing or tapping a row on the left swaps the right panel to that credential, with a short animation.
- Right panel: the badge moved to the top, followed by the credential's own label, the year and issuer, a board exam rating bar with a 70% passing marker, and a "Verify my licence on PRC" button (https://verification.prc.gov.ph/) for licences.
- Badge icon changes per credential: a building for Civil Engineer, a faucet for Master Plumber, a graduation cap for education.
### Changed
- Real credentials:
  - Civil Engineer licence, 2021, rating 86.6%
  - Master Plumber licence, 2022, rating 78.2%
  - BS Civil Engineering, Central Philippine University, 2020
  - The placeholder membership and certification rows were removed.
- The Home credentials card now reads "Civil Engineer · Master Plumber, licensed by PRC Philippines".
### Verified
- Hovered all three rows: the panel, icon, rating and button swap correctly. Checked the Home card. No console errors, and the smoke test passes.

## 2026-11-01 · v0.4.2
### Changed
- The name stays on one line in the sidebar. The font shrinks automatically until the full name fits (about 14 px for the current name), and the verified badge scales with it.
- Removed the "@kylechua" handle. Setting `handle` in config.js brings it back.
### Verified
- The name fits in the sidebar width (227 px), and the handle is hidden. No console errors, and the smoke test passes.

## 2026-11-01 · v0.4.1
### Changed
- The name is now "Engr. Arvin Kyle C. Roullo, RMP" in the sidebar, the page title and the link-preview title.
### Fixed
- The avatar initials skip titles and post-nominals, so they read "AR" instead of "EA".
- Long names now wrap onto two balanced lines, with the verified badge on the last line.
### Verified
- Checked in the browser: the title, the "AR" initials and the sidebar layout. No console errors, and the smoke test passes.

## 2026-10-31 · v0.4.0
### Added
- Stress heat under the pointer load (Mesh background), like an FEA result plot: members at the load point turn red, then orange and yellow further out, fading back to their normal colour. Members near the load get thicker, and the load arrow "P" is now red.
### Verified
- Simulated a pointer on the mesh and checked that the red → orange → yellow gradient fades out correctly. No console errors, and the smoke test passes.

## 2026-10-31 · v0.3.1
### Changed
- Trying a blueprint-blue accent (`#1D4ED8`, dark mode `#3B82F6`) instead of teal. The background mesh now uses blue for tension and steel grey for compression. Teal is still in v0.3.0 if we go back.
### Verified
- Home and Projects checked in the browser, no console errors, and the smoke test passes.

## 2026-10-31 · v0.3.0
### Changed
- The accent colour is now deep teal (`#0F766E`) instead of orange, for a more professional look. It covers the headline word, icons, buttons, chips, the badge and the favicon. Dark mode uses a brighter teal (`#14B8A6`).
- The background mesh and contours are recoloured to match: teal for tension and slate grey for compression (previously blue and orange). The blueprint grid stays blue.
### Verified
- Light and dark mode checked in the browser, and the smoke test passes.

## 2026-10-31 · v0.2.1
### Fixed
- Lag: the frosted-glass blur on the cards, panel and sidebar sat over the moving background, so it had to be redrawn every frame. The blur is removed and the cards are made slightly more solid, which looks the same on the white theme. Only the phone top bar keeps a blur.
- The background animation is capped at 30 frames per second (it was up to 60), and the canvas resolution is capped at 1.5× on high-DPI screens.
### Verified
- The background draws at about 24–30 frames per second, the dashboard looks unchanged, there are no console errors, and the smoke test passes.

## 2026-10-31 · v0.2.0
### Changed
- One fixed dashboard screen on desktop, with no vertical scrollbar. The headline and "Tools I work with" strip stay in place, and only the central dashboard panel changes when a menu item (Home to Contact) is clicked.
- Every page is laid out to fit inside that panel. Projects are a 2 × 2 grid with the drawing beside the text, Services 3 × 2, and About shows the text, "By the numbers" and the 4-step process together.
- "By the numbers" moved from Home to About, and the contact card moved to Contact, so Home matches the reference's 2-row dashboard.
- Background switcher moved into the sidebar footer. Each inner page has a "Dashboard" button that returns to Home.
- Short screens (under 760 px tall) hide the card descriptions and compact the sidebar so everything still fits.
- Phones (under 900 px wide) keep a normal scrolling page.
### Verified
- 1440 × 900 and 1366 × 680: all 8 pages fit with no page or panel overflow. Phone 375 px has no horizontal scroll. No console errors, and the smoke test passes.

## 2026-10-31 · v0.1.1
### Changed
- The site is now white by default: pure white background, and it no longer switches to dark when the visitor's system is in dark mode. Dark mode is only used when the visitor clicks the moon toggle.
### Verified
- Loads white with the system set to dark; no console errors; smoke test passes.

## 2026-10-31 · v0.1.0
### Added
- First layout: sidebar profile and navigation, hero, scrolling "Tools I work with" strip and a bento dashboard (Projects slideshow, About, Software, Credentials badge, Services, Testimonials, By the numbers, contact call-to-action).
- Inner pages via hash routes: Projects, Services, Software, Credentials, Testimonials, About, Contact.
- Animated canvas background with three modes: live stress mesh (pointer acts as a point load), parametric stress contours, blueprint grid with grid bubbles. Switcher at the bottom right; respects reduced motion and pauses when the tab is hidden.
- Light and dark theme (follows the system, toggle saved per visitor).
- Blueprint SVG thumbnails for projects, so no images are needed yet.
- All content in `assets/js/config.js` with placeholders.
### Verified
- Desktop 1440 px and phone 375 px (no horizontal scroll), light and dark, mesh and contour modes, no console errors. `tests/smoke_test.py` passes.
