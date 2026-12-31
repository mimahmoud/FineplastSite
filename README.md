# FINEPLAST Website

Bilingual (English / Arabic) static website and product catalog for
**Finetool Saudi Arabia for Plastic Co. Ltd. (FINEPLAST)**.

No build step and no server needed: open `index.html` in a browser, or upload
the whole folder to any web host (GitHub Pages, cPanel, Netlify…).

## Structure

```
index.html              English home page
catalog.html            English product catalog (search + filters)
product.html?id=...     English product page (one template for all products)
catalog-print.html      Printable / PDF catalog (English)
ar/...                  Same pages in Arabic (RTL)
style.css               All styles
js/products-data.js     ALL PRODUCTS + CATEGORIES  <-- edit this to add products
js/site.js              Builds pages from the data, header/footer, contact form
images/products/        Product photos
images/partners/        Client logos
```

## Add a new product (3 steps)

1. Copy the photo into `images/products/` (simple name, no spaces, e.g. `oil-bottle-1l.jpg`,
   white background, ~1000–1200 px).
2. Open `js/products-data.js`, copy an existing product block (from `{` to `},`),
   paste it at the end of the list and edit the English (`en`) and Arabic (`ar`) texts.
   - `id`: unique, lowercase, no spaces.
   - `category`: one of `pharma`, `food`, `household`, `industrial`, `closures`, `technical`
     (or add a new category at the top of the file).
   - `featured: true` shows it on the home page.
3. Save and refresh. The product appears automatically in the catalog, its own page,
   the home page (if featured), the contact form list and the PDF catalog, in both languages.

## إضافة منتج جديد

1. ضع صورة المنتج في المجلد `images/products/` باسم بسيط بدون مسافات.
2. افتح الملف `js/products-data.js` وانسخ أي منتج موجود (من `{` حتى `},`) والصقه في آخر القائمة، ثم عدّل النصوص بالإنجليزي (`en`) والعربي (`ar`).
3. احفظ الملف وحدّث الصفحة، وسيظهر المنتج تلقائيًا في الكتالوج وصفحته الخاصة وملف PDF باللغتين.

## PDF catalog

Open `catalog-print.html` (or `ar/catalog-print.html`) and press **Print / Save as PDF**
→ choose *Save as PDF*, paper A4, margins *None*, and enable *Background graphics*.

## Company details

Phone, WhatsApp, email, LinkedIn, CR and VAT numbers are set once at the top of `js/site.js`
(`COMPANY`). Empty values are hidden automatically.

## Contact form (Formspree)

While `formEndpoint` in `js/site.js` is empty, the form opens the visitor's email app with a
pre-filled message to `sales@fineplastsa.com` and offers WhatsApp.

To receive inquiries directly by email without the visitor's email app:
1. Create a free account at https://formspree.io with `sales@fineplastsa.com` and verify the email.
2. Click **+ New Form**, name it "Fineplast website", and copy the endpoint, e.g. `https://formspree.io/f/abcdwxyz`.
3. Paste it in `js/site.js` → `COMPANY.formEndpoint: "https://formspree.io/f/abcdwxyz"`.
4. Publish the site, send a test inquiry, and confirm it in your inbox (first time Formspree asks you to confirm).
5. Optional (Formspree settings): add the site domain under *Restrict to domain*, enable reCAPTCHA / spam filtering.

## Certificates

The Quality section names the certifications held (ISO 9001, FSSC 22000, ISO 45001) with a short description only.
Certificate numbers, issuers and copies are deliberately not published; customers can request them.

## Updating the live site cache

CSS/JS links end with `?v=YYYYMMDDx`. After changing `style.css` or a file in `js/`, bump that value in all
HTML pages so visitors get the new version instead of a cached copy.

## Search engines (sitemap / robots)

`sitemap.xml` lists every EN/AR page and product page; `robots.txt` points to it.
Both use the base URL `https://www.fineplastsa.com/` (the `CNAME` file sets that custom domain for GitHub Pages).
If the domain changes, update `CNAME`, both files and Google Search Console.
When a product is added to `js/products-data.js`, add its two `product.html?id=...` entries to `sitemap.xml`.

## Product pages (SEO)

Every product has its own page: `products/<id>.html` (English) and `ar/products/<id>.html` (Arabic),
each with its own title, description, canonical/hreflang links and breadcrumb data for Google.
Old links `product.html?id=<id>` forward automatically to the new page.
After adding, renaming or removing a product in `js/products-data.js`, run:

    node tools/build-product-pages.js

This rebuilds all product pages and `sitemap.xml` (Playwright, if installed, also pre-renders the content).

## New Year 2027 greeting window

`js/greeting.js` (artwork: `images/new-year-2027.svg`) opens over the two home pages once per browser session and stops by itself after 7 January 2027 (Riyadh time). Visitors close it with the button, ×, Esc or a click outside. Preview at any time with `?greeting=1`. To remove it, delete the `greeting.js` line from `index.html` and `ar/index.html`.
