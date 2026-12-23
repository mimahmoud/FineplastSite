/* =====================================================================
   FINEPLAST PRODUCT CATALOG DATA
   ---------------------------------------------------------------------
   This is the ONLY file you need to edit to add, change or remove a
   product. Every page (home page, catalog, product page, printable
   catalog) in English and Arabic is built from this list.

   HOW TO ADD A NEW PRODUCT
   1. Put the product photo in:  images/products/
      (use a simple name without spaces, e.g. "oil-bottle-1l.jpg",
       white background, about 1000-1200 px)
   2. Copy one of the product blocks below (from "{" to "},"),
      paste it at the end of the list, and change the values.
   3. "id" must be unique, lowercase, no spaces (it becomes the page link).
   4. "category" must be one of the ids in FP_CATEGORIES below.
   5. Save the file and refresh the website.
   6. Run  node tools/build-product-pages.js  to create the product's own
      page (products/<id>.html, EN + AR) and update sitemap.xml.

   Tip: any spec you do not know yet can be removed from "specs";
   the row will simply not appear.
   ===================================================================== */

window.FP_CATEGORIES = [
  { id: "pharma",     icon: "fa-prescription-bottle-medical", en: "Pharmaceutical & Medical", ar: "الأدوية والمستلزمات الطبية" },
  { id: "food",       icon: "fa-utensils",                    en: "Food & Beverage",          ar: "الأغذية والمشروبات" },
  { id: "household",  icon: "fa-pump-soap",                   en: "Household & Hygiene",      ar: "المنظفات والعناية المنزلية" },
  { id: "industrial", icon: "fa-industry",                    en: "Industrial & Chemical",    ar: "الصناعة والكيماويات" },
  { id: "closures",   icon: "fa-circle-dot",                  en: "Caps & Closures",          ar: "الأغطية والسدادات" },
  { id: "technical",  icon: "fa-gears",                       en: "Engineering Components",   ar: "مكونات هندسية" }
];

window.FP_PRODUCTS = [
  {
    id: "irrigation-bottle-1l",
    category: "pharma",
    featured: true,
    image: "images/products/irrigation-bottle-1l.jpg",
    gallery: ["images/products/irrigation-bottle-1l-2.jpg"],
    en: {
      name: "1L Surgical Irrigation Bottle",
      short: "Pharmaceutical-grade 1000 ml bottle for surgical irrigation solutions, produced under controlled, clean conditions.",
      description: "A 1000 ml bottle designed for sterile surgical irrigation and pharmaceutical solutions. Produced in a controlled production environment with strict hygiene practices, visual inspection and batch traceability to meet the expectations of pharmaceutical filling lines.",
      specs: {
        "Capacity": "1000 ml",
        "Process": "Extrusion blow molding",
        "Material": "Medical-grade polyolefin (HDPE / PP per requirement)",
        "Colour": "Natural / translucent",
        "Neck finish": "Matched to customer closure"
      },
      features: ["Clean, controlled production environment", "Uniform wall thickness and clarity", "Batch traceability", "COA / COC documentation on request"],
      applications: ["Surgical irrigation solutions", "Pharmaceutical liquids", "Medical supply chains"]
    },
    ar: {
      name: "عبوة ري جراحي 1 لتر",
      short: "عبوة دوائية سعة 1000 مل لمحاليل الري الجراحي، تُنتج في بيئة نظيفة ومُتحكم بها.",
      description: "عبوة بسعة 1000 مل مصممة لمحاليل الري الجراحي والمحاليل الدوائية. تُنتج في بيئة إنتاج مُتحكم بها مع ممارسات نظافة صارمة وفحص بصري وتتبع كامل للدُفعات بما يتوافق مع متطلبات خطوط التعبئة الدوائية.",
      specs: {
        "السعة": "1000 مل",
        "طريقة التصنيع": "النفخ بالبثق",
        "الخامة": "بولي أوليفين طبي (HDPE / PP حسب الطلب)",
        "اللون": "طبيعي / شفاف",
        "الفوهة": "حسب غطاء العميل"
      },
      features: ["بيئة إنتاج نظيفة ومُتحكم بها", "سُمك جدار منتظم ووضوح عالٍ", "تتبع الدُفعات", "شهادات COA / COC عند الطلب"],
      applications: ["محاليل الري الجراحي", "السوائل الدوائية", "سلاسل الإمداد الطبية"]
    }
  },

  {
    id: "jerrycan-5-10l",
    category: "food",
    featured: true,
    image: "images/products/jerrycan-5-10l.jpg",
    gallery: [],
    en: {
      name: "5L & 10L Jerrycans",
      short: "Food and pharmaceutical grade HDPE jerrycans with consistent wall thickness and leak-tight sealing.",
      description: "Compact HDPE jerrycans in 5 and 10 litre sizes with an ergonomic handle and tamper-evident screw cap. Optimised wall distribution gives strength with efficient material use, suitable for food ingredients, edible oils, pharmaceutical and hygiene liquids.",
      specs: {
        "Capacity": "5 L and 10 L",
        "Process": "Extrusion blow molding",
        "Material": "HDPE (food grade)",
        "Colour": "Natural / white, custom colours on request",
        "Closure": "Screw cap with tamper-evident band"
      },
      features: ["Leak-tight sealing", "Ergonomic handle", "Stackable, pallet-friendly design", "Custom colours and embossing"],
      applications: ["Edible oils and food ingredients", "Pharmaceutical and hygiene liquids", "Industrial liquids"]
    },
    ar: {
      name: "جراكن 5 و 10 لتر",
      short: "جراكن HDPE بدرجة غذائية ودوائية بسُمك جدار منتظم وإحكام تام ضد التسريب.",
      description: "جراكن HDPE بسعة 5 و 10 لتر بمقبض مريح وغطاء لولبي بحلقة أمان. توزيع مُحسّن لسُمك الجدار يمنح قوة عالية مع استهلاك اقتصادي للخامة، ومناسبة للمكونات الغذائية والزيوت والسوائل الدوائية ومنتجات النظافة.",
      specs: {
        "السعة": "5 لتر و 10 لتر",
        "طريقة التصنيع": "النفخ بالبثق",
        "الخامة": "HDPE بدرجة غذائية",
        "اللون": "طبيعي / أبيض، وألوان أخرى حسب الطلب",
        "الغطاء": "غطاء لولبي بحلقة أمان"
      },
      features: ["إحكام تام ضد التسريب", "مقبض مريح", "تصميم قابل للتستيف على الطبالي", "ألوان وشعارات بارزة حسب الطلب"],
      applications: ["الزيوت والمكونات الغذائية", "السوائل الدوائية ومنتجات النظافة", "السوائل الصناعية"]
    }
  },

  {
    id: "jerrycan-9-10l",
    category: "food",
    featured: true,
    image: "images/products/jerrycan-9-10l.jpg",
    gallery: [],
    en: {
      name: "9L & 10L Panel Jerrycans",
      short: "High-volume HDPE jerrycans with label panel for FMCG and industrial customers.",
      description: "Rectangular HDPE jerrycans in 9 and 10 litre sizes with a recessed label panel and reinforcing ribs. Proven in high-volume FMCG and industrial supply chains, with efficient pallet utilisation and strong top-load performance.",
      specs: {
        "Capacity": "9 L and 10 L",
        "Process": "Extrusion blow molding",
        "Material": "HDPE",
        "Colour": "White, yellow and custom colours",
        "Closure": "Screw cap"
      },
      features: ["Recessed label panel", "Reinforcing ribs for top-load strength", "Efficient pallet utilisation", "Custom colours"],
      applications: ["Edible oils and ghee", "Detergents and cleaning liquids", "Industrial liquids"]
    },
    ar: {
      name: "جراكن 9 و 10 لتر بلوحة ملصق",
      short: "جراكن HDPE بإنتاج كميات كبيرة لعملاء السلع الاستهلاكية والصناعة مع مساحة للملصق.",
      description: "جراكن HDPE مستطيلة بسعة 9 و 10 لتر بلوحة غائرة للملصق وأضلاع تقوية. أثبتت كفاءتها في سلاسل إمداد السلع الاستهلاكية والصناعة، مع استغلال أمثل للطبالي وتحمل عالٍ للضغط العلوي.",
      specs: {
        "السعة": "9 لتر و 10 لتر",
        "طريقة التصنيع": "النفخ بالبثق",
        "الخامة": "HDPE",
        "اللون": "أبيض، أصفر، وألوان حسب الطلب",
        "الغطاء": "غطاء لولبي"
      },
      features: ["لوحة غائرة للملصق", "أضلاع تقوية لتحمل الضغط", "استغلال أمثل للطبالي", "ألوان حسب الطلب"],
      applications: ["الزيوت والسمن", "المنظفات وسوائل التنظيف", "السوائل الصناعية"]
    }
  },

  {
    id: "jerrycan-17-30l",
    category: "industrial",
    featured: true,
    image: "images/products/jerrycan-17-30l.jpg",
    gallery: [],
    en: {
      name: "17L to 30L Jerrycans",
      short: "Heavy-duty HDPE jerrycans for bulk food, chemical and industrial liquids.",
      description: "Large HDPE jerrycans from 17 up to 30 litres with an integrated handle and wide screw neck. Designed for bulk transport and storage of food concentrates, chemicals and industrial liquids, with stackable geometry and robust drop performance.",
      specs: {
        "Capacity": "17 L, 20 L, 25 L and 30 L",
        "Process": "Extrusion blow molding",
        "Material": "HDPE",
        "Colour": "Blue, white, natural and custom colours",
        "Closure": "Screw cap, vented options on request",
        "Options": "UN marking (where required)"
      },
      features: ["Heavy-duty construction", "Stackable design", "Integrated handle", "UN marking option"],
      applications: ["Food concentrates and syrups", "Chemicals and detergents", "Agrochemicals and industrial liquids"]
    },
    ar: {
      name: "جراكن من 17 إلى 30 لتر",
      short: "جراكن HDPE شديدة التحمل للسوائل الغذائية والكيميائية والصناعية بالجملة.",
      description: "جراكن HDPE كبيرة من 17 حتى 30 لتر بمقبض مدمج وفوهة لولبية واسعة. مصممة لنقل وتخزين المركزات الغذائية والكيماويات والسوائل الصناعية، بتصميم قابل للتستيف وتحمل عالٍ للسقوط.",
      specs: {
        "السعة": "17، 20، 25 و 30 لتر",
        "طريقة التصنيع": "النفخ بالبثق",
        "الخامة": "HDPE",
        "اللون": "أزرق، أبيض، طبيعي وألوان حسب الطلب",
        "الغطاء": "غطاء لولبي، مع خيار التهوية عند الطلب",
        "خيارات": "علامة UN (عند الحاجة)"
      },
      features: ["تحمل عالٍ", "قابلة للتستيف", "مقبض مدمج", "خيار علامة UN"],
      applications: ["المركزات الغذائية والشراب", "الكيماويات والمنظفات", "المبيدات والسوائل الصناعية"]
    }
  },

  {
    id: "ketchup-jerrycan-5kg",
    category: "food",
    featured: true,
    image: "images/products/ketchup-jerrycan-5kg.jpg",
    gallery: [],
    en: {
      name: "5 kg Ketchup & Sauces Jerrycan",
      short: "Food-grade HDPE jerrycan for ketchup and sauces in food-service packs.",
      description: "A food-grade 5 kg HDPE jerrycan made for ketchup, sauces and dressings in the food-service (HORECA) segment. Comfortable handle, wide pouring neck and bright custom colours for strong shelf identity.",
      specs: {
        "Capacity": "5 kg",
        "Process": "Extrusion blow molding",
        "Material": "HDPE (food grade)",
        "Colour": "Red and custom colours",
        "Closure": "Screw cap"
      },
      features: ["Food contact compliant", "Wide neck for easy filling and pouring", "Strong handle", "Custom colours"],
      applications: ["Ketchup & sauces", "Dressings and condiments", "Food-service (HORECA) packs"]
    },
    ar: {
      name: "جركن كاتشاب وصوصات 5 كجم",
      short: "جركن HDPE بدرجة غذائية للكاتشاب والصوصات لقطاع خدمات الطعام.",
      description: "جركن HDPE بدرجة غذائية سعة 5 كجم مخصص للكاتشاب والصوصات في قطاع المطاعم والفنادق. مقبض مريح وفوهة واسعة للصب وألوان مميزة حسب هوية العلامة.",
      specs: {
        "السعة": "5 كجم",
        "طريقة التصنيع": "النفخ بالبثق",
        "الخامة": "HDPE بدرجة غذائية",
        "اللون": "أحمر وألوان حسب الطلب",
        "الغطاء": "غطاء لولبي"
      },
      features: ["مطابق لملامسة الغذاء", "فوهة واسعة للتعبئة والصب", "مقبض قوي", "ألوان حسب الطلب"],
      applications: ["الكاتشاب والصوصات", "التتبيلات والصلصات", "عبوات المطاعم والفنادق"]
    }
  },

  {
    id: "mayonnaise-jar",
    category: "food",
    featured: true,
    image: "images/products/mayonnaise-jar.jpg",
    gallery: ["images/products/mayonnaise-jar-2.jpg"],
    en: {
      name: "Wide-Mouth Mayonnaise Jar",
      short: "Food-grade wide-mouth jar with screw lid for mayonnaise, ranch and dressings.",
      description: "A wide-mouth HDPE jar with a matching screw lid, ideal for mayonnaise, ranch, dressings, spreads and other viscous foods. The wide opening allows easy filling and scooping, with lids available in several colours.",
      specs: {
        "Process": "Extrusion blow molding (jar) + injection molding (lid)",
        "Material": "HDPE jar, PP / HDPE lid (food grade)",
        "Colour": "White jar; red, blue or white lid",
        "Closure": "Wide screw lid"
      },
      features: ["Wide mouth for easy filling and scooping", "Secure screw lid", "Lid colours to match your brand", "Food contact compliant"],
      applications: ["Mayonnaise, ranch and dressings", "Spreads and pastes", "Food-service packs"]
    },
    ar: {
      name: "برطمان مايونيز واسع الفوهة",
      short: "برطمان بدرجة غذائية بفوهة واسعة وغطاء لولبي للمايونيز والرانش والصلصات.",
      description: "برطمان HDPE بفوهة واسعة وغطاء لولبي مطابق، مثالي للمايونيز والرانش والصلصات والمعجونات والأغذية الكثيفة. الفوهة الواسعة تسهّل التعبئة والاستخدام، مع أغطية متوفرة بعدة ألوان.",
      specs: {
        "طريقة التصنيع": "النفخ بالبثق (البرطمان) + الحقن (الغطاء)",
        "الخامة": "برطمان HDPE وغطاء PP / HDPE بدرجة غذائية",
        "اللون": "برطمان أبيض، غطاء أحمر أو أزرق أو أبيض",
        "الغطاء": "غطاء لولبي واسع"
      },
      features: ["فوهة واسعة لسهولة التعبئة والاستخدام", "غطاء لولبي محكم", "ألوان أغطية تناسب علامتك", "مطابق لملامسة الغذاء"],
      applications: ["المايونيز، الرانش، والصلصات", "المعجونات والدهانات الغذائية", "عبوات المطاعم"]
    }
  },

  {
    id: "antiseptic-bottles",
    category: "household",
    featured: true,
    image: "images/products/antiseptic-bottles.jpg",
    gallery: [],
    en: {
      name: "Antiseptic & Disinfectant Bottles",
      short: "Translucent bottles for antiseptic and disinfectant liquids, with and without handle.",
      description: "A family of translucent bottles for antiseptic and disinfectant products, including a large size with an integrated handle and a compact flat bottle. The translucent body shows the fill level, and the screw cap gives a leak-proof seal.",
      specs: {
        "Sizes": "Large (with handle) and compact sizes",
        "Process": "Extrusion blow molding",
        "Material": "PP / HDPE",
        "Colour": "Natural translucent, custom colours on request",
        "Closure": "Leak-proof screw cap"
      },
      features: ["Translucent body shows fill level", "Integrated handle on large size", "Leak-proof screw cap", "Chemical resistant"],
      applications: ["Antiseptic liquids", "Disinfectants", "Personal and household hygiene"]
    },
    ar: {
      name: "عبوات المطهرات والمعقمات",
      short: "عبوات شفافة للمطهرات والمعقمات، بمقبض وبدون مقبض.",
      description: "مجموعة عبوات شفافة لمنتجات المطهرات والمعقمات، تشمل حجمًا كبيرًا بمقبض مدمج وعبوة مسطحة صغيرة. الجسم الشفاف يُظهر مستوى التعبئة، والغطاء اللولبي يمنع التسريب.",
      specs: {
        "الأحجام": "حجم كبير بمقبض وأحجام صغيرة",
        "طريقة التصنيع": "النفخ بالبثق",
        "الخامة": "PP / HDPE",
        "اللون": "شفاف طبيعي، وألوان حسب الطلب",
        "الغطاء": "غطاء لولبي مانع للتسريب"
      },
      features: ["جسم شفاف يُظهر مستوى التعبئة", "مقبض مدمج في الحجم الكبير", "غطاء مانع للتسريب", "مقاوم للمواد الكيميائية"],
      applications: ["المطهرات", "المعقمات", "النظافة الشخصية والمنزلية"]
    }
  },

  {
    id: "detergent-bottles",
    category: "household",
    featured: false,
    image: "images/products/detergent-bottles.jpg",
    gallery: [],
    en: {
      name: "Liquid Detergent Bottles",
      short: "Ergonomic HDPE bottles with handle and measuring cap for liquid detergents.",
      description: "An ergonomic HDPE bottle with an integrated handle and dosing cap for liquid laundry detergents and fabric softeners. Its modern, curved shape gives strong shelf presence while remaining easy to grip and pour.",
      specs: {
        "Process": "Extrusion blow molding",
        "Material": "HDPE",
        "Colour": "White and custom colours",
        "Closure": "Measuring / dosing cap"
      },
      features: ["Integrated ergonomic handle", "Dosing cap", "Modern shelf-appealing shape", "Chemical resistant"],
      applications: ["Laundry detergents", "Fabric softeners", "Household cleaning liquids"]
    },
    ar: {
      name: "عبوات المنظفات السائلة",
      short: "عبوات HDPE بمقبض مريح وغطاء معايرة للمنظفات السائلة.",
      description: "عبوة HDPE بتصميم مريح ومقبض مدمج وغطاء معايرة لمنظفات الغسيل ومنعّمات الأقمشة. شكلها العصري المنحني يمنحها حضورًا قويًا على الرف مع سهولة الإمساك والصب.",
      specs: {
        "طريقة التصنيع": "النفخ بالبثق",
        "الخامة": "HDPE",
        "اللون": "أبيض وألوان حسب الطلب",
        "الغطاء": "غطاء معايرة"
      },
      features: ["مقبض مدمج مريح", "غطاء معايرة", "تصميم عصري جذاب", "مقاوم للمواد الكيميائية"],
      applications: ["منظفات الغسيل", "منعّمات الأقمشة", "سوائل التنظيف المنزلي"]
    }
  },

  {
    id: "dishwash-bottles",
    category: "household",
    featured: false,
    image: "images/products/dishwash-bottles.jpg",
    gallery: [],
    en: {
      name: "Dishwashing Liquid Bottles",
      short: "Slim HDPE squeeze bottles with flip-top cap for dishwashing liquids.",
      description: "A slim, easy-grip HDPE squeeze bottle with a flip-top dispensing cap, designed for dishwashing liquids and similar household products.",
      specs: {
        "Process": "Extrusion blow molding",
        "Material": "HDPE",
        "Colour": "White and custom colours",
        "Closure": "Flip-top dispensing cap"
      },
      features: ["Easy-grip slim shape", "Flip-top cap for controlled dispensing", "Squeezable body", "Custom colours"],
      applications: ["Dishwashing liquids", "Household cleaners", "Liquid soaps"]
    },
    ar: {
      name: "عبوات سائل غسيل الأطباق",
      short: "عبوات HDPE نحيفة قابلة للضغط بغطاء قلاب لسوائل غسيل الأطباق.",
      description: "عبوة HDPE نحيفة سهلة الإمساك وقابلة للضغط بغطاء قلاب للتحكم في الكمية، مصممة لسوائل غسيل الأطباق والمنتجات المنزلية المشابهة.",
      specs: {
        "طريقة التصنيع": "النفخ بالبثق",
        "الخامة": "HDPE",
        "اللون": "أبيض وألوان حسب الطلب",
        "الغطاء": "غطاء قلاب (Flip-top)"
      },
      features: ["شكل نحيف سهل الإمساك", "غطاء قلاب للتحكم في الكمية", "جسم قابل للضغط", "ألوان حسب الطلب"],
      applications: ["سائل غسيل الأطباق", "منظفات منزلية", "الصابون السائل"]
    }
  },

  {
    id: "caps-closures",
    category: "closures",
    featured: true,
    image: "images/products/caps-closures.jpg",
    gallery: [],
    en: {
      name: "Caps & Closures",
      short: "Injection-molded caps and closures for jerrycans, bottles and jars.",
      description: "A wide range of injection-molded caps and closures for jerrycans, bottles and jars, including screw caps, tamper-evident caps, flip-tops and large lids. Multi-cavity tooling and automated handling deliver repeatable sealing performance at high volume.",
      specs: {
        "Process": "Injection molding",
        "Material": "PP / HDPE / LDPE",
        "Types": "Screw, tamper-evident, flip-top, wide lids",
        "Colour": "Any colour (masterbatch matching)"
      },
      features: ["Consistent sealing performance", "Tamper-evident options", "Colour matching to your brand", "Matched to our containers or your neck finish"],
      applications: ["Jerrycans and bottles", "Food jars", "Pharmaceutical and chemical containers"]
    },
    ar: {
      name: "الأغطية والسدادات",
      short: "أغطية وسدادات بتقنية الحقن للجراكن والعبوات والبرطمانات.",
      description: "تشكيلة واسعة من الأغطية والسدادات المصنعة بالحقن للجراكن والعبوات والبرطمانات، تشمل الأغطية اللولبية وأغطية الأمان والأغطية القلابة والأغطية الواسعة. قوالب متعددة التجاويف ومناولة آلية لأداء إحكام ثابت بكميات كبيرة.",
      specs: {
        "طريقة التصنيع": "الحقن",
        "الخامة": "PP / HDPE / LDPE",
        "الأنواع": "لولبي، بحلقة أمان، قلاب، أغطية واسعة",
        "اللون": "أي لون (مطابقة ألوان الماستر باتش)"
      },
      features: ["أداء إحكام ثابت", "خيارات بحلقة أمان", "مطابقة ألوان علامتك", "متوافقة مع عبواتنا أو فوهة عبوتك"],
      applications: ["الجراكن والعبوات", "برطمانات الأغذية", "العبوات الدوائية والكيميائية"]
    }
  },

  {
    id: "pvc-pipe-casings",
    category: "technical",
    featured: false,
    image: "images/products/pvc-pipe-casings.jpg",
    gallery: [],
    en: {
      name: "PVC Casings for Steel Pipe Fittings",
      short: "Injection-molded PVC casings and sleeves that protect steel pipe fittings.",
      description: "Injection-molded PVC casings, sleeves and reducers that protect and finish steel pipe fittings in industrial installations. Produced in multiple diameters to customer drawings, with good chemical and weather resistance.",
      specs: {
        "Process": "Injection molding",
        "Material": "PVC",
        "Sizes": "Multiple diameters, to customer drawings",
        "Colour": "Grey and custom colours"
      },
      features: ["Protects steel fittings from corrosion and damage", "Made to customer drawings", "Weather and chemical resistant", "Multiple diameters"],
      applications: ["Steel pipe fittings", "Industrial piping installations", "Construction projects"]
    },
    ar: {
      name: "جلب PVC لوصلات المواسير الحديد",
      short: "جلب وأكمام PVC بتقنية الحقن لحماية وصلات المواسير الحديد.",
      description: "جلب وأكمام ومُصغّرات PVC مصنعة بالحقن لحماية وتشطيب وصلات المواسير الحديد في التركيبات الصناعية. تُنتج بأقطار متعددة حسب رسومات العميل، مع مقاومة جيدة للمواد الكيميائية والعوامل الجوية.",
      specs: {
        "طريقة التصنيع": "الحقن",
        "الخامة": "PVC",
        "الأحجام": "أقطار متعددة حسب رسومات العميل",
        "اللون": "رمادي وألوان حسب الطلب"
      },
      features: ["تحمي الوصلات الحديد من التآكل والتلف", "تُصنع حسب رسومات العميل", "مقاومة للعوامل الجوية والكيماويات", "أقطار متعددة"],
      applications: ["وصلات المواسير الحديد", "شبكات المواسير الصناعية", "مشاريع البناء"]
    }
  },

  {
    id: "signboards-labels",
    category: "technical",
    featured: false,
    image: "images/products/signboards-labels.jpg",
    gallery: [],
    en: {
      name: "Sign Boards & Identification Tags",
      short: "Injection-molded plastic sign boards, panels and tags for electrical and industrial use.",
      description: "Injection-molded plastic sign boards, mounting panels and identification tags for electrical panels, equipment and industrial sites. Produced to customer drawings with precise cut-outs, in high-visibility colours.",
      specs: {
        "Process": "Injection molding",
        "Material": "PVC / engineering plastics",
        "Sizes": "To customer drawings",
        "Colour": "Yellow and custom high-visibility colours"
      },
      features: ["Precise cut-outs and mounting holes", "High-visibility colours", "Durable and weather resistant", "Made to customer drawings"],
      applications: ["Electrical panels and switchgear", "Equipment identification", "Industrial and utility sites"]
    },
    ar: {
      name: "لوحات وبطاقات تعريف",
      short: "لوحات وبطاقات تعريف بلاستيكية بتقنية الحقن للاستخدامات الكهربائية والصناعية.",
      description: "لوحات وألواح تثبيت وبطاقات تعريف بلاستيكية مصنعة بالحقن للوحات الكهربائية والمعدات والمواقع الصناعية. تُنتج حسب رسومات العميل بفتحات دقيقة وألوان عالية الوضوح.",
      specs: {
        "طريقة التصنيع": "الحقن",
        "الخامة": "PVC / بلاستيك هندسي",
        "الأحجام": "حسب رسومات العميل",
        "اللون": "أصفر وألوان عالية الوضوح حسب الطلب"
      },
      features: ["فتحات وثقوب تثبيت دقيقة", "ألوان عالية الوضوح", "متينة ومقاومة للعوامل الجوية", "تُصنع حسب رسومات العميل"],
      applications: ["اللوحات والمفاتيح الكهربائية", "تعريف المعدات", "المواقع الصناعية والمرافق"]
    }
  }
];
