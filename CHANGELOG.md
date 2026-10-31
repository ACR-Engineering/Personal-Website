# Changelog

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
