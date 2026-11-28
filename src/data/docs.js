// Technical documents library — TDS (technical data sheets) and SDS
// (safety data sheets) for the main product lines. Card titles and
// descriptions are localized in all 12 site languages (en/zh inline,
// the other ten in the t/d maps); the PDF files themselves are the
// English editions and live under /uploads/docs/ on the site
// (backend-served uploads), so they are not part of the frontend build.
// Per-card language links (Ryan 2026-11-28): each language link must
// open a REAL document in that language — a link is rendered only
// when the doc's `files` map has that language (English is `file`).
// Documents are never machine-translated: versions are the factory
// originals or carefully translated editions marked "for reference
// only — the English edition is authoritative".
export const DOC_LANGS = [
  { code: 'zh', label: '中文' },
  { code: 'en', label: 'English' },
  { code: 'es', label: 'Español' },
  { code: 'fr', label: 'Français' },
  { code: 'pt', label: 'Português' },
  { code: 'id', label: 'Bahasa Indonesia' },
  { code: 'ms', label: 'Bahasa Melayu' },
  { code: 'vi', label: 'Tiếng Việt' },
  { code: 'th', label: 'ไทย' },
  { code: 'ar', label: 'العربية' },
  { code: 'ru', label: 'Русский' },
  { code: 'de', label: 'Deutsch' }
]

export const VIEW_BTN = {
  es: 'Ver en línea', fr: 'Voir en ligne', pt: 'Ver online',
  id: 'Lihat online', ms: 'Lihat dalam talian', vi: 'Xem trực tuyến',
  th: 'ดูออนไลน์', ar: 'عرض عبر الإنترنت', ru: 'Смотреть онлайн', de: 'Online ansehen'
}

export const DOC_PAGES = {
  tds: {
    title: 'Technical Data Sheets (TDS)',
    titleZh: '技术数据表（TDS）',
    titleI: {
      es: 'Fichas técnicas (TDS)', fr: 'Fiches techniques (TDS)', pt: 'Fichas técnicas (TDS)',
      id: 'Lembar Data Teknis (TDS)', ms: 'Lembaran Data Teknikal (TDS)', vi: 'Bảng dữ liệu kỹ thuật (TDS)',
      th: 'เอกสารข้อมูลทางเทคนิค (TDS)', ar: 'أوراق البيانات الفنية (TDS)', ru: 'Технические паспорта (TDS)', de: 'Technische Datenblätter (TDS)'
    },
    sub: 'Mixing ratios, application, drying and curing data for our main product lines — the same documents we send to distributors and importers.',
    subZh: '主要产品线的配比、施工、干燥与固化数据 —— 与我们发给经销商和进口商的同一套文件。',
    subI: {
      es: 'Datos de mezcla, aplicación, secado y curado de nuestras principales líneas de productos: los mismos documentos que enviamos a distribuidores e importadores.',
      fr: "Données de mélange, d'application, de séchage et de durcissement pour nos principales gammes de produits — les mêmes documents que nous envoyons aux distributeurs et importateurs.",
      pt: 'Dados de mistura, aplicação, secagem e cura das nossas principais linhas de produtos — os mesmos documentos que enviamos a distribuidores e importadores.',
      id: 'Data pencampuran, aplikasi, pengeringan, dan pengerasan untuk lini produk utama kami — dokumen yang sama yang kami kirim ke distributor dan importir.',
      ms: 'Data bancuhan, aplikasi, pengeringan dan pengawetan untuk rangkaian produk utama kami — dokumen yang sama yang kami hantar kepada pengedar dan pengimport.',
      vi: 'Dữ liệu pha trộn, thi công, khô và đóng rắn cho các dòng sản phẩm chính của chúng tôi — cùng bộ tài liệu chúng tôi gửi cho nhà phân phối và nhà nhập khẩu.',
      th: 'ข้อมูลการผสม การพ่น การแห้งและการบ่มสำหรับสายผลิตภัณฑ์หลักของเรา — เอกสารชุดเดียวกับที่เราส่งให้ผู้จัดจำหน่ายและผู้นำเข้า',
      ar: 'بيانات الخلط والتطبيق والتجفيف والمعالجة لخطوط منتجاتنا الرئيسية — نفس المستندات التي نرسلها إلى الموزعين والمستوردين.',
      ru: 'Данные о пропорциях смешивания, нанесении, сушке и отверждении для наших основных линеек продукции — те же документы, что мы отправляем дистрибьюторам и импортёрам.',
      de: 'Daten zu Mischungsverhältnis, Verarbeitung, Trocknung und Aushärtung für unsere wichtigsten Produktlinien — dieselben Dokumente, die wir an Händler und Importeure senden.'
    }
  },
  sds: {
    title: 'Safety Data Sheets (SDS)',
    titleZh: '安全数据表（SDS）',
    titleI: {
      es: 'Fichas de seguridad (SDS)', fr: 'Fiches de données de sécurité (SDS)', pt: 'Fichas de dados de segurança (SDS)',
      id: 'Lembar Data Keselamatan (SDS)', ms: 'Lembaran Data Keselamatan (SDS)', vi: 'Bảng dữ liệu an toàn (SDS)',
      th: 'เอกสารข้อมูลความปลอดภัย (SDS)', ar: 'أوراق بيانات السلامة (SDS)', ru: 'Паспорта безопасности (SDS)', de: 'Sicherheitsdatenblätter (SDS)'
    },
    sub: 'GHS safety data sheets for shipping, customs clearance and warehouse handling of our paints and solvents.',
    subZh: '用于运输、清关与仓储的 GHS 安全数据表，覆盖我们的油漆与溶剂产品。',
    subI: {
      es: 'Fichas de seguridad GHS para el envío, el despacho de aduanas y la manipulación en almacén de nuestras pinturas y disolventes.',
      fr: 'Fiches de données de sécurité GHS pour le transport, le dédouanement et la manutention en entrepôt de nos peintures et solvants.',
      pt: 'Fichas de dados de segurança GHS para transporte, desembaraço aduaneiro e manuseio em armazém das nossas tintas e solventes.',
      id: 'Lembar data keselamatan GHS untuk pengiriman, bea cukai, dan penanganan gudang cat dan pelarut kami.',
      ms: 'Lembaran data keselamatan GHS untuk penghantaran, pelepasan kastam dan pengendalian gudang cat dan pelarut kami.',
      vi: 'Bảng dữ liệu an toàn GHS phục vụ vận chuyển, thông quan và lưu kho sơn và dung môi của chúng tôi.',
      th: 'เอกสารข้อมูลความปลอดภัย GHS สำหรับการขนส่ง พิธีการศุลกากร และการจัดเก็บในคลังสำหรับสีและตัวทำละลายของเรา',
      ar: 'أوراق بيانات السلامة GHS لشحن وتخليص وتخزين دهاناتنا ومذيباتنا.',
      ru: 'Паспорта безопасности GHS для перевозки, таможенного оформления и складского хранения наших красок и растворителей.',
      de: 'GHS-Sicherheitsdatenblätter für Versand, Zollabfertigung und Lagerhaltung unserer Lacke und Lösungsmittel.'
    }
  }
}

export const DOCS = {
  tds: [
    {
      title: '680 Clearcoat — Technical Data Sheet',
      titleZh: '680 清漆 — 技术数据表',
      t: {
        es: 'Barniz transparente 680 — Ficha técnica', fr: 'Vernis transparent 680 — Fiche technique', pt: 'Verniz transparente 680 — Ficha técnica',
        id: 'Clear Coat 680 — Lembar Data Teknis', ms: 'Clear Coat 680 — Lembaran Data Teknikal', vi: 'Sơn bóng 680 — Bảng dữ liệu kỹ thuật',
        th: 'เคลียร์โค้ท 680 — เอกสารข้อมูลทางเทคนิค', ar: 'ورنيش شفاف 680 — ورقة البيانات الفنية', ru: 'Лак 680 — Технический паспорт', de: '680 Klarlack — Technisches Datenblatt'
      },
      desc: 'Mixing ratio (2:1:1), pot life, application and drying data for the 680 high-solids clear coat system.',
      descZh: '680 高固清漆体系的配比（2:1:1）、可使用时间、施工与干燥数据。',
      d: {
        es: 'Proporción de mezcla (2:1:1), vida útil, aplicación y secado del sistema de barniz transparente de altos sólidos 680.',
        fr: 'Rapport de mélange (2:1:1), durée de vie en pot, application et séchage du système de vernis transparent haute teneur en solides 680.',
        pt: 'Proporção de mistura (2:1:1), tempo de vida útil, aplicação e secagem do sistema de verniz transparente de altos sólidos 680.',
        id: 'Rasio pencampuran (2:1:1), masa pakai campuran, data aplikasi dan pengeringan untuk sistem clear coat high-solids 680.',
        ms: 'Nisbah bancuhan (2:1:1), jangka hayat campuran, data aplikasi dan pengeringan untuk sistem clear coat pepejal tinggi 680.',
        vi: 'Tỷ lệ pha (2:1:1), thời gian sống của hỗn hợp, dữ liệu thi công và khô cho hệ sơn bóng hàm lượng rắn cao 680.',
        th: 'อัตราส่วนผสม (2:1:1) อายุการใช้งานหลังผสม ข้อมูลการพ่นและการแห้งสำหรับระบบเคลียร์โค้ทโซลิดสูง 680',
        ar: 'نسبة الخلط (2:1:1) وعمر الخليط وبيانات التطبيق والتجفيف لنظام الورنيش الشفاف عالي المواد الصلبة 680.',
        ru: 'Пропорции смешивания (2:1:1), жизнеспособность, нанесение и сушка для системы высоконаполненного лака 680.',
        de: 'Mischungsverhältnis (2:1:1), Topfzeit, Verarbeitungs- und Trocknungsdaten für das 680 High-Solid-Klarlacksystem.'
      },
      file: '/uploads/docs/TDS-680-Clearcoat-EN.pdf',
      files: { fr: '/uploads/docs/TDS-680-Clearcoat-FR.pdf', es: '/uploads/docs/TDS-680-Clearcoat-ES.pdf', pt: '/uploads/docs/TDS-680-Clearcoat-PT.pdf', ar: '/uploads/docs/TDS-680-Clearcoat-AR.pdf', id: '/uploads/docs/TDS-680-Clearcoat-ID.pdf', vi: '/uploads/docs/TDS-680-Clearcoat-VI.pdf', ms: '/uploads/docs/TDS-680-Clearcoat-MS.pdf', zh: '/uploads/docs/TDS-680-Clearcoat-ZH.pdf', th: '/uploads/docs/TDS-680-Clearcoat-TH.pdf', ru: '/uploads/docs/TDS-680-Clearcoat-RU.pdf', de: '/uploads/docs/TDS-680-Clearcoat-DE.pdf' }
    },
    {
      title: '9800 Clearcoat — Technical Data Sheet',
      titleZh: '9800 清漆 — 技术数据表',
      t: {
        es: 'Barniz transparente 9800 — Ficha técnica', fr: 'Vernis transparent 9800 — Fiche technique', pt: 'Verniz transparente 9800 — Ficha técnica',
        id: 'Clear Coat 9800 — Lembar Data Teknis', ms: 'Clear Coat 9800 — Lembaran Data Teknikal', vi: 'Sơn bóng 9800 — Bảng dữ liệu kỹ thuật',
        th: 'เคลียร์โค้ท 9800 — เอกสารข้อมูลทางเทคนิค', ar: 'ورنيش شفاف 9800 — ورقة البيانات الفنية', ru: 'Лак 9800 — Технический паспорт', de: '9800 Klarlack — Technisches Datenblatt'
      },
      desc: 'Technical data for the 9800 two-component PU clear coat: mixing ratio 2:1:0.2, spraying and curing times.',
      descZh: '9800 双组份 PU 清漆技术数据：配比 2:1:0.2、喷涂与固化时间。',
      d: {
        es: 'Datos técnicos del barniz PU de dos componentes 9800: mezcla 2:1:0.2, tiempos de aplicación y curado.',
        fr: "Données techniques du vernis PU bicomposant 9800 : mélange 2:1:0.2, temps d'application et de durcissement.",
        pt: 'Dados técnicos do verniz PU bicomponente 9800: mistura 2:1:0.2, tempos de aplicação e cura.',
        id: 'Data teknis clear coat PU dua komponen 9800: rasio 2:1:0.2, waktu penyemprotan dan pengerasan.',
        ms: 'Data teknikal clear coat PU dua komponen 9800: nisbah 2:1:0.2, masa penyemburan dan pengawetan.',
        vi: 'Dữ liệu kỹ thuật sơn bóng PU hai thành phần 9800: tỷ lệ 2:1:0.2, thời gian phun và đóng rắn.',
        th: 'ข้อมูลทางเทคนิคของเคลียร์โค้ท PU สององค์ประกอบ 9800: อัตราส่วน 2:1:0.2 เวลาพ่นและเวลาบ่ม',
        ar: 'البيانات الفنية لورنيش البولي يوريثان ثنائي المكونات 9800: نسبة الخلط 2:1:0.2 وأوقات الرش والمعالجة.',
        ru: 'Технические данные двухкомпонентного ПУ-лака 9800: пропорции 2:1:0.2, время нанесения и отверждения.',
        de: 'Technische Daten des 9800 2K-PU-Klarlacks: Mischungsverhältnis 2:1:0.2, Spritz- und Aushärtezeiten.'
      },
      file: '/uploads/docs/TDS-9800-Clearcoat-EN.pdf',
      files: { zh: '/uploads/docs/TDS-9800-Clearcoat-ZH.pdf', fr: '/uploads/docs/TDS-9800-Clearcoat-FR.pdf', es: '/uploads/docs/TDS-9800-Clearcoat-ES.pdf', pt: '/uploads/docs/TDS-9800-Clearcoat-PT.pdf', ar: '/uploads/docs/TDS-9800-Clearcoat-AR.pdf', id: '/uploads/docs/TDS-9800-Clearcoat-ID.pdf', vi: '/uploads/docs/TDS-9800-Clearcoat-VI.pdf', ms: '/uploads/docs/TDS-9800-Clearcoat-MS.pdf', th: '/uploads/docs/TDS-9800-Clearcoat-TH.pdf', ru: '/uploads/docs/TDS-9800-Clearcoat-RU.pdf', de: '/uploads/docs/TDS-9800-Clearcoat-DE.pdf' }
    },
    {
      title: '1K Basecoat — Technical Data Sheet',
      titleZh: '1K 色漆 — 技术数据表',
      t: {
        es: 'Pintura base 1K — Ficha técnica', fr: 'Peinture de base 1K — Fiche technique', pt: 'Tinta base 1K — Ficha técnica',
        id: 'Basecoat 1K — Lembar Data Teknis', ms: 'Basecoat 1K — Lembaran Data Teknikal', vi: 'Sơn màu 1K — Bảng dữ liệu kỹ thuật',
        th: 'สีพื้น 1K — เอกสารข้อมูลทางเทคนิค', ar: 'دهان أساس 1K — ورقة البيانات الفنية', ru: 'Базовая краска 1K — Технический паспорт', de: '1K Basislack — Technisches Datenblatt'
      },
      desc: 'Application data for 1K acrylic basecoat colours: thinning ratio, spray setup, flash-off and drying.',
      descZh: '1K 丙烯酸色漆的施工数据：稀释配比、喷涂参数、闪干与干燥。',
      d: {
        es: 'Datos de aplicación para colores base acrílicos 1K: dilución, ajuste de pistola, evaporación y secado.',
        fr: "Données d'application pour les teintes de base acryliques 1K : dilution, réglage du pistolet, désolvatation et séchage.",
        pt: 'Dados de aplicação para cores base acrílicas 1K: diluição, ajuste da pistola, evaporação e secagem.',
        id: 'Data aplikasi warna basecoat akrilik 1K: rasio pengenceran, setelan semprot, flash-off dan pengeringan.',
        ms: 'Data aplikasi warna basecoat akrilik 1K: nisbah pencairan, tetapan semburan, flash-off dan pengeringan.',
        vi: 'Dữ liệu thi công cho màu sơn nền acrylic 1K: tỷ lệ pha loãng, cài đặt súng phun, thời gian bay hơi và khô.',
        th: 'ข้อมูลการใช้งานสีพื้นอะคริลิก 1K: อัตราส่วนการเจือจาง การตั้งค่าปืนพ่น การระเหยตัวทำละลายและการแห้ง',
        ar: 'بيانات تطبيق ألوان الأساس الأكريليك 1K: نسبة التخفيف وإعداد مسدس الرش وزمن التبخير والتجفيف.',
        ru: 'Данные по нанесению акриловых базовых красок 1K: разбавление, настройка пистолета, межслойная выдержка и сушка.',
        de: 'Verarbeitungsdaten für 1K-Acryl-Basislacke: Verdünnung, Spritzeinstellung, Ablüft- und Trocknungszeiten.'
      },
      file: '/uploads/docs/TDS-1K-Basecoat-EN.pdf',
      files: { fr: '/uploads/docs/TDS-1K-Basecoat-FR.pdf', es: '/uploads/docs/TDS-1K-Basecoat-ES.pdf', pt: '/uploads/docs/TDS-1K-Basecoat-PT.pdf', ar: '/uploads/docs/TDS-1K-Basecoat-AR.pdf', id: '/uploads/docs/TDS-1K-Basecoat-ID.pdf', vi: '/uploads/docs/TDS-1K-Basecoat-VI.pdf', ms: '/uploads/docs/TDS-1K-Basecoat-MS.pdf', zh: '/uploads/docs/TDS-1K-Basecoat-ZH.pdf', th: '/uploads/docs/TDS-1K-Basecoat-TH.pdf', ru: '/uploads/docs/TDS-1K-Basecoat-RU.pdf', de: '/uploads/docs/TDS-1K-Basecoat-DE.pdf' }
    },
    {
      title: 'Primer — Technical Data Sheet',
      titleZh: '底漆 — 技术数据表',
      t: {
        es: 'Imprimación — Ficha técnica', fr: 'Apprêt — Fiche technique', pt: 'Primário — Ficha técnica',
        id: 'Primer — Lembar Data Teknis', ms: 'Primer — Lembaran Data Teknikal', vi: 'Sơn lót — Bảng dữ liệu kỹ thuật',
        th: 'สีรองพื้น — เอกสารข้อมูลทางเทคนิค', ar: 'برايمر — ورقة البيانات الفنية', ru: 'Грунт — Технический паспорт', de: 'Grundierung — Technisches Datenblatt'
      },
      desc: 'Mixing, application, drying and sanding data for automotive primer surfacer.',
      descZh: '汽车中涂底漆的配比、施工、干燥与打磨数据。',
      d: {
        es: 'Datos de mezcla, aplicación, secado y lijado para aparejo automotriz.',
        fr: "Données de mélange, d'application, de séchage et de ponçage pour apprêt garnissant automobile.",
        pt: 'Dados de mistura, aplicação, secagem e lixamento para primário surfacer automotivo.',
        id: 'Data pencampuran, aplikasi, pengeringan dan pengamplasan untuk primer surfacer otomotif.',
        ms: 'Data bancuhan, aplikasi, pengeringan dan pengamplasan untuk primer surfacer automotif.',
        vi: 'Dữ liệu pha trộn, thi công, khô và chà nhám cho sơn lót bề mặt ô tô.',
        th: 'ข้อมูลการผสม การพ่น การแห้ง และการขัดสำหรับสีรองพื้นพื้นผิวรถยนต์',
        ar: 'بيانات الخلط والتطبيق والتجفيف والصنفرة لبرايمر سطح السيارات.',
        ru: 'Данные о смешивании, нанесении, сушке и шлифовании автомобильного грунта-выравнивателя.',
        de: 'Daten zu Mischung, Verarbeitung, Trocknung und Schleifen für Kfz-Füllergrundierung.'
      },
      file: '/uploads/docs/TDS-Primer-EN.pdf',
      files: { fr: '/uploads/docs/TDS-Primer-FR.pdf', es: '/uploads/docs/TDS-Primer-ES.pdf', pt: '/uploads/docs/TDS-Primer-PT.pdf', ar: '/uploads/docs/TDS-Primer-AR.pdf', id: '/uploads/docs/TDS-Primer-ID.pdf', vi: '/uploads/docs/TDS-Primer-VI.pdf', ms: '/uploads/docs/TDS-Primer-MS.pdf', zh: '/uploads/docs/TDS-Primer-ZH.pdf', th: '/uploads/docs/TDS-Primer-TH.pdf', ru: '/uploads/docs/TDS-Primer-RU.pdf', de: '/uploads/docs/TDS-Primer-DE.pdf' }
    },
    {
      title: '137 Thinner — Technical Data Sheet',
      titleZh: '137 稀释剂 — 技术数据表',
      t: {
        es: 'Diluyente 137 — Ficha técnica', fr: 'Diluant 137 — Fiche technique', pt: 'Diluente 137 — Ficha técnica',
        id: 'Thinner 137 — Lembar Data Teknis', ms: 'Pencair 137 — Lembaran Data Teknikal', vi: 'Dung môi 137 — Bảng dữ liệu kỹ thuật',
        th: 'ทินเนอร์ 137 — เอกสารข้อมูลทางเทคนิค', ar: 'مخفف 137 — ورقة البيانات الفنية', ru: 'Разбавитель 137 — Технический паспорт', de: '137 Verdünnung — Technisches Datenblatt'
      },
      desc: 'Composition, physical properties and usage of the 137 thinner for 2K automotive paints.',
      descZh: '137 稀释剂的成份、理化性质与使用说明，适用于 2K 汽车漆。',
      d: {
        es: 'Composición, propiedades físicas y uso del diluyente 137 para pinturas automotrices 2K.',
        fr: "Composition, propriétés physiques et utilisation du diluant 137 pour peintures automobiles 2K.",
        pt: 'Composição, propriedades físicas e uso do diluente 137 para tintas automotivas 2K.',
        id: 'Komposisi, sifat fisik, dan penggunaan thinner 137 untuk cat otomotif 2K.',
        ms: 'Komposisi, sifat fizikal dan penggunaan pencair 137 untuk cat automotif 2K.',
        vi: 'Thành phần, tính chất vật lý và cách dùng dung môi 137 cho sơn ô tô 2K.',
        th: 'ส่วนประกอบ คุณสมบัติทางกายภาพ และการใช้ทินเนอร์ 137 สำหรับสีรถยนต์ 2K',
        ar: 'تركيب وخصائص فيزيائية وطريقة استخدام مخفف 137 لدهانات السيارات ثنائية المكونات.',
        ru: 'Состав, физические свойства и применение разбавителя 137 для автомобильных красок 2K.',
        de: 'Zusammensetzung, physikalische Eigenschaften und Anwendung der 137 Verdünnung für 2K-Autolacke.'
      },
      file: '/uploads/docs/TDS_137_S200.pdf',
      files: { zh: '/uploads/docs/TDS_137_S200.pdf', fr: '/uploads/docs/TDS_137_S200-FR.pdf', es: '/uploads/docs/TDS_137_S200-ES.pdf', pt: '/uploads/docs/TDS_137_S200-PT.pdf', ar: '/uploads/docs/TDS_137_S200-AR.pdf', id: '/uploads/docs/TDS_137_S200-ID.pdf', vi: '/uploads/docs/TDS_137_S200-VI.pdf', ms: '/uploads/docs/TDS_137_S200-MS.pdf', th: '/uploads/docs/TDS_137_S200-TH.pdf', ru: '/uploads/docs/TDS_137_S200-RU.pdf', de: '/uploads/docs/TDS_137_S200-DE.pdf' }
    }
  ],
  sds: [
    {
      title: 'Acrylic Paint — Safety Data Sheet',
      titleZh: '丙烯酸色漆 — 安全数据表',
      t: {
        es: 'Pintura acrílica — Ficha de seguridad', fr: 'Peinture acrylique — Fiche de données de sécurité', pt: 'Tinta acrílica — Ficha de dados de segurança',
        id: 'Cat Akrilik — Lembar Data Keselamatan', ms: 'Cat Akrilik — Lembaran Data Keselamatan', vi: 'Sơn acrylic — Bảng dữ liệu an toàn',
        th: 'สีอะคริลิก — เอกสารข้อมูลความปลอดภัย', ar: 'دهان أكريليك — ورقة بيانات السلامة', ru: 'Акриловая краска — Паспорт безопасности', de: 'Acryl-Farblack — Sicherheitsdatenblatt'
      },
      desc: 'GHS safety data sheet for acrylic colour paint: hazards, composition, handling, storage and transport (UN1263).',
      descZh: '丙烯酸色漆的 GHS 安全数据表：危险性、成份、操作、储存与运输（UN1263）。',
      d: {
        es: 'Ficha de datos de seguridad GHS de pintura acrílica de color: peligros, composición, manipulación, almacenamiento y transporte (UN1263).',
        fr: 'Fiche de données de sécurité GHS pour peinture acrylique colorée : dangers, composition, manipulation, stockage et transport (UN1263).',
        pt: 'Ficha de dados de segurança GHS de tinta acrílica colorida: perigos, composição, manuseio, armazenamento e transporte (UN1263).',
        id: 'Lembar data keselamatan GHS untuk cat warna akrilik: bahaya, komposisi, penanganan, penyimpanan dan transportasi (UN1263).',
        ms: 'Lembaran data keselamatan GHS untuk cat warna akrilik: bahaya, komposisi, pengendalian, penyimpanan dan pengangkutan (UN1263).',
        vi: 'Bảng dữ liệu an toàn GHS cho sơn màu acrylic: nguy hại, thành phần, thao tác, lưu trữ và vận chuyển (UN1263).',
        th: 'เอกสารข้อมูลความปลอดภัย GHS สำหรับสีอะคริลิก: อันตราย ส่วนประกอบ การใช้งาน การจัดเก็บ และการขนส่ง (UN1263)',
        ar: 'ورقة بيانات السلامة GHS الخاصة بدهان أكريليك ملون: المخاطر والتركيب والمناولة والتخزين والنقل (UN1263).',
        ru: 'Паспорт безопасности GHS для акриловой цветной краски: опасности, состав, обращение, хранение и транспортировка (UN1263).',
        de: 'GHS-Sicherheitsdatenblatt für Acryl-Farblack: Gefahren, Zusammensetzung, Handhabung, Lagerung und Transport (UN1263).'
      },
      file: '/uploads/docs/SDS-Acrylic-Paint-EN.pdf',
      files: { zh: '/uploads/docs/SDS-Acrylic-Paint-ZH.pdf', fr: '/uploads/docs/SDS-Acrylic-Paint-FR.pdf', es: '/uploads/docs/SDS-Acrylic-Paint-ES.pdf', pt: '/uploads/docs/SDS-Acrylic-Paint-PT.pdf', ar: '/uploads/docs/SDS-Acrylic-Paint-AR.pdf', id: '/uploads/docs/SDS-Acrylic-Paint-ID.pdf', vi: '/uploads/docs/SDS-Acrylic-Paint-VI.pdf', ms: '/uploads/docs/SDS-Acrylic-Paint-MS.pdf', th: '/uploads/docs/SDS-Acrylic-Paint-TH.pdf', ru: '/uploads/docs/SDS-Acrylic-Paint-RU.pdf', de: '/uploads/docs/SDS-Acrylic-Paint-DE.pdf' }
    },
    {
      title: 'Acrylic Varnish (Clear Coat) — Safety Data Sheet',
      titleZh: '丙烯酸清漆 — 安全数据表',
      t: {
        es: 'Barniz acrílico (transparente) — Ficha de seguridad', fr: 'Vernis acrylique (transparent) — Fiche de données de sécurité', pt: 'Verniz acrílico (transparente) — Ficha de dados de segurança',
        id: 'Clear Coat Akrilik — Lembar Data Keselamatan', ms: 'Clear Coat Akrilik — Lembaran Data Keselamatan', vi: 'Sơn bóng acrylic — Bảng dữ liệu an toàn',
        th: 'เคลียร์โค้ทอะคริลิก — เอกสารข้อมูลความปลอดภัย', ar: 'ورنيش أكريليك شفاف — ورقة بيانات السلامة', ru: 'Акриловый лак — Паспорт безопасности', de: 'Acryl-Klarlack — Sicherheitsdatenblatt'
      },
      desc: 'GHS safety data sheet for acrylic clear coat (varnish): hazards, composition, handling, storage and transport (UN1263).',
      descZh: '丙烯酸清漆的 GHS 安全数据表：危险性、成份、操作、储存与运输（UN1263）。',
      d: {
        es: 'Ficha de datos de seguridad GHS de barniz acrílico transparente: peligros, composición, manipulación, almacenamiento y transporte (UN1263).',
        fr: 'Fiche de données de sécurité GHS pour vernis acrylique transparent : dangers, composition, manipulation, stockage et transport (UN1263).',
        pt: 'Ficha de dados de segurança GHS de verniz acrílico transparente: perigos, composição, manuseio, armazenamento e transporte (UN1263).',
        id: 'Lembar data keselamatan GHS untuk clear coat akrilik: bahaya, komposisi, penanganan, penyimpanan dan transportasi (UN1263).',
        ms: 'Lembaran data keselamatan GHS untuk clear coat akrilik: bahaya, komposisi, pengendalian, penyimpanan dan pengangkutan (UN1263).',
        vi: 'Bảng dữ liệu an toàn GHS cho sơn bóng acrylic: nguy hại, thành phần, thao tác, lưu trữ và vận chuyển (UN1263).',
        th: 'เอกสารข้อมูลความปลอดภัย GHS สำหรับเคลียร์โค้ทอะคริลิก: อันตราย ส่วนประกอบ การใช้งาน การจัดเก็บ และการขนส่ง (UN1263)',
        ar: 'ورقة بيانات السلامة GHS الخاصة بورنيش أكريليك شفاف: المخاطر والتركيب والمناولة والتخزين والنقل (UN1263).',
        ru: 'Паспорт безопасности GHS для акрилового прозрачного лака: опасности, состав, обращение, хранение и транспортировка (UN1263).',
        de: 'GHS-Sicherheitsdatenblatt für Acryl-Klarlack: Gefahren, Zusammensetzung, Handhabung, Lagerung und Transport (UN1263).'
      },
      file: '/uploads/docs/SDS-Acrylic-Varnish-EN.pdf',
      files: { zh: '/uploads/docs/SDS-Acrylic-Varnish-ZH.pdf', fr: '/uploads/docs/SDS-Acrylic-Varnish-FR.pdf', es: '/uploads/docs/SDS-Acrylic-Varnish-ES.pdf', pt: '/uploads/docs/SDS-Acrylic-Varnish-PT.pdf', ar: '/uploads/docs/SDS-Acrylic-Varnish-AR.pdf', id: '/uploads/docs/SDS-Acrylic-Varnish-ID.pdf', vi: '/uploads/docs/SDS-Acrylic-Varnish-VI.pdf', ms: '/uploads/docs/SDS-Acrylic-Varnish-MS.pdf', th: '/uploads/docs/SDS-Acrylic-Varnish-TH.pdf', ru: '/uploads/docs/SDS-Acrylic-Varnish-RU.pdf', de: '/uploads/docs/SDS-Acrylic-Varnish-DE.pdf' }
    },
    {
      title: 'Hardener — Safety Data Sheet',
      titleZh: '固化剂 — 安全数据表',
      t: {
        es: 'Endurecedor — Ficha de seguridad', fr: 'Durcisseur — Fiche de données de sécurité', pt: 'Endurecedor — Ficha de dados de segurança',
        id: 'Hardener — Lembar Data Keselamatan', ms: 'Pengeras — Lembaran Data Keselamatan', vi: 'Chất đóng rắn — Bảng dữ liệu an toàn',
        th: 'สารเร่งแข็ง — เอกสารข้อมูลความปลอดภัย', ar: 'مصلب — ورقة بيانات السلامة', ru: 'Отвердитель — Паспорт безопасности', de: 'Härter — Sicherheitsdatenblatt'
      },
      desc: 'GHS safety data sheet for 2K hardener (curing agent): hazards, composition, handling, storage and transport (UN1263).',
      descZh: '2K 固化剂的 GHS 安全数据表：危险性、成份、操作、储存与运输（UN1263）。',
      d: {
        es: 'Ficha de datos de seguridad GHS de endurecedor 2K: peligros, composición, manipulación, almacenamiento y transporte (UN1263).',
        fr: 'Fiche de données de sécurité GHS pour durcisseur 2K : dangers, composition, manipulation, stockage et transport (UN1263).',
        pt: 'Ficha de dados de segurança GHS de endurecedor 2K: perigos, composição, manuseio, armazenamento e transporte (UN1263).',
        id: 'Lembar data keselamatan GHS untuk hardener 2K: bahaya, komposisi, penanganan, penyimpanan dan transportasi (UN1263).',
        ms: 'Lembaran data keselamatan GHS untuk pengeras 2K: bahaya, komposisi, pengendalian, penyimpanan dan pengangkutan (UN1263).',
        vi: 'Bảng dữ liệu an toàn GHS cho chất đóng rắn 2K: nguy hại, thành phần, thao tác, lưu trữ và vận chuyển (UN1263).',
        th: 'เอกสารข้อมูลความปลอดภัย GHS สำหรับสารเร่งแข็ง 2K: อันตราย ส่วนประกอบ การใช้งาน การจัดเก็บ และการขนส่ง (UN1263)',
        ar: 'ورقة بيانات السلامة GHS الخاصة بمصلب ثنائي المكونات: المخاطر والتركيب والمناولة والتخزين والنقل (UN1263).',
        ru: 'Паспорт безопасности GHS для отвердителя 2K: опасности, состав, обращение, хранение и транспортировка (UN1263).',
        de: 'GHS-Sicherheitsdatenblatt für 2K-Härter: Gefahren, Zusammensetzung, Handhabung, Lagerung und Transport (UN1263).'
      },
      file: '/uploads/docs/SDS-Hardener-EN.pdf',
      files: { zh: '/uploads/docs/SDS-Hardener-ZH.pdf', fr: '/uploads/docs/SDS-Hardener-FR.pdf', es: '/uploads/docs/SDS-Hardener-ES.pdf', pt: '/uploads/docs/SDS-Hardener-PT.pdf', ar: '/uploads/docs/SDS-Hardener-AR.pdf', id: '/uploads/docs/SDS-Hardener-ID.pdf', vi: '/uploads/docs/SDS-Hardener-VI.pdf', ms: '/uploads/docs/SDS-Hardener-MS.pdf', th: '/uploads/docs/SDS-Hardener-TH.pdf', ru: '/uploads/docs/SDS-Hardener-RU.pdf', de: '/uploads/docs/SDS-Hardener-DE.pdf' }
    },
    {
      title: 'Thinner — Safety Data Sheet',
      titleZh: '稀释剂 — 安全数据表',
      t: {
        es: 'Diluyente — Ficha de seguridad', fr: 'Diluant — Fiche de données de sécurité', pt: 'Diluente — Ficha de dados de segurança',
        id: 'Thinner — Lembar Data Keselamatan', ms: 'Pencair — Lembaran Data Keselamatan', vi: 'Dung môi — Bảng dữ liệu an toàn',
        th: 'ทินเนอร์ — เอกสารข้อมูลความปลอดภัย', ar: 'مخفف — ورقة بيانات السلامة', ru: 'Разбавитель — Паспорт безопасности', de: 'Verdünnung — Sicherheitsdatenblatt'
      },
      desc: 'GHS safety data sheet for paint thinner: hazards, composition, handling, storage and transport information.',
      descZh: '稀释剂的 GHS 安全数据表：危险性、成份、操作、储存与运输信息。',
      d: {
        es: 'Ficha de datos de seguridad GHS de diluyente de pintura: peligros, composición, manipulación, almacenamiento y transporte.',
        fr: 'Fiche de données de sécurité GHS pour diluant pour peinture : dangers, composition, manipulation, stockage et transport.',
        pt: 'Ficha de dados de segurança GHS de diluente de tinta: perigos, composição, manuseio, armazenamento e transporte.',
        id: 'Lembar data keselamatan GHS untuk thinner cat: bahaya, komposisi, penanganan, penyimpanan dan transportasi.',
        ms: 'Lembaran data keselamatan GHS untuk pencair cat: bahaya, komposisi, pengendalian, penyimpanan dan pengangkutan.',
        vi: 'Bảng dữ liệu an toàn GHS cho dung môi pha sơn: nguy hại, thành phần, thao tác, lưu trữ và vận chuyển.',
        th: 'เอกสารข้อมูลความปลอดภัย GHS สำหรับทินเนอร์ผสมสี: อันตราย ส่วนประกอบ การใช้งาน การจัดเก็บ และการขนส่ง',
        ar: 'ورقة بيانات السلامة GHS الخاصة بمخفف الدهان: المخاطر والتركيب والمناولة والتخزين والنقل.',
        ru: 'Паспорт безопасности GHS для разбавителя краски: опасности, состав, обращение, хранение и транспортировка.',
        de: 'GHS-Sicherheitsdatenblatt für Lackverdünnung: Gefahren, Zusammensetzung, Handhabung, Lagerung und Transport.'
      },
      file: '/uploads/docs/SDS-Thinner-EN.pdf',
      files: { zh: '/uploads/docs/SDS-Thinner-ZH.pdf', fr: '/uploads/docs/SDS-Thinner-FR.pdf', es: '/uploads/docs/SDS-Thinner-ES.pdf', pt: '/uploads/docs/SDS-Thinner-PT.pdf', ar: '/uploads/docs/SDS-Thinner-AR.pdf', id: '/uploads/docs/SDS-Thinner-ID.pdf', vi: '/uploads/docs/SDS-Thinner-VI.pdf', ms: '/uploads/docs/SDS-Thinner-MS.pdf', th: '/uploads/docs/SDS-Thinner-TH.pdf', ru: '/uploads/docs/SDS-Thinner-RU.pdf', de: '/uploads/docs/SDS-Thinner-DE.pdf' }
    }
  ]
}
