/* =====================================================================
   FINEPLAST WEBSITE SCRIPT
   Builds the shared header/footer, product cards, catalog, product page
   and printable catalog from js/products-data.js.
   You normally do NOT need to edit this file.
   Company contact details are in COMPANY below.
   ===================================================================== */
(function () {
  "use strict";

  var COMPANY = {
    email: "sales@fineplastsa.com",
    phone: "+966126141542",
    phoneDisplay: "012 614 1542",
    mobile: "+966503775080",
    mobileDisplay: "050 377 5080",
    whatsapp: "966503775080",
    linkedin: "https://www.linkedin.com/company/fineplastsa/", // e.g. "https://www.linkedin.com/company/fineplast" (leave empty to hide)
    cr: "4030197243",       // Commercial Registration number (leave empty to hide)
    unified: "7011532582",  // Unified national number (leave empty to hide)
    vat: "",  // VAT number (leave empty to hide)
    // Contact form: paste your Formspree endpoint here, e.g. "https://formspree.io/f/abcdwxyz".
    // While empty, the form opens the visitor's email app instead.
    formEndpoint: "https://formspree.io/f/xeakpzwq",
    // Google Analytics 4 measurement ID. Loaded only on the live site (analyticsHost),
    // so opening the files locally is not counted as a visit.
    ga4: "G-X1DN682Q75",
    analyticsHost: "www.fineplastsa.com"
  };

  /* ---------- Google Analytics 4 (gtag.js) ---------- */
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  var GA_ON = !!COMPANY.ga4 && location.hostname === COMPANY.analyticsHost;
  if (GA_ON) {
    var gs = document.createElement("script");
    gs.async = true;
    gs.src = "https://www.googletagmanager.com/gtag/js?id=" + COMPANY.ga4;
    document.head.appendChild(gs);
    gtag("js", new Date());
    gtag("config", COMPANY.ga4);
  }
  function track(name, params) { if (GA_ON) gtag("event", name, params || {}); }

  var html = document.documentElement;
  var LANG = html.lang === "ar" ? "ar" : "en";
  var IMG_ROOT = LANG === "ar" ? "../" : "";
  var PAGE = document.body.getAttribute("data-page") || "home";
  var CATS = window.FP_CATEGORIES || [];
  var PRODUCTS = window.FP_PRODUCTS || [];

  var T = {
    en: {
      company: "Finetool Saudi Arabia", companySub: "for Plastic Co. Ltd.",
      nav: [["index.html#home", "Home"], ["index.html#about", "About"], ["catalog.html", "Products"], ["index.html#manufacturing", "Manufacturing"], ["index.html#quality", "Quality"], ["index.html#contact", "Contact"]],
      quote: "Request a Quote", other: "العربية", all: "All products", search: "Search products…",
      view: "View details", noResults: "No products match your search.", count: "products", count1: "product",
      specs: "Technical Specifications", features: "Key Features", apps: "Typical Applications",
      back: "Back to catalog", whatsapp: "WhatsApp", related: "Related Products",
      notFound: "Product not found.", home: "Home", catalog: "Product Catalog",
      onRequest: "Detailed drawings, weights and neck specifications are available on request.",
      download: "Download PDF Catalog", printNow: "Print / Save as PDF",
      quickLinks: "Quick Links", productsH: "Products", contactH: "Contact",
      footerAbout: "Established in 2009, FINEPLAST manufactures pharmaceutical, food-grade and industrial plastic packaging and components from a 15,000 m² facility in Jeddah's Third Industrial City.",
      rights: "All rights reserved.", cr: "CR No.", unified: "Unified No.", vat: "VAT No.",
      address: "6546 – Third Industrial City, Unit 63, Jeddah 22772 – 3267, Kingdom of Saudi Arabia",
      formSending: "Sending…", formSent: "Thank you! Your inquiry has been sent. Our sales team will contact you soon.", formError: "Sorry, the message could not be sent. Please email us or use WhatsApp.",
      formOk: "Your email app has opened with your request. Please press Send to deliver it. You can also reach us on WhatsApp.",
      waMsg: "Hello Fineplast, I would like a quotation for: ",
      inquiryProduct: "I am interested in: ",
      customTitle: "Need a custom product?",
      customText: "From product design and mould making to mass production, our engineering team develops custom containers and components to your specification.",
      customBtn: "Discuss your project",
      printCoverSub: "Product Catalog", printIntro: "Engineering plastic solutions for pharmaceutical, food, household and industrial markets — made in Saudi Arabia since 2009.",
      printContents: "Contents", printContact: "Get in touch", certs: "ISO 9001 • FSSC 22000 • ISO 45001"
    },
    ar: {
      company: "فاين تول السعودية", companySub: "للبلاستيك المحدودة",
      nav: [["index.html#home", "الرئيسية"], ["index.html#about", "من نحن"], ["catalog.html", "المنتجات"], ["index.html#manufacturing", "التصنيع"], ["index.html#quality", "الجودة"], ["index.html#contact", "تواصل معنا"]],
      quote: "اطلب عرض سعر", other: "English", all: "كل المنتجات", search: "ابحث عن منتج…",
      view: "عرض التفاصيل", noResults: "لا توجد منتجات مطابقة للبحث.", count: "منتج", count1: "منتج",
      specs: "المواصفات الفنية", features: "المميزات", apps: "الاستخدامات",
      back: "العودة للكتالوج", whatsapp: "واتساب", related: "منتجات ذات صلة",
      notFound: "المنتج غير موجود.", home: "الرئيسية", catalog: "كتالوج المنتجات",
      onRequest: "الرسومات الفنية والأوزان ومقاسات الفوهات متاحة عند الطلب.",
      download: "تحميل الكتالوج PDF", printNow: "طباعة / حفظ PDF",
      quickLinks: "روابط سريعة", productsH: "المنتجات", contactH: "تواصل معنا",
      footerAbout: "تأسست فاينبلاست عام 2009، وتصنّع العبوات والمكونات البلاستيكية الدوائية والغذائية والصناعية في مصنع بمساحة 15,000 م² بالمدينة الصناعية الثالثة في جدة.",
      rights: "جميع الحقوق محفوظة.", cr: "السجل التجاري", unified: "الرقم الموحد", vat: "الرقم الضريبي",
      address: "6546 – المدينة الصناعية الثالثة، وحدة 63، جدة 22772 – 3267، المملكة العربية السعودية",
      formSending: "جارٍ الإرسال…", formSent: "شكرًا لك! تم إرسال طلبك وسيتواصل معك فريق المبيعات قريبًا.", formError: "عذرًا، تعذّر إرسال الرسالة. راسلنا على البريد أو واتساب.",
      formOk: "تم فتح برنامج البريد برسالتك، اضغط إرسال لإتمام الطلب. ويمكنك التواصل معنا أيضًا عبر واتساب.",
      waMsg: "مرحبًا فاينبلاست، أرغب في عرض سعر لـ: ",
      inquiryProduct: "أنا مهتم بـ: ",
      customTitle: "تحتاج منتجًا خاصًا؟",
      customText: "من تصميم المنتج وتصنيع القالب حتى الإنتاج بكميات كبيرة، يطوّر فريقنا الهندسي عبوات ومكونات حسب مواصفاتك.",
      customBtn: "ناقش مشروعك معنا",
      printCoverSub: "كتالوج المنتجات", printIntro: "حلول بلاستيكية هندسية لقطاعات الأدوية والأغذية والمنظفات والصناعة — صُنع في السعودية منذ 2009.",
      printContents: "المحتويات", printContact: "تواصل معنا", certs: "ISO 9001 • FSSC 22000 • ISO 45001"
    }
  }[LANG];

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function img(path) { return IMG_ROOT + path; }
  function cat(id) { for (var i = 0; i < CATS.length; i++) if (CATS[i].id === id) return CATS[i]; return null; }
  function catName(id) { var c = cat(id); return c ? c[LANG] : ""; }
  function countLabel(n) { return n + " " + (n === 1 ? T.count1 : T.count); }
  function txt(p) { return p[LANG] || p.en; }
  // Each product has its own static page (products/<id>.html), built by tools/build-product-pages.js.
  function productUrl(p) { return "products/" + encodeURIComponent(p.id) + ".html"; }
  function param(name) { var m = new RegExp("[?&]" + name + "=([^&#]*)").exec(location.search); return m ? decodeURIComponent(m[1].replace(/\+/g, " ")) : ""; }
  function waLink(message) { return "https://wa.me/" + COMPANY.whatsapp + (message ? "?text=" + encodeURIComponent(message) : ""); }
  function otherLangUrl() {
    var alt = document.body.getAttribute("data-alt"); // set on the static product pages
    if (alt) return alt;
    var file = location.pathname.split("/").pop() || "index.html";
    return (LANG === "ar" ? "../" : "ar/") + file + location.search + location.hash;
  }

  /* ---------- header & footer ---------- */
  function renderHeader() {
    var el = $("#site-header");
    if (!el) return;
    var links = T.nav.map(function (n) {
      var active = (PAGE === "catalog" || PAGE === "product") && n[0] === "catalog.html" ? ' class="active"' : "";
      return '<li><a href="' + n[0] + '"' + active + ">" + esc(n[1]) + "</a></li>";
    }).join("");
    el.innerHTML =
      '<div class="container header-inner">' +
        '<a class="brand" href="index.html" aria-label="Fineplast">' +
          '<img src="' + img("images/logo.png") + '" alt="Fineplast logo" width="150" height="48">' +
          '<span class="brand-text"><strong>' + esc(T.company) + "</strong><small>" + esc(T.companySub) + "</small></span>" +
        "</a>" +
        '<nav class="main-nav" id="main-nav" aria-label="Main"><ul>' + links + "</ul></nav>" +
        '<div class="header-actions">' +
          '<a class="lang-switch" href="' + otherLangUrl() + '" lang="' + (LANG === "ar" ? "en" : "ar") + '">' + esc(T.other) + "</a>" +
          '<a class="btn btn-primary btn-sm hide-mobile" href="index.html#contact">' + esc(T.quote) + "</a>" +
          '<button class="menu-toggle" id="menu-toggle" aria-label="Menu" aria-expanded="false"><i class="fas fa-bars"></i></button>' +
        "</div>" +
      "</div>";

    var toggle = $("#menu-toggle"), nav = $("#main-nav");
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.innerHTML = open ? '<i class="fas fa-xmark"></i>' : '<i class="fas fa-bars"></i>';
    });
    $all("a", nav).forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.innerHTML = '<i class="fas fa-bars"></i>';
      });
    });
    window.addEventListener("scroll", function () {
      el.classList.toggle("scrolled", window.scrollY > 20);
    }, { passive: true });
  }

  function renderFooter() {
    var el = $("#site-footer");
    if (!el) return;
    var catLinks = CATS.map(function (c) {
      return '<li><a href="catalog.html?cat=' + c.id + '">' + esc(c[LANG]) + "</a></li>";
    }).join("");
    var legal = [];
    if (COMPANY.cr) legal.push(T.cr + ": " + esc(COMPANY.cr));
    if (COMPANY.unified) legal.push(T.unified + ": " + esc(COMPANY.unified));
    if (COMPANY.vat) legal.push(T.vat + ": " + esc(COMPANY.vat));
    el.innerHTML =
      '<div class="container">' +
        '<div class="footer-grid">' +
          '<div class="footer-brand">' +
            '<img src="' + img("images/logo.png") + '" alt="Fineplast" width="160" height="51">' +
            "<p>" + esc(T.footerAbout) + "</p>" +
            '<div class="social-links">' +
              (COMPANY.linkedin ? '<a href="' + esc(COMPANY.linkedin) + '" target="_blank" rel="noopener" aria-label="LinkedIn"><i class="fab fa-linkedin-in"></i></a>' : "") +
              '<a href="' + waLink("") + '" target="_blank" rel="noopener" aria-label="WhatsApp"><i class="fab fa-whatsapp"></i></a>' +
              '<a href="mailto:' + COMPANY.email + '" aria-label="Email"><i class="fas fa-envelope"></i></a>' +
            "</div>" +
          "</div>" +
          '<div class="footer-col"><h4>' + esc(T.quickLinks) + "</h4><ul>" +
            T.nav.map(function (n) { return '<li><a href="' + n[0] + '">' + esc(n[1]) + "</a></li>"; }).join("") +
            '<li><a href="catalog-print.html" target="_blank">' + esc(T.download) + "</a></li>" +
          "</ul></div>" +
          '<div class="footer-col"><h4>' + esc(T.productsH) + "</h4><ul>" + catLinks + "</ul></div>" +
          '<div class="footer-col"><h4>' + esc(T.contactH) + "</h4><ul class=\"footer-contact\">" +
            '<li><i class="fas fa-location-dot"></i><span>' + esc(T.address) + "</span></li>" +
            '<li><i class="fas fa-phone"></i><a href="tel:' + COMPANY.phone + '" dir="ltr">' + COMPANY.phoneDisplay + "</a></li>" +
            '<li><i class="fas fa-mobile-screen"></i><a href="tel:' + COMPANY.mobile + '" dir="ltr">' + COMPANY.mobileDisplay + "</a></li>" +
            '<li><i class="fas fa-envelope"></i><a href="mailto:' + COMPANY.email + '">' + COMPANY.email + "</a></li>" +
          "</ul></div>" +
        "</div>" +
        '<div class="footer-bottom"><p>&copy; ' + new Date().getFullYear() + " " + esc((T.company + " " + T.companySub).replace(/\.$/, "")) + ". " + esc(T.rights) + "</p>" +
          (legal.length ? "<p>" + legal.join(" &nbsp;|&nbsp; ") + "</p>" : "") +
        "</div>" +
      "</div>";
  }

  function renderWhatsAppFab() {
    if (PAGE === "print") return;
    var a = document.createElement("a");
    a.className = "wa-fab";
    a.href = waLink("");
    a.target = "_blank";
    a.rel = "noopener";
    a.setAttribute("aria-label", "WhatsApp");
    a.innerHTML = '<i class="fab fa-whatsapp"></i>';
    document.body.appendChild(a);
  }

  /* ---------- product card ---------- */
  function card(p) {
    var t = txt(p);
    return '<a class="product-card" href="' + productUrl(p) + '" data-cat="' + esc(p.category) + '">' +
      '<div class="pc-image"><img src="' + esc(img(p.image)) + '" alt="' + esc(t.name) + '" loading="lazy"></div>' +
      '<div class="pc-body">' +
        '<span class="pc-cat">' + esc(catName(p.category)) + "</span>" +
        "<h3>" + esc(t.name) + "</h3>" +
        "<p>" + esc(t.short) + "</p>" +
        '<span class="pc-link">' + esc(T.view) + ' <i class="fas fa-arrow-' + (LANG === "ar" ? "left" : "right") + '"></i></span>' +
      "</div></a>";
  }

  /* ---------- home page ---------- */
  function renderHome() {
    var grid = $("#featured-products");
    if (grid) {
      var list = PRODUCTS.filter(function (p) { return p.featured; });
      if (!list.length) list = PRODUCTS.slice(0, 6);
      grid.innerHTML = list.map(card).join("");
    }
    var catGrid = $("#category-tiles");
    if (catGrid) {
      catGrid.innerHTML = CATS.map(function (c) {
        var n = PRODUCTS.filter(function (p) { return p.category === c.id; }).length;
        return '<a class="cat-tile" href="catalog.html?cat=' + c.id + '"><i class="fas ' + c.icon + '"></i><span>' + esc(c[LANG]) + "</span><small>" + esc(countLabel(n)) + "</small></a>";
      }).join("");
    }
    var count = $("#product-count");
    if (count) count.textContent = PRODUCTS.length + "+";

    // Fill product list in the contact form
    var sel = $("#cf-product");
    if (sel) {
      PRODUCTS.forEach(function (p) {
        var o = document.createElement("option");
        o.value = txt(p).name;
        o.textContent = txt(p).name;
        o.setAttribute("data-id", p.id);
        sel.appendChild(o);
      });
      var pre = param("product");
      if (pre) {
        $all("option", sel).forEach(function (o) { if (o.getAttribute("data-id") === pre) o.selected = true; });
        var type = $("#cf-type");
        if (type) type.value = "quotation";
      }
    }
    setupContactForm();
  }

  function setupContactForm() {
    var form = $("#contact-form");
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var f = form.elements;
      var get = function (n) { return f[n] ? f[n].value.trim() : ""; };
      var selText = function (n) { var s = f[n]; return s && s.selectedIndex > 0 ? s.options[s.selectedIndex].text : ""; };
      var lines = [
        (LANG === "ar" ? "الشركة: " : "Company: ") + get("company"),
        (LANG === "ar" ? "الاسم: " : "Contact person: ") + get("name"),
        (LANG === "ar" ? "البريد: " : "Email: ") + get("email"),
        (LANG === "ar" ? "الهاتف: " : "Phone: ") + get("phone"),
        (LANG === "ar" ? "نوع الطلب: " : "Inquiry type: ") + selText("type"),
        (LANG === "ar" ? "القطاع: " : "Industry: ") + selText("industry"),
        (LANG === "ar" ? "المنتج: " : "Product: ") + get("product"),
        "",
        get("message")
      ];
      var subject = (LANG === "ar" ? "طلب من الموقع - " : "Website inquiry - ") + (selText("type") || "") + " - " + get("company");
      var status = $("#form-status");
      var btn = form.querySelector('button[type="submit"]');
      function show(html, ok) {
        if (!status) return;
        status.innerHTML = html;
        status.classList.add("show");
        status.classList.toggle("error", ok === false);
        status.classList.toggle("sending", ok === null);
      }
      var waHtml = ' <a href="' + waLink(lines.join("\n")) + '" target="_blank" rel="noopener"><i class="fab fa-whatsapp"></i> ' + esc(T.whatsapp) + "</a>";

      // 1) Formspree (or any form backend) when configured
      if (COMPANY.formEndpoint) {
        var data = {
          _subject: subject,
          _replyto: get("email"),
          company: get("company"), name: get("name"), email: get("email"), phone: get("phone"),
          inquiry_type: selText("type"), industry: selText("industry"), product: get("product"),
          message: get("message"), language: LANG, page: location.href
        };
        if (form.getAttribute("aria-busy") === "true") return; // no double submission
        form.setAttribute("aria-busy", "true");
        var btnHtml = btn ? btn.innerHTML : "";
        if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> ' + esc(T.formSending); }
        show(esc(T.formSending), null);
        // Give up after 20 s so the visitor is never left waiting without an answer.
        var ctrl = window.AbortController ? new AbortController() : null;
        var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 20000) : null;
        fetch(COMPANY.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: JSON.stringify(data), signal: ctrl ? ctrl.signal : undefined })
          .then(function (res) {
            if (!res.ok) throw new Error("HTTP " + res.status);
            show(esc(T.formSent), true);
            // Lead conversion for GA4: no personal data, only the inquiry category.
            track("generate_lead", { form: "quote", inquiry_type: selText("type") || "", language: LANG });
            form.reset();
          })
          .catch(function () { show(esc(T.formError) + waHtml, false); })
          .then(function () {
            if (timer) clearTimeout(timer);
            form.removeAttribute("aria-busy");
            if (btn) { btn.disabled = false; btn.innerHTML = btnHtml; }
          });
        return;
      }

      // 2) Fallback: open the visitor's email app
      window.location.href = "mailto:" + COMPANY.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n"));
      show(esc(T.formOk) + waHtml, true);
    });
  }

  /* ---------- catalog page ---------- */
  function renderCatalog() {
    var grid = $("#catalog-grid"), filters = $("#catalog-filters"), search = $("#catalog-search"), countEl = $("#catalog-count");
    if (!grid) return;
    var current = param("cat") || "all";
    if (current !== "all" && !cat(current)) current = "all";

    filters.innerHTML = '<button data-cat="all">' + esc(T.all) + " <span>" + PRODUCTS.length + "</span></button>" +
      CATS.map(function (c) {
        var n = PRODUCTS.filter(function (p) { return p.category === c.id; }).length;
        if (!n) return "";
        return '<button data-cat="' + c.id + '"><i class="fas ' + c.icon + '"></i> ' + esc(c[LANG]) + " <span>" + n + "</span></button>";
      }).join("");

    function draw() {
      var q = (search.value || "").toLowerCase().trim();
      $all("button", filters).forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-cat") === current); });
      var list = PRODUCTS.filter(function (p) {
        if (current !== "all" && p.category !== current) return false;
        if (!q) return true;
        var hay = [p.en.name, p.en.short, p.ar.name, p.ar.short, catName(p.category)].concat(p.en.applications || [], p.ar.applications || []).join(" ").toLowerCase();
        return hay.indexOf(q) !== -1;
      });
      grid.innerHTML = list.length ? list.map(card).join("") : '<p class="no-results">' + esc(T.noResults) + "</p>";
      countEl.textContent = countLabel(list.length);
    }
    filters.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      current = b.getAttribute("data-cat");
      var url = current === "all" ? location.pathname : location.pathname + "?cat=" + current;
      if (history.replaceState) history.replaceState(null, "", url);
      $(".lang-switch").href = otherLangUrl();
      draw();
    });
    search.addEventListener("input", draw);
    draw();
  }

  /* ---------- product page ---------- */
  function specTable(specs) {
    return '<table class="spec-table">' + Object.keys(specs || {}).map(function (k) {
      return "<tr><th>" + esc(k) + "</th><td>" + esc(specs[k]) + "</td></tr>";
    }).join("") + "</table>";
  }
  function list(items, icon) {
    return '<ul class="check-list">' + (items || []).map(function (i) {
      return '<li><i class="fas ' + icon + '"></i>' + esc(i) + "</li>";
    }).join("") + "</ul>";
  }

  function renderProduct() {
    var el = $("#product-detail");
    if (!el) return;
    var fixedId = document.body.getAttribute("data-product");
    var id = fixedId || param("id"), p = null;
    for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) p = PRODUCTS[i];
    // Old links (product.html?id=...) move to the product's own page.
    if (p && !fixedId && !param("static")) { location.replace(productUrl(p) + location.hash); return; }
    if (!p) {
      el.innerHTML = '<div class="container"><p class="no-results">' + esc(T.notFound) + ' <a href="catalog.html">' + esc(T.back) + "</a></p></div>";
      return;
    }
    var t = txt(p);
    if (!fixedId) { // static pages already carry their own title and description
      document.title = t.name + " | Fineplast";
      var meta = $('meta[name="description"]');
      if (meta) meta.setAttribute("content", t.short);
    }
    var images = [p.image].concat(p.gallery || []);
    var thumbs = images.length > 1 ? '<div class="thumbs">' + images.map(function (src, i) {
      return '<button class="' + (i === 0 ? "active" : "") + '" data-src="' + esc(img(src)) + '"><img src="' + esc(img(src)) + '" alt=""></button>';
    }).join("") + "</div>" : "";

    var related = PRODUCTS.filter(function (x) { return x.category === p.category && x.id !== p.id; });
    related = related.concat(PRODUCTS.filter(function (x) { return x.category !== p.category && x.id !== p.id; })).slice(0, 4);

    el.innerHTML =
      '<section class="page-hero small"><div class="container">' +
        '<nav class="breadcrumb"><a href="index.html">' + esc(T.home) + '</a><span>/</span><a href="catalog.html">' + esc(T.catalog) + '</a><span>/</span><a href="catalog.html?cat=' + p.category + '">' + esc(catName(p.category)) + "</a></nav>" +
      "</div></section>" +
      '<section class="product-detail"><div class="container">' +
        '<div class="pd-grid">' +
          '<div class="pd-gallery"><div class="pd-main"><img id="pd-main-img" src="' + esc(img(p.image)) + '" alt="' + esc(t.name) + '"></div>' + thumbs + "</div>" +
          '<div class="pd-info">' +
            '<span class="pc-cat">' + esc(catName(p.category)) + "</span>" +
            "<h1>" + esc(t.name) + "</h1>" +
            '<p class="pd-lead">' + esc(t.description) + "</p>" +
            "<h3>" + esc(T.specs) + "</h3>" + specTable(t.specs) +
            '<p class="pd-note"><i class="fas fa-circle-info"></i> ' + esc(T.onRequest) + "</p>" +
            '<div class="pd-actions">' +
              '<a class="btn btn-primary" href="index.html?product=' + encodeURIComponent(p.id) + '#contact"><i class="fas fa-file-invoice"></i> ' + esc(T.quote) + "</a>" +
              '<a class="btn btn-whatsapp" target="_blank" rel="noopener" href="' + waLink(T.waMsg + t.name) + '"><i class="fab fa-whatsapp"></i> ' + esc(T.whatsapp) + "</a>" +
            "</div>" +
          "</div>" +
        "</div>" +
        '<div class="pd-lists">' +
          '<div class="pd-box"><h3><i class="fas fa-star"></i> ' + esc(T.features) + "</h3>" + list(t.features, "fa-check") + "</div>" +
          '<div class="pd-box"><h3><i class="fas fa-industry"></i> ' + esc(T.apps) + "</h3>" + list(t.applications, "fa-angle-" + (LANG === "ar" ? "left" : "right")) + "</div>" +
        "</div>" +
        '<div class="related"><h2>' + esc(T.related) + '</h2><div class="products-grid">' + related.map(card).join("") + "</div></div>" +
      "</div></section>";

    $all(".thumbs button", el).forEach(function (b) {
      b.addEventListener("click", function () {
        $("#pd-main-img").src = b.getAttribute("data-src");
        $all(".thumbs button", el).forEach(function (x) { x.classList.remove("active"); });
        b.classList.add("active");
      });
    });
  }

  /* ---------- printable catalog ---------- */
  function renderPrint() {
    var el = $("#print-catalog");
    if (!el) return;
    var logo = img("images/logo.png");
    var contents = CATS.map(function (c) {
      var items = PRODUCTS.filter(function (p) { return p.category === c.id; });
      if (!items.length) return "";
      return '<div class="toc-cat"><h4><i class="fas ' + c.icon + '"></i> ' + esc(c[LANG]) + "</h4><ul>" +
        items.map(function (p) { return "<li>" + esc(txt(p).name) + "</li>"; }).join("") + "</ul></div>";
    }).join("");

    var pages = "";
    CATS.forEach(function (c) {
      PRODUCTS.filter(function (p) { return p.category === c.id; }).forEach(function (p) {
        var t = txt(p);
        pages +=
          '<section class="sheet product-sheet">' +
            '<header class="sheet-head"><img src="' + logo + '" alt="Fineplast"><span><i class="fas ' + c.icon + '"></i> ' + esc(c[LANG]) + "</span></header>" +
            '<div class="ps-body">' +
              '<div class="ps-image"><img src="' + esc(img(p.image)) + '" alt="' + esc(t.name) + '"></div>' +
              '<div class="ps-info">' +
                "<h2>" + esc(t.name) + "</h2>" +
                '<p class="ps-desc">' + esc(t.description) + "</p>" +
                "<h3>" + esc(T.specs) + "</h3>" + specTable(t.specs) +
              "</div>" +
            "</div>" +
            '<div class="ps-lists">' +
              "<div><h3>" + esc(T.features) + "</h3>" + list(t.features, "fa-check") + "</div>" +
              "<div><h3>" + esc(T.apps) + "</h3>" + list(t.applications, "fa-angle-" + (LANG === "ar" ? "left" : "right")) + "</div>" +
            "</div>" +
            '<footer class="sheet-foot"><span>' + COMPANY.email + '</span><span dir="ltr">' + COMPANY.phoneDisplay + " | " + COMPANY.mobileDisplay + "</span><span>fineplastsa.com</span></footer>" +
          "</section>";
      });
    });

    el.innerHTML =
      '<div class="print-toolbar no-print"><a class="btn btn-outline" href="catalog.html">&larr; ' + esc(T.back) + '</a><button class="btn btn-primary" id="print-btn"><i class="fas fa-file-pdf"></i> ' + esc(T.printNow) + "</button></div>" +
      '<section class="sheet cover">' +
        '<div class="cover-top"><img src="' + logo + '" alt="Fineplast"></div>' +
        '<div class="cover-mid"><h1>' + esc(T.printCoverSub) + "</h1><p>" + esc(T.printIntro) + '</p><div class="cover-certs">' + esc(T.certs) + "</div></div>" +
        '<div class="cover-img"><img src="' + img("images/factory-exterior.jpg") + '" alt=""></div>' +
        '<div class="cover-foot"><strong>' + esc(T.company + " " + T.companySub) + "</strong><span>" + new Date().getFullYear() + "</span></div>" +
      "</section>" +
      '<section class="sheet toc">' +
        '<header class="sheet-head"><img src="' + logo + '" alt="Fineplast"><span>' + esc(T.printContents) + "</span></header>" +
        "<h2>" + esc(T.printContents) + '</h2><div class="toc-grid">' + contents + "</div>" +
        '<div class="toc-about"><img src="' + img("images/production-floor.jpg") + '" alt=""><p>' + esc(T.footerAbout) + "</p></div>" +
      "</section>" +
      pages +
      '<section class="sheet back-cover">' +
        '<img class="bc-logo" src="' + logo + '" alt="Fineplast">' +
        "<h2>" + esc(T.printContact) + "</h2>" +
        '<ul class="bc-contact">' +
          '<li><i class="fas fa-location-dot"></i>' + esc(T.address) + "</li>" +
          '<li><i class="fas fa-phone"></i><span dir="ltr">' + COMPANY.phoneDisplay + "</span></li>" +
          '<li><i class="fab fa-whatsapp"></i><span dir="ltr">' + COMPANY.mobileDisplay + "</span></li>" +
          '<li><i class="fas fa-envelope"></i>' + COMPANY.email + "</li>" +
        "</ul>" +
        '<p class="bc-custom"><strong>' + esc(T.customTitle) + "</strong><br>" + esc(T.customText) + "</p>" +
      "</section>";
    $("#print-btn").addEventListener("click", function () { window.print(); });

    // Shrink the text of any product page whose content is too long for one A4 sheet,
    // so nothing is cut off when saving as PDF (long descriptions / many specs).
    function fitSheets() {
      $all(".product-sheet", el).forEach(function (sheet) {
        var size = 11;
        sheet.style.fontSize = size + "pt";
        while (sheet.scrollHeight > sheet.clientHeight + 1 && size > 7) {
          size -= 0.25;
          sheet.style.fontSize = size + "pt";
        }
      });
    }
    fitSheets();
    window.addEventListener("load", fitSheets);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitSheets);
    window.addEventListener("beforeprint", fitSheets);
  }

  /* ---------- reveal on scroll ---------- */
  function setupReveal() {
    if (!("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    $all(".reveal").forEach(function (n) { io.observe(n); });
  }

  renderHeader();
  renderFooter();
  if (PAGE === "home") renderHome();
  if (PAGE === "catalog") renderCatalog();
  if (PAGE === "product") renderProduct();
  if (PAGE === "print") renderPrint();
  renderWhatsAppFab();
  setupReveal();
})();
