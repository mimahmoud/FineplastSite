/* =====================================================================
   Builds one static page per product, in English and Arabic:
     products/<id>.html  and  ar/products/<id>.html
   plus sitemap.xml, all from js/products-data.js.

   Run it after adding, renaming or removing a product:
     node tools/build-product-pages.js

   Each page gets its own title, description, canonical and hreflang
   links and breadcrumb structured data, so Google can index every
   product separately. If Playwright is installed, the product content
   is also written into the page (pre-rendered); site.js then renders
   the same content again in the browser.
   ===================================================================== */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");
const SITE = "https://www.fineplastsa.com/";
const BRAND = { en: "FINEPLAST", ar: "فاينبلاست" };

const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(ROOT, "js/products-data.js"), "utf8"), ctx);
const CATS = ctx.window.FP_CATEGORIES;
const PRODUCTS = ctx.window.FP_PRODUCTS;

const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const catOf = (p) => CATS.find((c) => c.id === p.category) || { en: "", ar: "" };
const version = (fs.readFileSync(path.join(ROOT, "index.html"), "utf8").match(/style\.css\?v=([0-9a-z]+)/) || [])[1] || "1";

const url = {
  product: (lang, p) => SITE + (lang === "ar" ? "ar/" : "") + "products/" + p.id + ".html",
  page: (lang, file) => SITE + (lang === "ar" ? "ar/" : "") + file
};

function head(lang, p) {
  const t = p[lang] || p.en;
  const c = catOf(p);
  const title = lang === "ar"
    ? `${t.name} – صناعة سعودية | ${BRAND.ar}`
    : `${t.name} – Made in Saudi Arabia | ${BRAND.en}`;
  const up = lang === "ar" ? "../" : ""; // shared assets live at the site root
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: lang === "ar" ? "الرئيسية" : "Home", item: url.page(lang, "") },
      { "@type": "ListItem", position: 2, name: lang === "ar" ? "كتالوج المنتجات" : "Product Catalog", item: url.page(lang, "catalog.html") },
      { "@type": "ListItem", position: 3, name: c[lang], item: url.page(lang, "catalog.html?cat=" + p.category) },
      { "@type": "ListItem", position: 4, name: t.name, item: url.product(lang, p) }
    ]
  };
  const fonts = lang === "ar"
    ? "https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800&display=swap"
    : "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Montserrat:wght@600;700;800&display=swap";
  return `<!DOCTYPE html>
<html lang="${lang}" dir="${lang === "ar" ? "rtl" : "ltr"}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <!-- Links on this page are relative to the folder above products/ -->
  <base href="../">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(t.short)}">
  <link rel="canonical" href="${url.product(lang, p)}">
  <link rel="alternate" hreflang="en" href="${url.product("en", p)}">
  <link rel="alternate" hreflang="ar" href="${url.product("ar", p)}">
  <link rel="alternate" hreflang="x-default" href="${url.product("en", p)}">
  <meta property="og:type" content="product">
  <meta property="og:title" content="${esc(t.name)}">
  <meta property="og:description" content="${esc(t.short)}">
  <meta property="og:url" content="${url.product(lang, p)}">
  <meta property="og:image" content="${SITE + p.image}">
  <meta property="og:locale" content="${lang === "ar" ? "ar_SA" : "en_US"}">
  <link rel="icon" href="${up}images/logo.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="${fonts}" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css">
  <link rel="stylesheet" href="${up}style.css?v=${version}">
  <script type="application/ld+json">${JSON.stringify(breadcrumb)}</script>
</head>
<body data-page="product" data-product="${esc(p.id)}" data-alt="${lang === "ar" ? "../products/" : "ar/products/"}${esc(p.id)}.html">
  <header id="site-header" class="site-header"></header>
  <main id="product-detail"><!--content--></main>
  <footer id="site-footer" class="site-footer"></footer>
  <script src="${up}js/products-data.js?v=${version}"></script>
  <script src="${up}js/site.js?v=${version}"></script>
</body>
</html>
`;
}

function fileFor(lang, p) { return path.join(ROOT, lang === "ar" ? "ar" : "", "products", p.id + ".html"); }

function sitemap() {
  const pages = ["", "catalog.html"];
  const entries = [];
  const add = (en, ar) => {
    for (const loc of [en, ar]) {
      entries.push(`  <url><loc>${esc(loc)}</loc>\n    <xhtml:link rel="alternate" hreflang="en" href="${esc(en)}"/>\n    <xhtml:link rel="alternate" hreflang="ar" href="${esc(ar)}"/>\n    <xhtml:link rel="alternate" hreflang="x-default" href="${esc(en)}"/>\n  </url>`);
    }
  };
  pages.forEach((f) => add(url.page("en", f), url.page("ar", f)));
  PRODUCTS.forEach((p) => add(url.product("en", p), url.product("ar", p)));
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join("\n")}\n</urlset>\n`;
}

async function prerender(files) {
  let chromium;
  try { ({ chromium } = require("playwright")); } catch (e) {
    console.log("Playwright not installed: pages are built without pre-rendered content (site.js still renders it).");
    return;
  }
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.route(/^https?:/, (r) => r.abort()); // fonts/icons are not needed for the markup
  for (const f of files) {
    await page.goto("file://" + f);
    await page.waitForSelector("#product-detail .pd-grid");
    const inner = await page.$eval("#product-detail", (el) => el.innerHTML);
    const html = fs.readFileSync(f, "utf8").replace(/<main id="product-detail">[\s\S]*?<\/main>/, `<main id="product-detail">${inner}</main>`);
    fs.writeFileSync(f, html);
  }
  await browser.close();
}

(async () => {
  const written = [];
  for (const lang of ["en", "ar"]) {
    const dir = path.join(ROOT, lang === "ar" ? "ar" : "", "products");
    fs.mkdirSync(dir, { recursive: true });
    // remove pages of products that no longer exist
    const ids = new Set(PRODUCTS.map((p) => p.id + ".html"));
    fs.readdirSync(dir).filter((f) => f.endsWith(".html") && !ids.has(f)).forEach((f) => fs.unlinkSync(path.join(dir, f)));
    for (const p of PRODUCTS) {
      const f = fileFor(lang, p);
      fs.writeFileSync(f, head(lang, p));
      written.push(f);
    }
  }
  fs.writeFileSync(path.join(ROOT, "sitemap.xml"), sitemap());
  await prerender(written);
  console.log(`Built ${written.length} product pages and sitemap.xml`);
})();
