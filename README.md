# Engineering portfolio

A static site: `index.html` (layout), `config.js` (all your content and theme). No build step.

## Put it online (GitHub Pages)
1. Create a repo on GitHub. Name it `your-username.github.io` for a root URL, or any name for `your-username.github.io/repo-name`.
2. Upload `index.html`, `config.js` and this README (plus any images or `resume.pdf`).
3. Repo **Settings → Pages → Build and deployment**: Source = *Deploy from a branch*, Branch = `main`, folder `/ (root)`. Save.
4. After a minute your site is live. Every commit to `main` updates it.

## Customize
- **Content:** edit `config.js`: name, about text, projects, experience, skills, links.
- **Sections:** reorder or remove names in `sections`.
- **Colors and fonts:** change `theme` (any Google Fonts family works). Dark mode follows the visitor’s system.
- **Images:** put files in an `images/` folder and set a project’s `image: "images/name.jpg"`.
- **Layout and styling:** the CSS is at the top of `index.html`; colors are variables in `:root`.
- **Custom domain:** add it under Settings → Pages.

Preview locally by opening `index.html` in a browser.
