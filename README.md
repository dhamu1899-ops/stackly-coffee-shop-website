# Stackly Coffee Shop - Structured Version

This version keeps the same working website, but splits the code so another developer can understand and edit pages more easily.

## Run

Open `index.html` in a browser.

## Folder Structure

```text
stackly-coffee-shop-structured/
  index.html
  assets/
    stackly-logo.svg
    *.webp
  css/
    styles.css
  js/
    01-data.js
    02-components.js
    03-home.js
    04-about.js
    05-shop.js
    06-blog-gallery-contact.js
    07-auth-error.js
    08-customer-overview.js
    09-admin-overview.js
    10-customer-pages.js
    11-admin-pages.js
    12-app.js
```

## Page Files

- `03-home.js` - Home page and homepage feature blocks.
- `04-about.js` - About page.
- `05-shop.js` - Product/shop page.
- `06-blog-gallery-contact.js` - Blog, gallery, and contacts pages.
- `07-auth-error.js` - Login, signup, and 404 pages.
- `08-customer-overview.js` - Customer dashboard overview.
- `10-customer-pages.js` - Customer dashboard menu pages.
- `09-admin-overview.js` - Admin dashboard overview.
- `11-admin-pages.js` - Admin dashboard menu pages.

## Shared Files

- `01-data.js` - Products, posts, gallery data, hero slides, testimonials, cart state, and user helpers.
- `02-components.js` - Shared cards, footer, page hero, newsletter, sale points, and dealer sections.
- `12-app.js` - Routes, form handling, cart behavior, sliders, menu toggles, and app boot logic.
- `css/styles.css` - All styling and responsive rules.

## Notes

- This is still plain HTML, CSS, and JavaScript.
- No framework or build step is required.
- Images are WebP files in `assets/`.
- Public navigation uses hash routes like `#home`, `#shop`, `#contacts`.
- Dashboard routes use hash routes like `#customer-orders` and `#admin-products`.
