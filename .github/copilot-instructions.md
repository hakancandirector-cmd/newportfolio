# Copilot Instructions for Portfolio V2

## Project Overview
This is a minimalist, single-page portfolio website built with pure HTML, CSS, and JavaScript. The design is inspired by contemporary studios, featuring a brutalist, monochromatic aesthetic and grid-based layouts. There are no frameworks or build tools.

## Key Files & Structure
- `index.html`: Main landing page, contains all primary content sections.
- `portfolio.html`: Additional portfolio details (if present).
- `styles.css`: All styling, including CSS variables for easy customization.
- `script.js`: Handles smooth scrolling, lazy loading, and simple UI interactions.
- `assets/images/`: Portfolio images. Follow strict naming and sizing conventions (see below).
- `assets/images/README.md`: Image requirements, naming, and optimization guidelines.

## Image Conventions
- Place images in `assets/images/`.
- Required filenames: `hero-1.jpg` to `hero-4.jpg`, `studio.jpg`, `project-1-1.jpg` to `project-1-3.jpg`, `work-1.jpg` to `work-6.jpg`.
- Format: JPG, PNG, or WebP. Minimum 1200px on longest side. Compress to 60-80% quality.
- Style: Black & white or desaturated for consistency.
- See `assets/images/README.md` for batch conversion commands (ImageMagick).

## Developer Workflow
- No build step required. Open `index.html` directly or use a static server:
  - `python3 -m http.server 8000`
  - `php -S localhost:8000`
  - `npx http-server`
- No tests or CI/CD scripts present.
- For deployment, use GitHub Pages, Netlify, or Vercel (see main `README.md`).

## Customization Patterns
- Content edits: Change text, sections, and links in `index.html`.
- Styling edits: Use CSS variables at the top of `styles.css` for colors, fonts, and spacing.
- Image updates: Replace images in `assets/images/` using the documented naming and sizing rules.

## Performance & Accessibility
- Optimize images before upload (see ImageMagick commands in `README.md`).
- Semantic HTML and ARIA labels are used for accessibility.
- Animations are subtle and performance-friendly.

## Browser Support
- Modern browsers: Chrome, Firefox, Safari, Edge, and mobile browsers.

## Example: Adding a New Project
1. Add new images to `assets/images/` following naming conventions.
2. Update project section in `index.html` with new details and image references.
3. Adjust layout or styles in `styles.css` if needed.

## References
- See `README.md` for setup, deployment, and customization details.
- See `assets/images/README.md` for image handling rules.

---
For questions or unclear conventions, review the main `README.md` or ask for clarification.
