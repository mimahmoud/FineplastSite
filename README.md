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

## Contact form

The form opens the visitor's email app with a pre-filled message to `sales@fineplastsa.com`
and offers WhatsApp as an alternative, so it works on any static host without a backend.
