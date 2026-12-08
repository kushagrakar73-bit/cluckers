# Cluckers Fried Chicken – website

Static website (HTML, CSS, JavaScript) for Cluckers Fried Chicken, Poonam Chambers, Sadar, Nagpur.
No build step: it runs directly on GitHub Pages.

Live site: https://kushagrakar73.github.io/cluckers/
Repository: https://github.com/kushagrakar73/cluckers

## Files
- `index.html` – Home
- `about.html` – About
- `menu.html` – Menu with categories, veg filter, search and order builder
- `contact.html` – Address, hours, call button, map, contact/feedback form
- `style.css` – all styles (responsive)
- `script.js` – menu data, filters, order builder, form validation
- `images/` – food photos

## Upload to GitHub Pages (step by step)
1. Sign in at https://github.com as **kushagrakar73**.
2. Click **+** (top right) → **New repository**. Name it exactly `cluckers`, choose **Public**, click **Create repository**.
3. On the new repo page click **uploading an existing file**.
4. Unzip `cluckers-website.zip` on your computer. Open the unzipped folder and drag **everything inside it** (the 4 `.html` files, `style.css`, `script.js`, `README.md` and the `images` folder) into the upload box. `index.html` must be at the top level, not inside another folder.
5. Click **Commit changes**.
6. Go to **Settings → Pages**. Under *Build and deployment*, set Source = **Deploy from a branch**, Branch = **main**, folder = **/ (root)**, click **Save**.
7. Wait 1–3 minutes, refresh the Pages settings page, and open https://kushagrakar73.github.io/cluckers/.

## Notes
- The contact form validates input and saves submissions in the visitor's browser, then shows a confirmation. GitHub Pages cannot receive form data by itself; to get messages by email, create a free form at https://formspree.io and set `action="https://formspree.io/f/YOUR_ID" method="POST"` on the `<form>` in `contact.html` (and remove `e.preventDefault()` handling in `script.js`).
- Prices and dishes are from public Justdial / magicpin listings and may change.
