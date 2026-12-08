# Praneeth's portfolio

A static site with no build step. Open `index.html` in a browser to preview it.

## Updating the content

All the text is in **`assets/js/content.js`**. To change what the site says, you only need that file.

| To… | Do this in `content.js` |
| --- | --- |
| Add a tech project | Copy an entry in `projects.items` and edit it. Its position in the list is its position on the page. |
| Add a product case study | Add an entry to `product.items`. With `featured: true` it gets a large card with metrics and an expandable case study; without it, it gets a compact card under "More product work". |
| Add a job, skill, degree or award | Add an entry to `experience.items`, `skills.groups`, `education.items` or `achievements.items`. |
| Reorder or hide a section | Edit `sectionOrder`. |
| Make text bold | Wrap it in `**double asterisks**`. |
| Add a link | Use `{ label: "Code", url: "https://..." }`. The icon is picked from the URL (GitHub, YouTube, Figma, Notion, LinkedIn). |

Project filter buttons are created from the `category` values, so a new category gets its own filter automatically.

Other things you might change:

- **Search and link-preview text** (`<title>`, `description`): the top of `index.html`.
- **Colours**: the CSS variables at the top of `assets/css/styles.css`.
- **Photo**: replace `assets/img/praneeth.jpg`, using a square image.

If the page goes blank after an edit, `content.js` has a syntax error, usually a missing comma or quote. Open the browser console (F12) to see the line.

## Files

```
index.html             page shell: <head>, navigation, script tags
assets/js/content.js   all portfolio content (edit this)
assets/js/main.js      builds the page from content.js; theme, menu, filters, animations
assets/css/styles.css  all styling, light and dark themes
assets/img/            photo and favicon
```

## Previewing and publishing

- **Preview:** double-click `index.html`, or run `python -m http.server` and open http://localhost:8000.
- **Publish:** with GitHub Pages enabled for this repo (Settings → Pages → Deploy from branch → `main`, `/ (root)`), every push to `main` goes live.
