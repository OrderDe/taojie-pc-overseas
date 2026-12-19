// Video showcase data — the owner's intro film, the white-pearl TECH
// TALK feature and six factory showcase films. (62 TikTok re-edits were removed on 2026-12-02 for carrying a
// third-party brand's title cards; 44 of them were de-branded the same day
// — head title card cut, frame-checked, own corner badge added — and
// restored below. 17 clips with the brand printed on the cans and 1 clip
// with a readable tool-brand print were dropped for good.) The mp4 files and poster frames live in
// public/media/ (kept out of git; see .gitignore) and are copied into
// dist verbatim by the build. The asset folder is named media/ (not
// videos/) so it can never shadow the /videos route.
// 2026-12-03: the 11 quick-app factory films were moved to the front
// (ranks 1-11) at the owner's request; the intro film now sits at rank 12.
// 2026-12-04: the narrated factory/company explainer film (Ryan's own script
// v5, his voice converted to English, bilingual subtitles) was placed at rank 1
// at the owner's request; all previous entries shifted down one rank.
// 2026-12-07: the narrated website-walkthrough film (real site-operation
// footage incl. 12-language switching) was placed at rank 2, right after
// the factory film; all previous entries from rank 2 shifted down one rank.
// 2026-12-03 (later): 10 colour films rebuilt entirely from the owner's
// own materials (the branded originals were dropped for good) were
// inserted right after the intro film at ranks 13-22.
// 2026-12-08: the full factory-tour film from the company's Alibaba store,
// re-voiced with the owner's own voice (OpenVoice, tau=0.3), was placed at
// rank 3, right after the website-walkthrough film; previous ranks 3-75
// shifted down one rank.
// 2026-12-19: 85 factory filling films from colleague account @williscarpaintkitten appended at ranks 77-161 (owner request).
export const VIDEOS = [
  {
    "rank": 1,
    "title": "Inside Our Factory — Guangdong Meishicai Auto Paint, Wengyuan, Shaoguan",
    "src": "/media/site-tour.mp4",
    "poster": "/media/posters/site-tour.jpg",
    "views": 0,
    "duration": 109,
    "titles": {
      "en": "Inside Our Factory — Guangdong Meishicai Auto Paint, Wengyuan, Shaoguan",
      "zh": "走进我们的工厂 — 广东美诗彩汽车涂料（韶关翁源）",
      "es": "Dentro de nuestra fábrica — Guangdong Meishicai Auto Paint, Wengyuan, Shaoguan",
      "fr": "Dans notre usine — Guangdong Meishicai Auto Paint, Wengyuan, Shaoguan",
      "pt": "Dentro da nossa fábrica — Guangdong Meishicai Auto Paint, Wengyuan, Shaoguan",
      "de": "In unserer Fabrik — Guangdong Meishicai Auto Paint, Wengyuan, Shaoguan",
      "ru": "Внутри нашего завода — Guangdong Meishicai Auto Paint, Вэнъюань, Шаогуань",
      "ar": "داخل مصنعنا — Guangdong Meishicai Auto Paint، ونغيوان، شاوقوان",
      "th": "ภายในโรงงานของเรา — Guangdong Meishicai Auto Paint, เหวินหยวน, Shaoguan",
      "vi": "Bên trong nhà máy của chúng tôi — Guangdong Meishicai Auto Paint, Wengyuan, Shaoguan",
      "id": "Di dalam pabrik kami — Guangdong Meishicai Auto Paint, Wengyuan, Shaoguan",
      "ms": "Di dalam kilang kami — Guangdong Meishicai Auto Paint, Wengyuan, Shaoguan"
    }
  },
  {
    "rank": 2,
    "title": "Tour Our Website — 12 Languages, 400+ Products, 22,900+ Colour Formulas",
    "src": "/media/site-walkthrough.mp4",
    "poster": "/media/posters/site-walkthrough.jpg",
    "views": 0,
    "duration": 56,
    "titles": {
      "en": "Tour Our Website — 12 Languages, 400+ Products, 22,900+ Colour Formulas",
      "zh": "逛逛我们的网站 — 12 种语言、400+ 产品、22,900+ 配方",
      "es": "Recorre nuestro sitio web — 12 idiomas, más de 400 productos, más de 22.900 fórmulas de color",
      "fr": "Visitez notre site web — 12 langues, plus de 400 produits, plus de 22 900 formules de couleurs",
      "pt": "Conheça nosso site — 12 idiomas, mais de 400 produtos, mais de 22.900 fórmulas de cores",
      "de": "Rundgang durch unsere Website — 12 Sprachen, 400+ Produkte, 22.900+ Farbrezepte",
      "ru": "Тур по нашему сайту — 12 языков, 400+ продуктов, 22 900+ рецептов цветов",
      "ar": "جولة في موقعنا — 12 لغة، أكثر من 400 منتج، أكثر من 22,900 تركيبة لون",
      "th": "ชมเว็บไซต์ของเรา — 12 ภาษา สินค้ากว่า 400 รายการ สูตรสีกว่า 22,900 สูตร",
      "vi": "Tham quan website của chúng tôi — 12 ngôn ngữ, hơn 400 sản phẩm, hơn 22.900 công thức màu",
      "id": "Jelajahi Situs Web Kami — 12 Bahasa, 400+ Produk, 22.900+ Formula Warna",
      "ms": "Lawati Laman Web Kami — 12 Bahasa, 400+ Produk, 22,900+ Formula Warna"
    }
  },
  {
    "rank": 3,
    "title": "Inside Our Factory — Guangdong Meishicai Auto Paint, Wengyuan",
    "src": "/media/factory-intro.mp4",
    "poster": "/media/posters/factory-intro.jpg",
    "views": 0,
    "duration": 170,
    "titles": {
      "en": "Inside Our Factory — Guangdong Meishicai Auto Paint, Wengyuan",
      "zh": "走进我们的工厂 — 广东美诗彩汽车涂料（翁源）",
      "es": "Dentro de nuestra fábrica — Guangdong Meishicai Auto Paint, Wengyuan",
      "fr": "Dans notre usine — Guangdong Meishicai Auto Paint, Wengyuan",
      "pt": "Dentro da nossa fábrica — Guangdong Meishicai Auto Paint, Wengyuan",
      "de": "In unserer Fabrik — Guangdong Meishicai Auto Paint, Wengyuan",
      "ru": "Внутри нашего завода — Guangdong Meishicai Auto Paint, Вэнъюань",
      "ar": "داخل مصنعنا — Guangdong Meishicai Auto Paint، ونغيوان",
      "th": "ภายในโรงงานของเรา — Guangdong Meishicai Auto Paint, เหวินหยวน",
      "vi": "Bên trong nhà máy của chúng tôi — Guangdong Meishicai Auto Paint, Wengyuan",
      "id": "Di dalam pabrik kami — Guangdong Meishicai Auto Paint, Wengyuan",
      "ms": "Di dalam kilang kami — Guangdong Meishicai Auto Paint, Wengyuan"
    }
  },
  {
    "rank": 4,
    "title": "Our Factory Gate — Wengyuan County, Shaoguan, Guangdong",
    "src": "/media/factory-gate.mp4",
    "poster": "/media/posters/factory-gate.jpg",
    "views": 0,
    "duration": 15,
    "titles": {
      "en": "Our Factory Gate — Wengyuan County, Shaoguan, Guangdong",
      "zh": "我们的工厂大门 — 广东韶关翁源县",
      "es": "La puerta de nuestra fábrica — Wengyuan, Shaoguan, Guangdong",
      "fr": "La porte de notre usine — Wengyuan, Shaoguan, Guangdong",
      "pt": "O portão da nossa fábrica — Wengyuan, Shaoguan, Guangdong",
      "de": "Unser Fabriktor — Wengyuan, Shaoguan, Guangdong",
      "ru": "Ворота нашего завода — уезд Вэнъюань, Шаогуань, Гуандун",
      "ar": "بوابة مصنعنا — ونغيوان، شاوغوان، غوانغدونغ",
      "th": "ประตูโรงงานของเรา — เหวินหยวน เสากวน กวางตุ้ง",
      "vi": "Cổng nhà máy của chúng tôi — Wengyuan, Shaoguan, Quảng Đông",
      "id": "Gerbang Pabrik Kami — Wengyuan, Shaoguan, Guangdong",
      "ms": "Pintu Kilang Kami — Wengyuan, Shaoguan, Guangdong"
    }
  },
  {
    "rank": 5,
    "title": "Factory Exterior — Shaoguan Sunyes Chemical, Our Production Base",
    "src": "/media/factory-exterior.mp4",
    "poster": "/media/posters/factory-exterior.jpg",
    "views": 0,
    "duration": 15,
    "titles": {
      "en": "Factory Exterior — Shaoguan Sunyes Chemical, Our Production Base",
      "zh": "工厂外观 — 韶关三叶化学，我们的生产基地",
      "es": "Exterior de la fábrica — Shaoguan Sunyes Chemical, nuestra base de producción",
      "fr": "Extérieur de l'usine — Shaoguan Sunyes Chemical, notre base de production",
      "pt": "Exterior da fábrica — Shaoguan Sunyes Chemical, nossa base de produção",
      "de": "Fabrik von außen — Shaoguan Sunyes Chemical, unser Produktionsstandort",
      "ru": "Завод снаружи — Shaoguan Sunyes Chemical, наша производственная база",
      "ar": "المصنع من الخارج — Shaoguan Sunyes Chemical، قاعدة الإنتاج لدينا",
      "th": "ภายนอกโรงงาน — Shaoguan Sunyes Chemical ฐานการผลิตของเรา",
      "vi": "Bên ngoài nhà máy — Shaoguan Sunyes Chemical, cơ sở sản xuất của chúng tôi",
      "id": "Eksterior Pabrik — Shaoguan Sunyes Chemical, Basis Produksi Kami",
      "ms": "Bahagian Luar Kilang — Shaoguan Sunyes Chemical, Pangkalan Pengeluaran Kami"
    }
  },
  {
    "rank": 6,
    "title": "Inside the Mixing Hall — Stainless Toner Tanks in Rows",
    "src": "/media/mixing-tanks.mp4",
    "poster": "/media/posters/mixing-tanks.jpg",
    "views": 0,
    "duration": 15,
    "titles": {
      "en": "Inside the Mixing Hall — Stainless Toner Tanks in Rows",
      "zh": "调漆车间内景 — 不锈钢色母罐整齐排列",
      "es": "Dentro de la sala de mezcla — tanques de colorante de acero inoxidable en fila",
      "fr": "Dans la salle de mélange — cuves de colorant en inox alignées",
      "pt": "Dentro da sala de mistura — tanques de corante em inox enfileirados",
      "de": "In der Mischhalle — Edelstahl-Farbtonbehälter in Reihen",
      "ru": "Внутри цеха смешивания — ряды ёмкостей из нержавейки с колером",
      "ar": "داخل قاعة الخلط — خزانات ألوان أساسية من الستانلس مصفوفة",
      "th": "ภายในห้องผสมสี — ถังแม่สีสเตนเลสเรียงเป็นแถว",
      "vi": "Bên trong phòng pha màu — hàng thùng sơn màu inox",
      "id": "Di Dalam Ruang Pencampuran — Tangki Toner Stainless Berjajar",
      "ms": "Di Dalam Dewan Bancuhan — Tangki Toner Keluli Tahan Karat Berbaris"
    }
  },
  {
    "rank": 7,
    "title": "Raw Material Warehouse — Drums Ready for Production",
    "src": "/media/warehouse-drums.mp4",
    "poster": "/media/posters/warehouse-drums.jpg",
    "views": 0,
    "duration": 5,
    "titles": {
      "en": "Raw Material Warehouse — Drums Ready for Production",
      "zh": "原料仓库 — 铁桶就位，随时投产",
      "es": "Almacén de materias primas — bidones listos para producción",
      "fr": "Entrepôt de matières premières — fûts prêts pour la production",
      "pt": "Armazém de matérias-primas — tambores prontos para a produção",
      "de": "Rohstofflager — Fässer bereit für die Produktion",
      "ru": "Склад сырья — бочки готовы к производству",
      "ar": "مستودع المواد الخام — براميل جاهزة للإنتاج",
      "th": "คลังวัตถุดิบ — ถังพร้อมสำหรับการผลิต",
      "vi": "Kho nguyên liệu — thùng phuy sẵn sàng cho sản xuất",
      "id": "Gudang Bahan Baku — Drum Siap Produksi",
      "ms": "Gudang Bahan Mentah — Tong Sedia untuk Pengeluaran"
    }
  },
  {
    "rank": 8,
    "title": "Filling Line: COOLVI C-300 Fast Dry Hardener",
    "src": "/media/filling-hardener.mp4",
    "poster": "/media/posters/filling-hardener.jpg",
    "views": 0,
    "duration": 10,
    "titles": {
      "en": "Filling Line: COOLVI C-300 Fast Dry Hardener",
      "zh": "灌装线：COOLVI C-300 快干固化剂",
      "es": "Línea de llenado: endurecedor rápido COOLVI C-300",
      "fr": "Ligne de remplissage : durcisseur rapide COOLVI C-300",
      "pt": "Linha de envase: endurecedor rápido COOLVI C-300",
      "de": "Abfülllinie: COOLVI C-300 Schnellhärter",
      "ru": "Линия розлива: быстрый отвердитель COOLVI C-300",
      "ar": "خط التعبئة: مصلّب سريع الجفاف COOLVI C-300",
      "th": "สายการบรรจุ: สารเร่งแห้งเร็ว COOLVI C-300",
      "vi": "Dây chuyền chiết rót: chất đóng rắn khô nhanh COOLVI C-300",
      "id": "Lini Pengisian: Pengeras Cepat Kering COOLVI C-300",
      "ms": "Talian Pengisian: Pengeras Cepat Kering COOLVI C-300"
    }
  },
  {
    "rank": 9,
    "title": "Filling Line: COOLVI B-9800 High Gloss Clearcoat",
    "src": "/media/filling-clearcoat.mp4",
    "poster": "/media/posters/filling-clearcoat.jpg",
    "views": 0,
    "duration": 8,
    "titles": {
      "en": "Filling Line: COOLVI B-9800 High Gloss Clearcoat",
      "zh": "灌装线：COOLVI B-9800 高光清漆",
      "es": "Línea de llenado: barniz de alto brillo COOLVI B-9800",
      "fr": "Ligne de remplissage : vernis haute brillance COOLVI B-9800",
      "pt": "Linha de envase: verniz de alto brilho COOLVI B-9800",
      "de": "Abfülllinie: COOLVI B-9800 Hochglanz-Klarlack",
      "ru": "Линия розлива: высокоглянцевый лак COOLVI B-9800",
      "ar": "خط التعبئة: ورنيش عالي اللمعان COOLVI B-9800",
      "th": "สายการบรรจุ: เคลียร์โค้ทเงาสูง COOLVI B-9800",
      "vi": "Dây chuyền chiết rót: sơn bóng độ bóng cao COOLVI B-9800",
      "id": "Lini Pengisian: Clear Coat Kilap Tinggi COOLVI B-9800",
      "ms": "Talian Pengisian: Lapisan Jernih Berkilat Tinggi COOLVI B-9800"
    }
  },
  {
    "rank": 10,
    "title": "Filling Line: COOLVI B-400",
    "src": "/media/filling-b400.mp4",
    "poster": "/media/posters/filling-b400.jpg",
    "views": 0,
    "duration": 12,
    "titles": {
      "en": "Filling Line: COOLVI B-400",
      "zh": "灌装线：COOLVI B-400",
      "es": "Línea de llenado: COOLVI B-400",
      "fr": "Ligne de remplissage : COOLVI B-400",
      "pt": "Linha de envase: COOLVI B-400",
      "de": "Abfülllinie: COOLVI B-400",
      "ru": "Линия розлива: COOLVI B-400",
      "ar": "خط التعبئة: COOLVI B-400",
      "th": "สายการบรรจุ: COOLVI B-400",
      "vi": "Dây chuyền chiết rót: COOLVI B-400",
      "id": "Lini Pengisian: COOLVI B-400",
      "ms": "Talian Pengisian: COOLVI B-400"
    }
  },
  {
    "rank": 11,
    "title": "MoonColor Warehouse — Our Company's Brand for Home & Building Coatings",
    "src": "/media/mooncolor-warehouse.mp4",
    "poster": "/media/posters/mooncolor-warehouse.jpg",
    "views": 0,
    "duration": 7,
    "titles": {
      "en": "MoonColor Warehouse — Our Company's Brand for Home & Building Coatings",
      "zh": "MoonColor 仓库 — 本公司家装与建筑涂料品牌",
      "es": "Almacén MoonColor — la marca de nuestra empresa para hogar y construcción",
      "fr": "Entrepôt MoonColor — la marque de notre entreprise pour la maison et le bâtiment",
      "pt": "Armazém MoonColor — a marca da nossa empresa para casa e construção",
      "de": "MoonColor Lager — die Marke unseres Unternehmens für Haus- und Baubeschichtungen",
      "ru": "Склад MoonColor — бренд нашей компании для дома и строительства",
      "ar": "مستودع MoonColor — علامة شركتنا لطلاءات المنازل والمباني",
      "th": "คลัง MoonColor — แบรนด์ของบริษัทเราสำหรับสีบ้านและอาคาร",
      "vi": "Kho MoonColor — thương hiệu của công ty chúng tôi cho sơn nhà và xây dựng",
      "id": "Gudang MoonColor — Merek Perusahaan Kami untuk Pelapis Rumah & Bangunan",
      "ms": "Gudang MoonColor — Jenama Syarikat Kami untuk Salutan Rumah & Bangunan"
    }
  },
  {
    "rank": 12,
    "title": "Copper Pearl — Pouring a Fresh Batch",
    "src": "/media/qimo-copper-pearl.mp4",
    "poster": "/media/posters/qimo-copper-pearl.jpg",
    "views": 0,
    "duration": 12,
    "titles": {
      "en": "Copper Pearl — Pouring a Fresh Batch",
      "zh": "铜珍珠 — 倾倒新调的一批",
      "es": "Perla cobre — vertiendo un lote recién mezclado",
      "fr": "Perle cuivre — versement d’un lot fraîchement mélangé",
      "pt": "Pérola cobre — despejando um lote recém-misturado",
      "de": "Kupfer-Perleffekt — eine frische Charge wird gegossen",
      "ru": "Медный жемчуг — разливаем свежую партию",
      "ar": "لؤلؤ نحاسي — سكب دفعة جديدة",
      "th": "ไข่มุกทองแดง — เทสีชุดที่เพิ่งผสมใหม่",
      "vi": "Ngọc trai đồng — đang rót một mẻ mới pha",
      "id": "Mutiara Tembaga — Menuang Batch Baru",
      "ms": "Mutiara Tembaga — Menuang Kelompok Baru"
    }
  },
  {
    "rank": 13,
    "title": "Stone Paint Colour Cards — Building Coatings Range",
    "src": "/media/stone-paint-cards.mp4",
    "poster": "/media/posters/stone-paint-cards.jpg",
    "views": 0,
    "duration": 15,
    "titles": {
      "en": "Stone Paint Colour Cards — Building Coatings Range",
      "zh": "真石漆色卡 — 建筑涂料系列",
      "es": "Cartas de color de pintura piedra — gama de recubrimientos para construcción",
      "fr": "Nuanciers de peinture pierre — gamme de revêtements bâtiment",
      "pt": "Cartelas de cor de tinta pedra — linha de revestimentos para construção",
      "de": "Steinputz-Farbkarten — Sortiment für Baubeschichtungen",
      "ru": "Карты цветов каменной краски — линейка строительных покрытий",
      "ar": "بطاقات ألوان دهان الحجر — مجموعة طلاءات المباني",
      "th": "แผ่นตัวอย่างสีสโตนเพนท์ — ชุดสีเคลือบอาคาร",
      "vi": "Bảng màu sơn đá — dòng sơn xây dựng",
      "id": "Kartu Warna Cat Batu — Rangkaian Pelapis Bangunan",
      "ms": "Kad Warna Cat Batu — Rangkaian Salutan Bangunan"
    }
  },
  {
    "rank": 14,
    "title": "Inside the Showroom — Wall Finishes on Display",
    "src": "/media/showroom-interior.mp4",
    "poster": "/media/posters/showroom-interior.jpg",
    "views": 0,
    "duration": 15,
    "titles": {
      "en": "Inside the Showroom — Wall Finishes on Display",
      "zh": "展厅内景 — 墙面效果展示中",
      "es": "Dentro del showroom — acabados de pared en exhibición",
      "fr": "Dans le showroom — finitions murales exposées",
      "pt": "Dentro do showroom — acabamentos de parede em exibição",
      "de": "Im Showroom — Wandoberflächen zur Ansicht",
      "ru": "Внутри шоурума — образцы отделки стен",
      "ar": "داخل صالة العرض — تشطيبات الجدران معروضة",
      "th": "ภายในโชว์รูม — ผิวผนังจัดแสดง",
      "vi": "Bên trong phòng trưng bày — các bề mặt tường đang được giới thiệu",
      "id": "Di Dalam Showroom — Finishing Dinding Dipamerkan",
      "ms": "Di Dalam Bilik Pameran — Kemasan Dinding Dipamerkan"
    }
  },
  {
    "rank": 15,
    "title": "Meet Ryan — Owner of Car Paint Factory (Wengyuan, Guangdong, China)",
    "src": "/media/intro-ryan.mp4",
    "poster": "/media/posters/intro-ryan.jpg",
    "views": 0,
    "duration": 47,
    "titles": {
      "en": "Meet Ryan — Owner of Car Paint Factory (Wengyuan, Guangdong, China)",
      "zh": "认识 Ryan — 汽车漆工厂老板（中国广东翁源）",
      "es": "Conoce a Ryan — propietario de Car Paint Factory (Wengyuan, Guangdong, China)",
      "fr": "Rencontrez Ryan — propriétaire de Car Paint Factory (Wengyuan, Guangdong, Chine)",
      "pt": "Conheça Ryan — proprietário da Car Paint Factory (Wengyuan, Guangdong, China)",
      "de": "Lernen Sie Ryan kennen — Inhaber von Car Paint Factory (Wengyuan, Guangdong, China)",
      "ru": "Знакомьтесь, Ryan — владелец Car Paint Factory (Вэнъюань, Гуандун, Китай)",
      "ar": "تعرّف على Ryan — مالك Car Paint Factory (ونغيوان، غوانغدونغ، الصين)",
      "th": "พบกับ Ryan — เจ้าของ Car Paint Factory (เหวินหยวน กวางตุ้ง จีน)",
      "vi": "Gặp gỡ Ryan — chủ của Car Paint Factory (Wengyuan, Quảng Đông, Trung Quốc)",
      "id": "Kenalan dengan Ryan — Pemilik Car Paint Factory (Wengyuan, Guangdong, Tiongkok)",
      "ms": "Temui Ryan — Pemilik Car Paint Factory (Wengyuan, Guangdong, China)"
    }
  },
  {
    "rank": 16,
    "title": "Deep Blue Metallic — Rich Colour, Fresh Off Our Mixing Bench",
    "src": "/media/rank09-own.mp4",
    "poster": "/media/posters/rank09-own.jpg",
    "views": 0,
    "duration": 31,
    "titles": {
      "en": "Deep Blue Metallic — Rich Colour, Fresh Off Our Mixing Bench",
      "zh": "深蓝金属漆 — 色泽浓郁，刚下调色台",
      "es": "Azul intenso metalizado — color rico, recién salido de nuestro banco de mezcla",
      "fr": "Bleu profond métallisé — couleur riche, fraîchement préparée à notre établi",
      "pt": "Azul profundo metálico — cor rica, recém-saída da nossa bancada de mistura",
      "de": "Tiefblau Metallic — satte Farbe, frisch von unserer Mischbank",
      "ru": "Глубокий синий металлик — насыщенный цвет, только со стола колориста",
      "ar": "أزرق معدني عميق — لون غني، مباشرة من طاولة الخلط",
      "th": "น้ำเงินเข้มเมทัลลิก — สีเข้มสวย สดจากโต๊ะผสมสีของเรา",
      "vi": "Xanh dương đậm ánh kim — màu sắc đậm, vừa rời bàn pha màu",
      "id": "Biru Tua Metalik — Warna Kaya, Baru Turun dari Meja Pencampuran",
      "ms": "Biru Gelap Metalik — Warna Kaya, Baru Turun dari Meja Bancuhan"
    }
  },
  {
    "rank": 17,
    "title": "Crystal Purple Pearl — Special Effect Colour That Shifts in the Light",
    "src": "/media/rank16-own.mp4",
    "poster": "/media/posters/rank16-own.jpg",
    "views": 0,
    "duration": 31,
    "titles": {
      "en": "Crystal Purple Pearl — Special Effect Colour That Shifts in the Light",
      "zh": "水晶紫珍珠 — 随光变色的特效色",
      "es": "Perla púrpura cristal — color de efecto especial que cambia con la luz",
      "fr": "Perle violet cristal — couleur à effet spécial qui change avec la lumière",
      "pt": "Pérola roxa cristal — cor de efeito especial que muda com a luz",
      "de": "Kristallviolett-Perleffekt — Spezialfarbe, die sich im Licht verändert",
      "ru": "Хрустальный фиолетовый жемчуг — спецэффект, меняющийся на свету",
      "ar": "لؤلؤ بنفسجي كريستالي — لون بتأثير خاص يتغير مع الضوء",
      "th": "ไข่มุกม่วงคริสตัล — สีเอฟเฟกต์พิเศษที่เปลี่ยนตามแสง",
      "vi": "Ngọc trai tím pha lê — màu hiệu ứng đặc biệt thay đổi theo ánh sáng",
      "id": "Mutiara Ungu Kristal — Warna Efek Khusus yang Berubah Mengikuti Cahaya",
      "ms": "Mutiara Ungu Kristal — Warna Kesan Khas yang Berubah Mengikut Cahaya"
    }
  },
  {
    "rank": 18,
    "title": "Crystal White Pearl — Fine Pearl, Clean and Bright",
    "src": "/media/rank20-own.mp4",
    "poster": "/media/posters/rank20-own.jpg",
    "views": 0,
    "duration": 29,
    "titles": {
      "en": "Crystal White Pearl — Fine Pearl, Clean and Bright",
      "zh": "水晶白珍珠 — 珠光细腻，干净明亮",
      "es": "Perla blanca cristal — perla fina, limpia y luminosa",
      "fr": "Perle blanche cristal — perle fine, nette et lumineuse",
      "pt": "Pérola branca cristal — pérola fina, limpa e brilhante",
      "de": "Kristallweiß-Perleffekt — feine Perle, sauber und hell",
      "ru": "Хрустальный белый жемчуг — мелкий жемчуг, чистый и яркий",
      "ar": "لؤلؤ أبيض كريستالي — لؤلؤ ناعم، نظيف ومشرق",
      "th": "ไข่มุกขาวคริสตัล — ไข่มุกละเอียด สะอาดและสดใส",
      "vi": "Ngọc trai trắng pha lê — ngọc trai mịn, sạch và sáng",
      "id": "Mutiara Putih Kristal — Mutiara Halus, Bersih dan Cerah",
      "ms": "Mutiara Putih Kristal — Mutiara Halus, Bersih dan Cerah"
    }
  },
  {
    "rank": 19,
    "title": "Crystal Red Pearl — Medium Red With Real Depth",
    "src": "/media/rank23-own.mp4",
    "poster": "/media/posters/rank23-own.jpg",
    "views": 0,
    "duration": 30,
    "titles": {
      "en": "Crystal Red Pearl — Medium Red With Real Depth",
      "zh": "水晶红珍珠 — 中红，有真实深度",
      "es": "Perla roja cristal — rojo medio con profundidad real",
      "fr": "Perle rouge cristal — rouge moyen avec une vraie profondeur",
      "pt": "Pérola vermelha cristal — vermelho médio com profundidade real",
      "de": "Kristallrot-Perleffekt — mittleres Rot mit echter Tiefe",
      "ru": "Хрустальный красный жемчуг — средний красный с настоящей глубиной",
      "ar": "لؤلؤ أحمر كريستالي — أحمر متوسط بعمق حقيقي",
      "th": "ไข่มุกแดงคริสตัล — แดงกลางที่มีความลึกจริง",
      "vi": "Ngọc trai đỏ pha lê — đỏ vừa với chiều sâu thực sự",
      "id": "Mutiara Merah Kristal — Merah Sedang dengan Kedalaman Nyata",
      "ms": "Mutiara Merah Kristal — Merah Sederhana dengan Kedalaman Sebenar"
    }
  },
  {
    "rank": 20,
    "title": "2K Matte Black — Flat, Tough and Understated",
    "src": "/media/rank27-own.mp4",
    "poster": "/media/posters/rank27-own.jpg",
    "views": 0,
    "duration": 28,
    "titles": {
      "en": "2K Matte Black — Flat, Tough and Understated",
      "zh": "2K 哑光黑 — 平整、坚韧、低调",
      "es": "Negro mate 2K — plano, resistente y discreto",
      "fr": "Noir mat 2K — plat, robuste et sobre",
      "pt": "Preto fosco 2K — plano, resistente e discreto",
      "de": "2K Mattschwarz — flach, robust und dezent",
      "ru": "2K матовый чёрный — ровный, прочный и сдержанный",
      "ar": "أسود مطفي 2K — مستوٍ، قوي ومتحفظ",
      "th": "ดำด้าน 2K — เรียบ ทนทาน และเรียบง่าย",
      "vi": "Đen mờ 2K — lì, bền và tinh tế",
      "id": "Hitam Matte 2K — Rata, Tangguh dan Bersahaja",
      "ms": "Hitam Matte 2K — Rata, Lasak dan Bersahaja"
    }
  },
  {
    "rank": 21,
    "title": "Special Effect Pearl — Super White With a Green Flop",
    "src": "/media/rank30-own.mp4",
    "poster": "/media/posters/rank30-own.jpg",
    "views": 0,
    "duration": 28,
    "titles": {
      "en": "Special Effect Pearl — Super White With a Green Flop",
      "zh": "特效珍珠 — 超白带绿色侧光变色",
      "es": "Perla de efecto especial — súper blanco con flop verde",
      "fr": "Perle à effet spécial — super blanc avec un flop vert",
      "pt": "Pérola de efeito especial — super branco com flop verde",
      "de": "Spezialeffekt-Perle — Superweiß mit grünem Flop",
      "ru": "Жемчуг со спецэффектом — супербелый с зелёным флопом",
      "ar": "لؤلؤ بتأثير خاص — أبيض فائق مع انعكاس أخضر",
      "th": "ไข่มุกเอฟเฟกต์พิเศษ — ขาวพิเศษเหลือบเขียว",
      "vi": "Ngọc trai hiệu ứng đặc biệt — siêu trắng với ánh xanh lá",
      "id": "Mutiara Efek Khusus — Super Putih dengan Pantulan Hijau",
      "ms": "Mutiara Kesan Khas — Super Putih dengan Kilauan Hijau"
    }
  },
  {
    "rank": 22,
    "title": "Bright Red Metallic — A Red That Turns Heads",
    "src": "/media/rank35-own.mp4",
    "poster": "/media/posters/rank35-own.jpg",
    "views": 0,
    "duration": 31,
    "titles": {
      "en": "Bright Red Metallic — A Red That Turns Heads",
      "zh": "亮红金属漆 — 回头率拉满的红",
      "es": "Rojo brillante metalizado — un rojo que hace girar cabezas",
      "fr": "Rouge vif métallisé — un rouge qui fait tourner les têtes",
      "pt": "Vermelho brilhante metálico — um vermelho que vira cabeças",
      "de": "Leuchtrot Metallic — ein Rot, das Blicke auf sich zieht",
      "ru": "Яркий красный металлик — красный, на который оборачиваются",
      "ar": "أحمر معدني ساطع — أحمر يلفت الأنظار",
      "th": "แดงสดเมทัลลิก — สีแดงที่ใครก็ต้องเหลียวมอง",
      "vi": "Đỏ tươi ánh kim — màu đỏ khiến ai cũng ngoái nhìn",
      "id": "Merah Terang Metalik — Merah yang Membuat Orang Menoleh",
      "ms": "Merah Terang Metalik — Merah yang Membuat Orang Menoleh"
    }
  },
  {
    "rank": 23,
    "title": "Crystal Green Pearl — Special Effect Colour, Fresh Off the Bench",
    "src": "/media/rank39-own.mp4",
    "poster": "/media/posters/rank39-own.jpg",
    "views": 0,
    "duration": 31,
    "titles": {
      "en": "Crystal Green Pearl — Special Effect Colour, Fresh Off the Bench",
      "zh": "水晶绿珍珠 — 特效色，刚下调色台",
      "es": "Perla verde cristal — color de efecto especial, recién salido del banco",
      "fr": "Perle verte cristal — couleur à effet spécial, fraîchement préparée",
      "pt": "Pérola verde cristal — cor de efeito especial, recém-saída da bancada",
      "de": "Kristallgrün-Perleffekt — Spezialfarbe, frisch von der Mischbank",
      "ru": "Хрустальный зелёный жемчуг — спецэффект, только со стола колориста",
      "ar": "لؤلؤ أخضر كريستالي — لون بتأثير خاص، مباشرة من طاولة الخلط",
      "th": "ไข่มุกเขียวคริสตัล — สีเอฟเฟกต์พิเศษ สดจากโต๊ะผสม",
      "vi": "Ngọc trai xanh lá pha lê — màu hiệu ứng đặc biệt, vừa rời bàn pha",
      "id": "Mutiara Hijau Kristal — Warna Efek Khusus, Baru Turun dari Meja",
      "ms": "Mutiara Hijau Kristal — Warna Kesan Khas, Baru Turun dari Meja Bancuhan"
    }
  },
  {
    "rank": 24,
    "title": "Dark Green — Deep Gloss With Real Depth",
    "src": "/media/rank43-own.mp4",
    "poster": "/media/posters/rank43-own.jpg",
    "views": 0,
    "duration": 31,
    "titles": {
      "en": "Dark Green — Deep Gloss With Real Depth",
      "zh": "深绿 — 深邃光泽，有真实深度",
      "es": "Verde oscuro — brillo profundo con profundidad real",
      "fr": "Vert foncé — brillance profonde avec une vraie profondeur",
      "pt": "Verde escuro — brilho profundo com profundidade real",
      "de": "Dunkelgrün — tiefer Glanz mit echter Tiefe",
      "ru": "Тёмно-зелёный — глубокий глянец с настоящей глубиной",
      "ar": "أخضر داكن — لمعان عميق بعمق حقيقي",
      "th": "เขียวเข้ม — ความเงาลึกที่มีความลึกจริง",
      "vi": "Xanh lá đậm — độ bóng sâu với chiều sâu thực sự",
      "id": "Hijau Tua — Kilap Dalam dengan Kedalaman Nyata",
      "ms": "Hijau Gelap — Kilauan Dalam dengan Kedalaman Sebenar"
    }
  },
  {
    "rank": 25,
    "title": "Glass Crystal White Pearl — Extra-Sparkle Special Effect",
    "src": "/media/rank57-own.mp4",
    "poster": "/media/posters/rank57-own.jpg",
    "views": 0,
    "duration": 27,
    "titles": {
      "en": "Glass Crystal White Pearl — Extra-Sparkle Special Effect",
      "zh": "玻璃水晶白珍珠 — 超强闪粉特效",
      "es": "Perla blanca cristal de vidrio — efecto especial con brillo extra",
      "fr": "Perle blanche cristal de verre — effet spécial ultra-scintillant",
      "pt": "Pérola branca cristal de vidro — efeito especial com brilho extra",
      "de": "Glaskristall-Weißperle — Spezialeffekt mit extra Glitzer",
      "ru": "Стеклянный хрустальный белый жемчуг — спецэффект с экстра-блеском",
      "ar": "لؤلؤ أبيض كريستالي زجاجي — تأثير خاص بلمعان إضافي",
      "th": "ไข่มุกขาวคริสตัลแก้ว — เอฟเฟกต์พิเศษประกายเด่นชัด",
      "vi": "Ngọc trai trắng pha lê thủy tinh — hiệu ứng đặc biệt siêu lấp lánh",
      "id": "Mutiara Putih Kristal Kaca — Efek Khusus Ekstra Berkilau",
      "ms": "Mutiara Putih Kristal Kaca — Kesan Khas Ekstra Berkilauan"
    }
  },
  {
    "rank": 26,
    "title": "TECH TALK: How to Mix White Pearl — Crystal vs Regular Pearl, Check the Flop at 45°",
    "src": "/media/white-pearl.mp4",
    "poster": "/media/posters/white-pearl.jpg",
    "views": 0,
    "duration": 107,
    "titles": {
      "en": "TECH TALK: How to Mix White Pearl — Crystal vs Regular Pearl, Check the Flop at 45°",
      "zh": "TECH TALK：白珍珠怎么调 — 水晶珍珠 vs 普通珍珠，45° 看侧光变色",
      "es": "TECH TALK: cómo mezclar perla blanca — perla cristal vs perla normal, revisa el flop a 45°",
      "fr": "TECH TALK : comment mélanger la perle blanche — perle cristal vs perle classique, vérifiez le flop à 45°",
      "pt": "TECH TALK: como misturar pérola branca — pérola cristal vs pérola comum, confira o flop a 45°",
      "de": "TECH TALK: Weißperle mischen — Kristall- vs. Normalperle, Flop bei 45° prüfen",
      "ru": "TECH TALK: как смешивать белый жемчуг — хрустальный vs обычный, проверяем флоп под 45°",
      "ar": "TECH TALK: كيفية خلط اللؤلؤ الأبيض — اللؤلؤ الكريستالي مقابل العادي، تحقق من الانعكاس عند 45°",
      "th": "TECH TALK: วิธีผสมไข่มุกขาว — ไข่มุกคริสตัล vs ไข่มุกธรรมดา ดูการเหลือบที่ 45°",
      "vi": "TECH TALK: cách pha ngọc trai trắng — ngọc trai pha lê vs ngọc trai thường, kiểm tra ánh màu ở 45°",
      "id": "TECH TALK: Cara Mencampur Mutiara Putih — Mutiara Kristal vs Mutiara Biasa, Cek Pantulan di 45°",
      "ms": "TECH TALK: Cara Membancuh Mutiara Putih — Mutiara Kristal vs Mutiara Biasa, Semak Kilauan pada 45°"
    }
  },
  {
    "rank": 27,
    "title": "Bright Red Pour: Fresh Colour Flowing Into the Tin",
    "src": "/media/ai-01-pour-red.mp4",
    "poster": "/media/posters/ai-01-pour-red.jpg",
    "views": 0,
    "duration": 13,
    "titles": {
      "en": "Bright Red Pour: Fresh Colour Flowing Into the Tin",
      "zh": "亮红倾倒：新鲜色漆流入罐中",
      "es": "Vertido rojo brillante: color fresco fluyendo a la lata",
      "fr": "Versement rouge vif : couleur fraîche qui coule dans le pot",
      "pt": "Despejo vermelho brilhante: cor fresca fluindo para a lata",
      "de": "Leuchtrot gießen: frische Farbe fließt in die Dose",
      "ru": "Ярко-красный розлив: свежая краска течёт в банку",
      "ar": "سكب أحمر ساطع: لون جديد يتدفق إلى العلبة",
      "th": "เทสีแดงสด: สีใหม่ไหลลงกระป๋อง",
      "vi": "Rót đỏ tươi: màu mới chảy vào lon",
      "id": "Tuangan Merah Terang: Warna Segar Mengalir ke Kaleng",
      "ms": "Tuangan Merah Terang: Warna Segar Mengalir ke Dalam Tin"
    }
  },
  {
    "rank": 28,
    "title": "Top-Down Black: Deep Gloss Filling a Willis Tin",
    "src": "/media/ai-02-topdown-black.mp4",
    "poster": "/media/posters/ai-02-topdown-black.jpg",
    "views": 0,
    "duration": 13,
    "titles": {
      "en": "Top-Down Black: Deep Gloss Filling a Willis Tin",
      "zh": "俯视黑漆：深邃光泽灌满威利斯罐",
      "es": "Negro desde arriba: brillo profundo llenando una lata Willis",
      "fr": "Noir vu du dessus : brillance profonde remplissant un pot Willis",
      "pt": "Preto de cima: brilho profundo enchendo uma lata Willis",
      "de": "Schwarz von oben: tiefer Glanz füllt eine Willis-Dose",
      "ru": "Чёрный сверху: глубокий глянец наполняет банку Willis",
      "ar": "أسود من الأعلى: لمعان عميق يملأ علبة Willis",
      "th": "ดำมุมบน: ความเงาลึกเต็มกระป๋อง Willis",
      "vi": "Đen từ trên xuống: độ bóng sâu đầy một lon Willis",
      "id": "Hitam dari Atas: Kilap Dalam Mengisi Kaleng Willis",
      "ms": "Hitam dari Atas: Kilauan Dalam Mengisi Tin Willis"
    }
  },
  {
    "rank": 29,
    "title": "Warehouse Walkthrough: Pallets of Willis Paint, Ready to Ship",
    "src": "/media/ai-03-warehouse.mp4",
    "poster": "/media/posters/ai-03-warehouse.jpg",
    "views": 0,
    "duration": 13,
    "titles": {
      "en": "Warehouse Walkthrough: Pallets of Willis Paint, Ready to Ship",
      "zh": "仓库巡览：一托盘托盘的威利斯漆，随时发货",
      "es": "Recorrido por el almacén: palets de pintura Willis, listos para enviar",
      "fr": "Visite de l’entrepôt : palettes de peinture Willis, prêtes à partir",
      "pt": "Tour pelo armazém: paletes de tinta Willis, prontos para envio",
      "de": "Lagerrundgang: Paletten mit Willis-Lack, versandbereit",
      "ru": "Прогулка по складу: палеты краски Willis, готовы к отправке",
      "ar": "جولة في المستودع: منصات دهان Willis جاهزة للشحن",
      "th": "เดินชมคลังสินค้า: พาเลทสี Willis พร้อมจัดส่ง",
      "vi": "Tham quan kho: các pallet sơn Willis, sẵn sàng xuất hàng",
      "id": "Tur Gudang: Palet Cat Willis, Siap Kirim",
      "ms": "Lawatan Gudang: Palet Cat Willis, Sedia untuk Dihantar"
    }
  },
  {
    "rank": 30,
    "title": "Loading Day: Forklifts Filling a Container for Export",
    "src": "/media/ai-04-loading.mp4",
    "poster": "/media/posters/ai-04-loading.jpg",
    "views": 0,
    "duration": 13,
    "titles": {
      "en": "Loading Day: Forklifts Filling a Container for Export",
      "zh": "装柜日：叉车把集装箱装满出口",
      "es": "Día de carga: carretillas llenando un contenedor para exportar",
      "fr": "Jour de chargement : chariots élévateurs remplissant un conteneur pour l’export",
      "pt": "Dia de carregamento: empilhadeiras enchendo um contêiner para exportação",
      "de": "Verladetag: Gabelstapler füllen einen Container für den Export",
      "ru": "День погрузки: погрузчики заполняют контейнер на экспорт",
      "ar": "يوم التحميل: رافعات شوكية تملأ حاوية للتصدير",
      "th": "วันโหลดสินค้า: รถโฟล์คลิฟท์บรรจุตู้คอนเทนเนอร์เพื่อส่งออก",
      "vi": "Ngày đóng hàng: xe nâng chất đầy container xuất khẩu",
      "id": "Hari Muat: Forklift Mengisi Kontainer untuk Ekspor",
      "ms": "Hari Memuat: Forklift Mengisi Kontena untuk Eksport"
    }
  },
  {
    "rank": 31,
    "title": "In the Booth: Spraying a Pearl White Door Panel",
    "src": "/media/ai-05-spray-booth.mp4",
    "poster": "/media/posters/ai-05-spray-booth.jpg",
    "views": 0,
    "duration": 13,
    "titles": {
      "en": "In the Booth: Spraying a Pearl White Door Panel",
      "zh": "在喷房里：喷涂珍珠白门板",
      "es": "En la cabina: pintando un panel de puerta blanco perla",
      "fr": "Dans la cabine : pulvérisation d’un panneau de porte blanc perle",
      "pt": "Na cabine: pintando um painel de porta branco pérola",
      "de": "In der Kabine: eine perlmuttweiße Tür wird lackiert",
      "ru": "В камере: красим дверную панель в жемчужно-белый",
      "ar": "في غرفة الرش: رش لوح باب أبيض لؤلؤي",
      "th": "ในห้องพ่นสี: พ่นแผงประตูสีขาวไข่มุก",
      "vi": "Trong buồng sơn: phun tấm cửa trắng ngọc trai",
      "id": "Di Bilik Semprot: Menyemprot Panel Pintu Putih Mutiara",
      "ms": "Di Bilik Semburan: Menyembur Panel Pintu Putih Mutiara"
    }
  },
  {
    "rank": 32,
    "title": "Pearl Purple Up Close: Fine Pearl, Liquid-Satin Flow",
    "src": "/media/ai-06-pearl-purple.mp4",
    "poster": "/media/posters/ai-06-pearl-purple.jpg",
    "views": 0,
    "duration": 13,
    "titles": {
      "en": "Pearl Purple Up Close: Fine Pearl, Liquid-Satin Flow",
      "zh": "珍珠紫近景：珠光细腻，流动如液态缎面",
      "es": "Púrpura perla de cerca: perla fina, flujo de satén líquido",
      "fr": "Violet perle en gros plan : perle fine, flux de satin liquide",
      "pt": "Roxo pérola de perto: pérola fina, fluxo de cetim líquido",
      "de": "Perlmuttviolett aus der Nähe: feine Perle, flüssiger Satinfluss",
      "ru": "Жемчужный фиолетовый вблизи: мелкий жемчуг, жидкий атласный поток",
      "ar": "بنفسجي لؤلؤي عن قرب: لؤلؤ ناعم، تدفق حريري سائل",
      "th": "ม่วงไข่มุกแบบใกล้: ไข่มุกละเอียด ไหลดั่งซาตินเหลว",
      "vi": "Tím ngọc trai cận cảnh: ngọc trai mịn, dòng chảy satin lỏng",
      "id": "Ungu Mutiara dari Dekat: Mutiara Halus, Aliran Satin Cair",
      "ms": "Ungu Mutiara dari Dekat: Mutiara Halus, Aliran Satin Cecair"
    }
  },
  {
    "rank": 33,
    "title": "Pearl Purple Car Paint That Shifts With the Light",
    "src": "/media/20240428_7362722900740181253.mp4",
    "poster": "/media/posters/20240428_7362722900740181253.jpg",
    "views": 10900,
    "duration": 4,
    "titles": {
      "en": "Pearl Purple Car Paint That Shifts With the Light",
      "zh": "随光变色的珍珠紫汽车漆",
      "es": "Pintura de coche púrpura perla que cambia con la luz",
      "fr": "Peinture auto violet perle qui change avec la lumière",
      "pt": "Tinta automotiva roxa pérola que muda com a luz",
      "de": "Perlmuttvioletter Autolack, der sich im Licht verändert",
      "ru": "Жемчужно-фиолетовая автокраска, меняющаяся на свету",
      "ar": "دهان سيارات بنفسجي لؤلؤي يتغير مع الضوء",
      "th": "สีรถม่วงไข่มุกที่เปลี่ยนไปตามแสง",
      "vi": "Sơn ô tô tím ngọc trai thay đổi theo ánh sáng",
      "id": "Cat Mobil Ungu Mutiara yang Berubah Mengikuti Cahaya",
      "ms": "Cat Kereta Ungu Mutiara yang Berubah Mengikut Cahaya"
    }
  },
  {
    "rank": 34,
    "title": "Bright Red, Zero Apologies: A Red That Turns Heads in the Booth",
    "src": "/media/20240428_7362719964328938757.mp4",
    "poster": "/media/posters/20240428_7362719964328938757.jpg",
    "views": 10800,
    "duration": 6,
    "titles": {
      "en": "Bright Red, Zero Apologies: A Red That Turns Heads in the Booth",
      "zh": "亮红，毫不妥协：喷房里回头率拉满的红",
      "es": "Rojo brillante, sin disculpas: un rojo que hace girar cabezas en la cabina",
      "fr": "Rouge vif, sans excuses : un rouge qui fait tourner les têtes dans la cabine",
      "pt": "Vermelho brilhante, sem desculpas: um vermelho que vira cabeças na cabine",
      "de": "Leuchtrot, ohne Kompromisse: ein Rot, das in der Kabine Blicke anzieht",
      "ru": "Яркий красный, без извинений: красный, на который оборачиваются в камере",
      "ar": "أحمر ساطع بلا اعتذار: أحمر يلفت الأنظار في غرفة الرش",
      "th": "แดงสด ไม่ต้องขอโทษใคร: สีแดงที่ใครก็ต้องเหลียวมองในห้องพ่น",
      "vi": "Đỏ tươi, không cần xin lỗi: màu đỏ khiến ai cũng ngoái nhìn trong buồng sơn",
      "id": "Merah Terang, Tanpa Maaf: Merah yang Membuat Orang Menoleh di Bilik Semprot",
      "ms": "Merah Terang, Tanpa Maaf: Merah yang Membuat Orang Menoleh di Bilik Semburan"
    }
  },
  {
    "rank": 35,
    "title": "The Finish Everyone Stops Scrolling For - Special Effect Car Paint in Motion",
    "src": "/media/20240401_7352835841724632325.mp4",
    "poster": "/media/posters/20240401_7352835841724632325.jpg",
    "views": 9754,
    "duration": 4,
    "titles": {
      "en": "The Finish Everyone Stops Scrolling For - Special Effect Car Paint in Motion",
      "zh": "让人停下滑动的漆面 — 特效汽车漆动态展示",
      "es": "El acabado por el que todos dejan de deslizar — pintura de efecto especial en movimiento",
      "fr": "La finition qui arrête tous les défilements — peinture à effet spécial en mouvement",
      "pt": "O acabamento que faz todos pararem de rolar — tinta de efeito especial em movimento",
      "de": "Das Finish, bei dem alle stoppen — Spezialeffekt-Autolack in Bewegung",
      "ru": "Покрытие, ради которого все останавливают ленту — спецэффект в движении",
      "ar": "اللمسة التي تجعل الجميع يتوقف عن التمرير — دهان سيارات بتأثير خاص في حركة",
      "th": "ผิวสัมผัสที่ทำให้ทุกคนหยุดเลื่อน — สีรถเอฟเฟกต์พิเศษเคลื่อนไหว",
      "vi": "Lớp hoàn thiện khiến mọi người dừng lướt — sơn ô tô hiệu ứng đặc biệt đang chuyển động",
      "id": "Hasil Akhir yang Membuat Semua Berhenti Menggulir — Cat Mobil Efek Khusus Bergerak",
      "ms": "Kemasan yang Membuat Semua Berhenti Menatal — Cat Kereta Kesan Khas Bergerak"
    }
  },
  {
    "rank": 36,
    "title": "Pearl Black: The Deep, Quiet Shine Every Painter Wants to Spray",
    "src": "/media/20240507_7366168295420071186.mp4",
    "poster": "/media/posters/20240507_7366168295420071186.jpg",
    "views": 5179,
    "duration": 5,
    "titles": {
      "en": "Pearl Black: The Deep, Quiet Shine Every Painter Wants to Spray",
      "zh": "珍珠黑：每位喷漆师都想喷的深邃静谧光泽",
      "es": "Negro perla: el brillo profundo y sereno que todo pintor quiere aplicar",
      "fr": "Noir perle : l’éclat profond et calme que tout peintre veut pulvériser",
      "pt": "Preto pérola: o brilho profundo e sereno que todo pintor quer aplicar",
      "de": "Perlschwarz: der tiefe, ruhige Glanz, den jeder Lackierer sprühen will",
      "ru": "Жемчужный чёрный: глубокий, тихий блеск, который хочет нанести каждый маляр",
      "ar": "أسود لؤلؤي: اللمعان العميق الهادئ الذي يريد كل دهّان رشه",
      "th": "ดำไข่มุก: ความเงาลึกและเงียบที่ช่างพ่นทุกคนอยากพ่น",
      "vi": "Đen ngọc trai: độ bóng sâu, tĩnh lặng mà mọi thợ sơn đều muốn phun",
      "id": "Hitam Mutiara: Kilau Dalam dan Tenang yang Ingin Disemprot Setiap Pelukis",
      "ms": "Hitam Mutiara: Kilauan Dalam dan Tenang yang Ingin Disembur Setiap Penyembur"
    }
  },
  {
    "rank": 37,
    "title": "Mixing a Pearl Silver Palette by Hand - Inside Our Colour Lab",
    "src": "/media/20240315_7346494540242636037.mp4",
    "poster": "/media/posters/20240315_7346494540242636037.jpg",
    "views": 4863,
    "duration": 6,
    "titles": {
      "en": "Mixing a Pearl Silver Palette by Hand - Inside Our Colour Lab",
      "zh": "手工调一盘珍珠银 — 走进我们的调色实验室",
      "es": "Mezclando a mano una paleta plata perla — dentro de nuestro laboratorio de color",
      "fr": "Mélange à la main d’une palette argent perle — dans notre laboratoire couleur",
      "pt": "Misturando à mão uma paleta prata pérola — dentro do nosso laboratório de cores",
      "de": "Eine Perlsilber-Palette von Hand mischen — in unserem Farblabor",
      "ru": "Смешиваем палитру жемчужного серебра вручную — в нашей лаборатории цвета",
      "ar": "خلط لوحة فضية لؤلؤية يدويًا — داخل مختبر الألوان لدينا",
      "th": "ผสมจานสีเงินไข่มุกด้วยมือ — ภายในห้องแล็บสีของเรา",
      "vi": "Pha bảng màu bạc ngọc trai bằng tay — bên trong phòng lab màu của chúng tôi",
      "id": "Mencampur Palet Perak Mutiara dengan Tangan — Di Dalam Lab Warna Kami",
      "ms": "Membancuh Palet Perak Mutiara dengan Tangan — Di Dalam Makmal Warna Kami"
    }
  },
  {
    "rank": 38,
    "title": "Pearl White Done Right: Clean, Bright and Full of Sparkle",
    "src": "/media/20240509_7366917314563804422.mp4",
    "poster": "/media/posters/20240509_7366917314563804422.jpg",
    "views": 4702,
    "duration": 4,
    "titles": {
      "en": "Pearl White Done Right: Clean, Bright and Full of Sparkle",
      "zh": "珍珠白这样才对：干净、明亮、满是光泽",
      "es": "Blanco perla bien hecho: limpio, luminoso y lleno de brillo",
      "fr": "Blanc perle réussi : net, lumineux et plein d’éclat",
      "pt": "Branco pérola bem feito: limpo, brilhante e cheio de brilho",
      "de": "Perlmuttweiß richtig gemacht: sauber, hell und voller Glanz",
      "ru": "Жемчужно-белый как надо: чистый, яркий и полный блеска",
      "ar": "أبيض لؤلؤي كما يجب: نظيف ومشرق ومليء بالبريق",
      "th": "ขาวไข่มุกที่ถูกต้อง: สะอาด สดใส และเต็มไปด้วยประกาย",
      "vi": "Trắng ngọc trai đúng chuẩn: sạch, sáng và đầy lấp lánh",
      "id": "Putih Mutiara yang Benar: Bersih, Cerah dan Penuh Kilau",
      "ms": "Putih Mutiara yang Betul: Bersih, Cerah dan Penuh Kilauan"
    }
  },
  {
    "rank": 39,
    "title": "Pure Silver, Liquid Metal Look - Customisable Refinish Colour",
    "src": "/media/20240327_7350985426171137285.mp4",
    "poster": "/media/posters/20240327_7350985426171137285.jpg",
    "views": 4545,
    "duration": 6,
    "titles": {
      "en": "Pure Silver, Liquid Metal Look - Customisable Refinish Colour",
      "zh": "纯银，液态金属感 — 可定制修补色",
      "es": "Plata pura, aspecto de metal líquido — color de retoque personalizable",
      "fr": "Argent pur, aspect métal liquide — couleur de retouche personnalisable",
      "pt": "Prata pura, visual de metal líquido — cor de retoque personalizável",
      "de": "Reines Silber, Flüssigmetall-Look — anpassbare Reparaturfarbe",
      "ru": "Чистое серебро, вид жидкого металла — настраиваемый цвет для ремонта",
      "ar": "فضي نقي، مظهر معدن سائل — لون إصلاح قابل للتخصيص",
      "th": "เงินบริสุทธิ์ ลุคโลหะเหลว — สีซ่อมที่ปรับแต่งได้",
      "vi": "Bạc nguyên chất, vẻ kim loại lỏng — màu sửa chữa tùy chỉnh được",
      "id": "Perak Murni, Tampilan Logam Cair — Warna Perbaikan yang Dapat Disesuaikan",
      "ms": "Perak Tulen, Rupa Logam Cecair — Warna Pembaikan Boleh Disesuaikan"
    }
  },
  {
    "rank": 40,
    "title": "Dark Green With Real Depth - Not Your Average Fleet Green",
    "src": "/media/20240417_7358772729350229254.mp4",
    "poster": "/media/posters/20240417_7358772729350229254.jpg",
    "views": 1307,
    "duration": 11,
    "titles": {
      "en": "Dark Green With Real Depth - Not Your Average Fleet Green",
      "zh": "有真实深度的深绿 — 不是普通的车队绿",
      "es": "Verde oscuro con profundidad real — no es el verde de flota de siempre",
      "fr": "Vert foncé avec une vraie profondeur — pas le vert de flotte ordinaire",
      "pt": "Verde escuro com profundidade real — não é o verde de frota comum",
      "de": "Dunkelgrün mit echter Tiefe — kein gewöhnliches Flottengrün",
      "ru": "Тёмно-зелёный с настоящей глубиной — не обычный «парковый» зелёный",
      "ar": "أخضر داكن بعمق حقيقي — ليس أخضر الأساطيل المعتاد",
      "th": "เขียวเข้มที่มีความลึกจริง — ไม่ใช่เขียวรถฟลีทธรรมดา",
      "vi": "Xanh lá đậm với chiều sâu thực — không phải xanh đội xe thông thường",
      "id": "Hijau Tua dengan Kedalaman Nyata — Bukan Hijau Armada Biasa",
      "ms": "Hijau Gelap dengan Kedalaman Sebenar — Bukan Hijau Armada Biasa"
    }
  },
  {
    "rank": 41,
    "title": "Orange That Pops Under Any Light - Custom Car Paint Colour",
    "src": "/media/20240509_7366912343621537029.mp4",
    "poster": "/media/posters/20240509_7366912343621537029.jpg",
    "views": 1132,
    "duration": 4,
    "titles": {
      "en": "Orange That Pops Under Any Light - Custom Car Paint Colour",
      "zh": "在任何光线下都抢眼的橙 — 定制汽车漆色",
      "es": "Naranja que destaca bajo cualquier luz — color de coche personalizado",
      "fr": "Orange qui ressort sous toutes les lumières — couleur auto personnalisée",
      "pt": "Laranja que se destaca sob qualquer luz — cor automotiva personalizada",
      "de": "Orange, das bei jedem Licht heraussticht — individuelle Autolackfarbe",
      "ru": "Оранжевый, который выделяется при любом свете — индивидуальный цвет авто",
      "ar": "برتقالي يبرز تحت أي إضاءة — لون سيارات مخصص",
      "th": "ส้มที่โดดเด่นภายใต้แสงใดๆ — สีรถสั่งทำพิเศษ",
      "vi": "Cam nổi bật dưới mọi ánh sáng — màu sơn ô tô tùy chỉnh",
      "id": "Oranye yang Menonjol di Bawah Cahaya Apa Pun — Warna Cat Mobil Kustom",
      "ms": "Oren yang Menonjol di Bawah Sebarang Cahaya — Warna Cat Kereta Tersuai"
    }
  },
  {
    "rank": 42,
    "title": "Silver Gray: The Understated Colour That Sells Itself",
    "src": "/media/20240419_7359505590034435334.mp4",
    "poster": "/media/posters/20240419_7359505590034435334.jpg",
    "views": 956,
    "duration": 4,
    "titles": {
      "en": "Silver Gray: The Understated Colour That Sells Itself",
      "zh": "银灰：低调却自带销量的颜色",
      "es": "Gris plata: el color discreto que se vende solo",
      "fr": "Gris argent : la couleur sobre qui se vend toute seule",
      "pt": "Cinza prata: a cor discreta que se vende sozinha",
      "de": "Silbergrau: die dezente Farbe, die sich von selbst verkauft",
      "ru": "Серебристо-серый: сдержанный цвет, который продаёт сам себя",
      "ar": "رمادي فضي: اللون المتحفظ الذي يبيع نفسه",
      "th": "เทาเงิน: สีเรียบง่ายที่ขายตัวเองได้",
      "vi": "Xám bạc: màu tinh tế tự bán chính nó",
      "id": "Abu-abu Perak: Warna Bersahaja yang Terjual Sendiri",
      "ms": "Kelabu Perak: Warna Bersahaja yang Terjual Sendiri"
    }
  },
  {
    "rank": 43,
    "title": "Grass Green, Fresh Off the Mixing Bench",
    "src": "/media/20240419_7359500904690617606.mp4",
    "poster": "/media/posters/20240419_7359500904690617606.jpg",
    "views": 927,
    "duration": 5,
    "titles": {
      "en": "Grass Green, Fresh Off the Mixing Bench",
      "zh": "草绿，刚下调色台",
      "es": "Verde hierba, recién salido del banco de mezcla",
      "fr": "Vert herbe, fraîchement préparé à l’établi",
      "pt": "Verde grama, recém-saído da bancada de mistura",
      "de": "Grasgrün, frisch von der Mischbank",
      "ru": "Травяной зелёный, только со стола колориста",
      "ar": "أخضر عشبي، مباشرة من طاولة الخلط",
      "th": "เขียวหญ้า สดจากโต๊ะผสมสี",
      "vi": "Xanh cỏ, vừa rời bàn pha màu",
      "id": "Hijau Rumput, Baru Turun dari Meja Pencampuran",
      "ms": "Hijau Rumput, Baru Turun dari Meja Bancuhan"
    }
  },
  {
    "rank": 44,
    "title": "Glass Green - A Clear, Gem-Like Green for Standout Finishes",
    "src": "/media/20240412_7356919689353727238.mp4",
    "poster": "/media/posters/20240412_7356919689353727238.jpg",
    "views": 898,
    "duration": 6,
    "titles": {
      "en": "Glass Green - A Clear, Gem-Like Green for Standout Finishes",
      "zh": "玻璃绿 — 清澈如宝石的绿，效果出众",
      "es": "Verde vidrio — un verde claro, como una gema, para acabados que destacan",
      "fr": "Vert verre — un vert clair, comme une gemme, pour des finitions qui se démarquent",
      "pt": "Verde vidro — um verde claro, como uma gema, para acabamentos de destaque",
      "de": "Glasgrün — ein klares, edelsteinartiges Grün für auffällige Finishes",
      "ru": "Стеклянный зелёный — чистый, как драгоценный камень, для эффектных покрытий",
      "ar": "أخضر زجاجي — أخضر صافٍ كالجوهرة لتشطيبات بارزة",
      "th": "เขียวแก้ว — เขียวใสเหมือนอัญมณี สำหรับงานที่โดดเด่น",
      "vi": "Xanh thủy tinh — xanh trong như đá quý cho lớp hoàn thiện nổi bật",
      "id": "Hijau Kaca — Hijau Jernih Seperti Permata untuk Hasil Akhir Menonjol",
      "ms": "Hijau Kaca — Hijau Jernih Seperti Permata untuk Kemasan Menonjol"
    }
  },
  {
    "rank": 45,
    "title": "Silver White With a Soft Pearl Glow",
    "src": "/media/20240413_7357153732016016646.mp4",
    "poster": "/media/posters/20240413_7357153732016016646.jpg",
    "views": 885,
    "duration": 6,
    "titles": {
      "en": "Silver White With a Soft Pearl Glow",
      "zh": "银白，带柔和珠光",
      "es": "Blanco plata con un suave brillo perla",
      "fr": "Blanc argenté avec un doux éclat perlé",
      "pt": "Branco prata com um suave brilho pérola",
      "de": "Silberweiß mit weichem Perlmuttglanz",
      "ru": "Серебристо-белый с мягким жемчужным сиянием",
      "ar": "أبيض فضي مع توهج لؤلؤي ناعم",
      "th": "ขาวเงินกับประกายไข่มุกนุ่มนวล",
      "vi": "Trắng bạc với ánh ngọc trai dịu nhẹ",
      "id": "Putih Perak dengan Kilau Mutiara Lembut",
      "ms": "Putih Perak dengan Kilauan Mutiara Lembut"
    }
  },
  {
    "rank": 46,
    "title": "Today's Bench Work: Dialling In a Pearl Blue",
    "src": "/media/20240315_7346489854353558790.mp4",
    "poster": "/media/posters/20240315_7346489854353558790.jpg",
    "views": 822,
    "duration": 8,
    "titles": {
      "en": "Today's Bench Work: Dialling In a Pearl Blue",
      "zh": "今日台面工作：调准一只珍珠蓝",
      "es": "Trabajo de hoy en el banco: ajustando un azul perla",
      "fr": "Travail du jour à l’établi : réglage d’un bleu perle",
      "pt": "Trabalho de hoje na bancada: ajustando um azul pérola",
      "de": "Heutige Bankarbeit: ein Perlblau wird eingestellt",
      "ru": "Сегодня на столе: настраиваем жемчужный синий",
      "ar": "عمل الطاولة اليوم: ضبط أزرق لؤلؤي",
      "th": "งานโต๊ะวันนี้: ปรับสีน้ำเงินไข่มุก",
      "vi": "Công việc hôm nay: chỉnh một màu xanh ngọc trai",
      "id": "Pekerjaan Meja Hari Ini: Menyetel Biru Mutiara",
      "ms": "Kerja Meja Hari Ini: Melaras Biru Mutiara"
    }
  },
  {
    "rank": 47,
    "title": "Pick a Colour, Any Colour - Tell Us Your Favourite in the Comments",
    "src": "/media/20240408_7355439845503700230.mp4",
    "poster": "/media/posters/20240408_7355439845503700230.jpg",
    "views": 793,
    "duration": 7,
    "titles": {
      "en": "Pick a Colour, Any Colour - Tell Us Your Favourite in the Comments",
      "zh": "选个颜色，随便选 — 在评论区告诉我们你的最爱",
      "es": "Elige un color, cualquiera — cuéntanos tu favorito en los comentarios",
      "fr": "Choisissez une couleur, n’importe laquelle — dites-nous votre préférée en commentaires",
      "pt": "Escolha uma cor, qualquer cor — conte-nos a sua favorita nos comentários",
      "de": "Wählen Sie eine Farbe, irgendeine — verraten Sie uns Ihren Favoriten in den Kommentaren",
      "ru": "Выберите цвет, любой цвет — расскажите о своём любимом в комментариях",
      "ar": "اختر لونًا، أي لون — أخبرنا بمفضل لديك في التعليقات",
      "th": "เลือกสีใดก็ได้ — บอกเราว่าคุณชอบสีไหนในคอมเมนต์",
      "vi": "Chọn một màu, bất kỳ màu nào — cho chúng tôi biết màu yêu thích của bạn ở phần bình luận",
      "id": "Pilih Warna, Warna Apa Saja — Beri Tahu Favorit Anda di Komentar",
      "ms": "Pilih Warna, Sebarang Warna — Beritahu Kegemaran Anda dalam Komen"
    }
  },
  {
    "rank": 48,
    "title": "Laser Silver: Sharp, Bright and Mirror-Clean",
    "src": "/media/20240418_7359007811323448582.mp4",
    "poster": "/media/posters/20240418_7359007811323448582.jpg",
    "views": 758,
    "duration": 5,
    "titles": {
      "en": "Laser Silver: Sharp, Bright and Mirror-Clean",
      "zh": "激光银：锐利、明亮、镜面般干净",
      "es": "Plata láser: nítida, brillante y limpia como un espejo",
      "fr": "Argent laser : net, lumineux et propre comme un miroir",
      "pt": "Prata laser: nítida, brilhante e limpa como espelho",
      "de": "Lasersilber: scharf, hell und spiegelblank",
      "ru": "Лазерное серебро: чёткое, яркое и зеркально чистое",
      "ar": "فضي ليزري: حاد ومشرق ونظيف كالمرآة",
      "th": "เงินเลเซอร์: คม สดใส และสะอาดเหมือนกระจก",
      "vi": "Bạc laser: sắc nét, sáng và sạch như gương",
      "id": "Perak Laser: Tajam, Terang dan Bersih Seperti Cermin",
      "ms": "Perak Laser: Tajam, Terang dan Bersih Seperti Cermin"
    }
  },
  {
    "rank": 49,
    "title": "Dark Blue, Full-Length Look - 17 Seconds of Deep Gloss",
    "src": "/media/20240507_7366175179283680530.mp4",
    "poster": "/media/posters/20240507_7366175179283680530.jpg",
    "views": 751,
    "duration": 15,
    "titles": {
      "en": "Dark Blue, Full-Length Look - 17 Seconds of Deep Gloss",
      "zh": "深蓝全景 — 17 秒的深邃光泽",
      "es": "Azul oscuro, vista completa — 17 segundos de brillo profundo",
      "fr": "Bleu foncé, vue complète — 17 secondes de brillance profonde",
      "pt": "Azul escuro, vista completa — 17 segundos de brilho profundo",
      "de": "Dunkelblau in voller Länge — 17 Sekunden tiefer Glanz",
      "ru": "Тёмно-синий, полный обзор — 17 секунд глубокого глянца",
      "ar": "أزرق داكن، نظرة كاملة — 17 ثانية من اللمعان العميق",
      "th": "น้ำเงินเข้ม แบบเต็มตา — 17 วินาทีแห่งความเงาลึก",
      "vi": "Xanh dương đậm, góc nhìn toàn cảnh — 17 giây độ bóng sâu",
      "id": "Biru Tua, Tampilan Penuh — 17 Detik Kilap Dalam",
      "ms": "Biru Gelap, Pandangan Penuh — 17 Saat Kilauan Dalam"
    }
  },
  {
    "rank": 50,
    "title": "Inside the Factory: Where Your Next Paint Order Starts",
    "src": "/media/20240614_7380310554121948422.mp4",
    "poster": "/media/posters/20240614_7380310554121948422.jpg",
    "views": 681,
    "duration": 8,
    "titles": {
      "en": "Inside the Factory: Where Your Next Paint Order Starts",
      "zh": "走进工厂：你的下一单油漆从这里开始",
      "es": "Dentro de la fábrica: donde empieza tu próximo pedido de pintura",
      "fr": "Dans l’usine : là où commence votre prochaine commande de peinture",
      "pt": "Dentro da fábrica: onde começa o seu próximo pedido de tinta",
      "de": "In der Fabrik: wo Ihre nächste Lackbestellung beginnt",
      "ru": "Внутри завода: где начинается ваш следующий заказ краски",
      "ar": "داخل المصنع: حيث يبدأ طلب الدهان التالي لديك",
      "th": "ภายในโรงงาน: จุดเริ่มต้นของออเดอร์สีครั้งต่อไปของคุณ",
      "vi": "Bên trong nhà máy: nơi đơn hàng sơn tiếp theo của bạn bắt đầu",
      "id": "Di Dalam Pabrik: Tempat Pesanan Cat Anda Berikutnya Dimulai",
      "ms": "Di Dalam Kilang: Tempat Pesanan Cat Anda Seterusnya Bermula"
    }
  },
  {
    "rank": 51,
    "title": "Is This Bright Enough for You? Twenty Seconds, You Decide",
    "src": "/media/20240105_7320502442976677125.mp4",
    "poster": "/media/posters/20240105_7320502442976677125.jpg",
    "views": 659,
    "duration": 17,
    "titles": {
      "en": "Is This Bright Enough for You? Twenty Seconds, You Decide",
      "zh": "这个亮度够吗？二十秒，你说了算",
      "es": "¿Es lo bastante brillante para ti? Veinte segundos, tú decides",
      "fr": "Assez lumineux pour vous ? Vingt secondes, à vous de juger",
      "pt": "Brilhante o suficiente para você? Vinte segundos, você decide",
      "de": "Hell genug für Sie? Zwanzig Sekunden, Sie entscheiden",
      "ru": "Достаточно ярко для вас? Двадцать секунд — решайте сами",
      "ar": "هل هذا ساطع بما يكفي لك؟ عشرون ثانية، القرار لك",
      "th": "สว่างพอสำหรับคุณไหม? ยี่สิบวินาที คุณตัดสินใจ",
      "vi": "Đủ sáng cho bạn chưa? Hai mươi giây, bạn quyết định",
      "id": "Cukup Terang untuk Anda? Dua Puluh Detik, Anda yang Menentukan",
      "ms": "Cukup Terang untuk Anda? Dua Puluh Saat, Anda yang Tentukan"
    }
  },
  {
    "rank": 52,
    "title": "Hand-Mixed at the Bench: No Machines, Just a Colourist's Eye",
    "src": "/media/20240613_7379791475648875781.mp4",
    "poster": "/media/posters/20240613_7379791475648875781.jpg",
    "views": 655,
    "duration": 12,
    "titles": {
      "en": "Hand-Mixed at the Bench: No Machines, Just a Colourist's Eye",
      "zh": "在调色台手工调配：没有机器，只有调色师的眼睛",
      "es": "Mezclado a mano en el banco: sin máquinas, solo el ojo del colorista",
      "fr": "Mélangé à la main à l’établi : pas de machines, juste l’œil du coloriste",
      "pt": "Misturado à mão na bancada: sem máquinas, só o olho do colorista",
      "de": "Von Hand an der Bank gemischt: keine Maschinen, nur das Auge des Koloristen",
      "ru": "Смешано вручную на столе: никаких машин, только глаз колориста",
      "ar": "مخلوط يدويًا على الطاولة: بلا آلات، فقط عين خبير الألوان",
      "th": "ผสมด้วยมือที่โต๊ะ: ไม่มีเครื่องจักร มีเพียงสายตาของนักผสมสี",
      "vi": "Pha bằng tay tại bàn: không máy móc, chỉ con mắt của thợ pha màu",
      "id": "Dicampur Tangan di Meja: Tanpa Mesin, Hanya Mata Sang Pencampur Warna",
      "ms": "Dibancuh Tangan di Meja: Tanpa Mesin, Hanya Mata Pakar Warna"
    }
  },
  {
    "rank": 53,
    "title": "From Our Mixing Room to Your Spray Booth",
    "src": "/media/20240615_7380681573768727813.mp4",
    "poster": "/media/posters/20240615_7380681573768727813.jpg",
    "views": 643,
    "duration": 8,
    "titles": {
      "en": "From Our Mixing Room to Your Spray Booth",
      "zh": "从我们的调漆房到你的喷房",
      "es": "De nuestra sala de mezcla a tu cabina de pintura",
      "fr": "De notre salle de mélange à votre cabine de peinture",
      "pt": "Da nossa sala de mistura para a sua cabine de pintura",
      "de": "Von unserem Mischraum in Ihre Lackierkabine",
      "ru": "Из нашей комнаты смешивания — в вашу покрасочную камеру",
      "ar": "من غرفة الخلط لدينا إلى غرفة الرش لديك",
      "th": "จากห้องผสมสีของเราถึงห้องพ่นสีของคุณ",
      "vi": "Từ phòng pha màu của chúng tôi đến buồng sơn của bạn",
      "id": "Dari Ruang Pencampuran Kami ke Bilik Semprot Anda",
      "ms": "Dari Bilik Bancuhan Kami ke Bilik Semburan Anda"
    }
  },
  {
    "rank": 54,
    "title": "Custom Colour, Mixed to Order - See How It Flows",
    "src": "/media/20240408_7355441263698578693.mp4",
    "poster": "/media/posters/20240408_7355441263698578693.jpg",
    "views": 634,
    "duration": 6,
    "titles": {
      "en": "Custom Colour, Mixed to Order - See How It Flows",
      "zh": "定制色，按单调配 — 看它如何流动",
      "es": "Color personalizado, mezclado bajo pedido — mira cómo fluye",
      "fr": "Couleur personnalisée, mélangée à la commande — regardez-la couler",
      "pt": "Cor personalizada, misturada sob encomenda — veja como ela flui",
      "de": "Individuelle Farbe, auf Bestellung gemischt — sehen Sie, wie sie fließt",
      "ru": "Индивидуальный цвет, смешано под заказ — смотрите, как он течёт",
      "ar": "لون مخصص، يُخلط حسب الطلب — شاهد كيف يتدفق",
      "th": "สีสั่งทำ ผสมตามออเดอร์ — ดูว่ามันไหลอย่างไร",
      "vi": "Màu tùy chỉnh, pha theo đơn — xem nó chảy như thế nào",
      "id": "Warna Kustom, Dicampur Sesuai Pesanan — Lihat Bagaimana Mengalirnya",
      "ms": "Warna Tersuai, Dibancuh Mengikut Pesanan — Lihat Bagaimana Ia Mengalir"
    }
  },
  {
    "rank": 55,
    "title": "Cobalt Blue - Bold, Saturated and Ready for Clear Coat",
    "src": "/media/20240423_7360877416111279366.mp4",
    "poster": "/media/posters/20240423_7360877416111279366.jpg",
    "views": 618,
    "duration": 5,
    "titles": {
      "en": "Cobalt Blue - Bold, Saturated and Ready for Clear Coat",
      "zh": "钴蓝 — 大胆、饱和，随时可上清漆",
      "es": "Azul cobalto — atrevido, saturado y listo para el barniz",
      "fr": "Bleu cobalt — audacieux, saturé et prêt pour le vernis",
      "pt": "Azul cobalto — ousado, saturado e pronto para o verniz",
      "de": "Kobaltblau — kräftig, gesättigt und bereit für Klarlack",
      "ru": "Кобальтовый синий — смелый, насыщенный и готовый к лаку",
      "ar": "أزرق كوبالت — جريء ومشبع وجاهز للورنيش الشفاف",
      "th": "น้ำเงินโคบอลต์ — โดดเด่น อิ่มตัว และพร้อมเคลียร์โค้ท",
      "vi": "Xanh coban — táo bạo, bão hòa và sẵn sàng cho sơn bóng",
      "id": "Biru Kobalt — Berani, Jenuh dan Siap untuk Lapisan Bening",
      "ms": "Biru Kobalt — Berani, Tepu dan Sedia untuk Lapisan Jernih"
    }
  },
  {
    "rank": 56,
    "title": "Dark Red on the Mixer - Fresh From Our Factory Line",
    "src": "/media/20240616_7381052703520099590.mp4",
    "poster": "/media/posters/20240616_7381052703520099590.jpg",
    "views": 591,
    "duration": 7,
    "titles": {
      "en": "Dark Red on the Mixer - Fresh From Our Factory Line",
      "zh": "深红上搅拌机 — 刚下我们的工厂线",
      "es": "Rojo oscuro en la mezcladora — recién salido de nuestra línea de fábrica",
      "fr": "Rouge foncé sur le mélangeur — fraîchement sorti de notre ligne d’usine",
      "pt": "Vermelho escuro no misturador — recém-saído da nossa linha de fábrica",
      "de": "Dunkelrot auf dem Mischer — frisch von unserer Fabriklinie",
      "ru": "Тёмно-красный на миксере — прямо с нашей заводской линии",
      "ar": "أحمر داكن على الخلاط — مباشرة من خط مصنعنا",
      "th": "แดงเข้มบนเครื่องผสม — สดจากสายการผลิตของเรา",
      "vi": "Đỏ đậm trên máy trộn — vừa rời dây chuyền nhà máy",
      "id": "Merah Tua di Mixer — Baru Turun dari Lini Pabrik Kami",
      "ms": "Merah Gelap di Pembancuh — Baru Turun dari Talian Kilang Kami"
    }
  },
  {
    "rank": 57,
    "title": "Another Batch, Another Booth-Ready Colour Leaving the Factory",
    "src": "/media/20240615_7380867107094875397.mp4",
    "poster": "/media/posters/20240615_7380867107094875397.jpg",
    "views": 581,
    "duration": 11,
    "titles": {
      "en": "Another Batch, Another Booth-Ready Colour Leaving the Factory",
      "zh": "又一批，又一只可直接进喷房的颜色离开工厂",
      "es": "Otro lote, otro color listo para la cabina saliendo de la fábrica",
      "fr": "Un autre lot, une autre couleur prête pour la cabine quitte l’usine",
      "pt": "Outro lote, outra cor pronta para a cabine saindo da fábrica",
      "de": "Eine weitere Charge, eine weitere kabinenfertige Farbe verlässt die Fabrik",
      "ru": "Ещё одна партия, ещё один готовый к камере цвет покидает завод",
      "ar": "دفعة أخرى، ولون آخر جاهز لغرفة الرش يغادر المصنع",
      "th": "อีกหนึ่งชุด อีกหนึ่งสีพร้อมเข้าห้องพ่นออกจากโรงงาน",
      "vi": "Thêm một mẻ nữa, thêm một màu sẵn sàng cho buồng sơn rời nhà máy",
      "id": "Batch Lain, Warna Siap Bilik Lain Meninggalkan Pabrik",
      "ms": "Kelompok Lain, Warna Sedia Bilik Lain Meninggalkan Kilang"
    }
  },
  {
    "rank": 58,
    "title": "Simple Pleasure: Watching a Perfect Colour Come Together",
    "src": "/media/20240313_7345787427635629318.mp4",
    "poster": "/media/posters/20240313_7345787427635629318.jpg",
    "views": 571,
    "duration": 10,
    "titles": {
      "en": "Simple Pleasure: Watching a Perfect Colour Come Together",
      "zh": "简单的快乐：看着一个完美的颜色成形",
      "es": "Placer simple: ver cómo un color perfecto cobra forma",
      "fr": "Plaisir simple : regarder une couleur parfaite prendre forme",
      "pt": "Prazer simples: ver uma cor perfeita se formar",
      "de": "Einfaches Vergnügen: einer perfekten Farbe beim Entstehen zusehen",
      "ru": "Простое удовольствие: смотреть, как рождается идеальный цвет",
      "ar": "متعة بسيطة: مشاهدة لون مثالي يتشكل",
      "th": "ความสุขเรียบง่าย: ดูสีที่สมบูรณ์แบบก่อตัวขึ้น",
      "vi": "Niềm vui giản đơn: ngắm một màu hoàn hảo hình thành",
      "id": "Kesenangan Sederhana: Menyaksikan Warna Sempurna Terbentuk",
      "ms": "Kesenangan Ringkas: Menyaksikan Warna Sempurna Terbentuk"
    }
  },
  {
    "rank": 59,
    "title": "Black Gold - When Black Decides to Show Off",
    "src": "/media/20240423_7360884157087501574.mp4",
    "poster": "/media/posters/20240423_7360884157087501574.jpg",
    "views": 561,
    "duration": 5,
    "titles": {
      "en": "Black Gold - When Black Decides to Show Off",
      "zh": "黑金 — 当黑色决定炫耀一把",
      "es": "Oro negro — cuando el negro decide presumir",
      "fr": "Or noir — quand le noir décide de se montrer",
      "pt": "Ouro negro — quando o preto decide se exibir",
      "de": "Schwarzes Gold — wenn Schwarz sich zeigen will",
      "ru": "Чёрное золото — когда чёрный решает показать себя",
      "ar": "ذهب أسود — عندما يقرر الأسود أن يستعرض",
      "th": "ทองดำ — เมื่อสีดำตัดสินใจอวดโฉม",
      "vi": "Vàng đen — khi màu đen quyết định khoe sắc",
      "id": "Emas Hitam — Saat Hitam Memutuskan untuk Pamer",
      "ms": "Emas Hitam — Apabila Hitam Memutuskan untuk Menonjol"
    }
  },
  {
    "rank": 60,
    "title": "Pearl Green: Spring's Colour, Bottled for the Booth",
    "src": "/media/20240319_7348007346674732294.mp4",
    "poster": "/media/posters/20240319_7348007346674732294.jpg",
    "views": 445,
    "duration": 7,
    "titles": {
      "en": "Pearl Green: Spring's Colour, Bottled for the Booth",
      "zh": "珍珠绿：春天的颜色，为喷房装瓶",
      "es": "Verde perla: el color de la primavera, embotellado para la cabina",
      "fr": "Vert perle : la couleur du printemps, mise en pot pour la cabine",
      "pt": "Verde pérola: a cor da primavera, envasada para a cabine",
      "de": "Perlmuttgrün: die Farbe des Frühlings, abgefüllt für die Kabine",
      "ru": "Жемчужно-зелёный: цвет весны, разлитый для покрасочной камеры",
      "ar": "أخضر لؤلؤي: لون الربيع، معبأ لغرفة الرش",
      "th": "เขียวไข่มุก: สีแห่งฤดูใบไม้ผลิ บรรจุเพื่อห้องพ่นสี",
      "vi": "Xanh ngọc trai: màu của mùa xuân, đóng lon cho buồng sơn",
      "id": "Hijau Mutiara: Warna Musim Semi, Dikalengkan untuk Bilik Semprot",
      "ms": "Hijau Mutiara: Warna Musim Bunga, Ditinkan untuk Bilik Semburan"
    }
  },
  {
    "rank": 61,
    "title": "Dark Blue, Honest Opinion Needed - Yay or Nay?",
    "src": "/media/20240322_7349070487214918917.mp4",
    "poster": "/media/posters/20240322_7349070487214918917.jpg",
    "views": 436,
    "duration": 4,
    "titles": {
      "en": "Dark Blue, Honest Opinion Needed - Yay or Nay?",
      "zh": "深蓝，需要诚实意见 — 好还是不好？",
      "es": "Azul oscuro, se necesita una opinión honesta — ¿sí o no?",
      "fr": "Bleu foncé, avis honnête demandé — oui ou non ?",
      "pt": "Azul escuro, opinião honesta necessária — sim ou não?",
      "de": "Dunkelblau, ehrliche Meinung gesucht — ja oder nein?",
      "ru": "Тёмно-синий, нужно честное мнение — да или нет?",
      "ar": "أزرق داكن، نحتاج رأيًا صادقًا — نعم أم لا؟",
      "th": "น้ำเงินเข้ม ต้องการความคิดเห็นจริงใจ — ใช่หรือไม่?",
      "vi": "Xanh dương đậm, cần ý kiến thật lòng — được hay không?",
      "id": "Biru Tua, Butuh Pendapat Jujur — Ya atau Tidak?",
      "ms": "Biru Gelap, Pendapat Jujur Diperlukan — Ya atau Tidak?"
    }
  },
  {
    "rank": 62,
    "title": "Yellow Pearl: Sunshine With a Shimmer",
    "src": "/media/20240313_7345794777348132101.mp4",
    "poster": "/media/posters/20240313_7345794777348132101.jpg",
    "views": 344,
    "duration": 7,
    "titles": {
      "en": "Yellow Pearl: Sunshine With a Shimmer",
      "zh": "黄色珍珠：带微光的阳光",
      "es": "Perla amarilla: sol con un toque de brillo",
      "fr": "Perle jaune : du soleil avec un éclat",
      "pt": "Pérola amarela: sol com um toque de brilho",
      "de": "Gelbe Perle: Sonnenschein mit Schimmer",
      "ru": "Жёлтый жемчуг: солнце с мерцанием",
      "ar": "لؤلؤ أصفر: أشعة شمس مع بريق",
      "th": "ไข่มุกเหลือง: แสงแดดที่มีความแวววาว",
      "vi": "Ngọc trai vàng: nắng với ánh lấp lánh",
      "id": "Mutiara Kuning: Sinar Matahari dengan Kilau",
      "ms": "Mutiara Kuning: Cahaya Matahari dengan Kilauan"
    }
  },
  {
    "rank": 63,
    "title": "The Shade That Wins Hearts - A Colour Made to Be Loved",
    "src": "/media/20240401_7352839756121754885.mp4",
    "poster": "/media/posters/20240401_7352839756121754885.jpg",
    "views": 314,
    "duration": 6,
    "titles": {
      "en": "The Shade That Wins Hearts - A Colour Made to Be Loved",
      "zh": "赢得人心的色调 — 一个为被喜爱而生的颜色",
      "es": "El tono que gana corazones — un color hecho para ser amado",
      "fr": "La teinte qui gagne les cœurs — une couleur faite pour être aimée",
      "pt": "O tom que conquista corações — uma cor feita para ser amada",
      "de": "Der Farbton, der Herzen gewinnt — eine Farbe, gemacht zum Lieben",
      "ru": "Оттенок, который покоряет сердца — цвет, созданный, чтобы его любили",
      "ar": "الدرجة التي تكسب القلوب — لون صُنع ليُحَب",
      "th": "เฉดสีที่ชนะใจ — สีที่สร้างมาเพื่อให้ถูกรัก",
      "vi": "Sắc màu chinh phục trái tim — một màu được tạo ra để được yêu thích",
      "id": "Nuansa yang Memenangkan Hati — Warna yang Dibuat untuk Dicintai",
      "ms": "Rona yang Memenangi Hati — Warna yang Dibuat untuk Disayangi"
    }
  },
  {
    "rank": 64,
    "title": "Effect Pigments Doing Their Thing, Up Close",
    "src": "/media/20240118_7325361845714357510.mp4",
    "poster": "/media/posters/20240118_7325361845714357510.jpg",
    "views": 304,
    "duration": 7,
    "titles": {
      "en": "Effect Pigments Doing Their Thing, Up Close",
      "zh": "特效颜料近景：正在发挥作用",
      "es": "Pigmentos de efecto en acción, de cerca",
      "fr": "Pigments à effet en action, en gros plan",
      "pt": "Pigmentos de efeito em ação, de perto",
      "de": "Effektpigmente bei der Arbeit, aus der Nähe",
      "ru": "Эффектные пигменты за работой, вблизи",
      "ar": "أصباغ التأثير تعمل، عن قرب",
      "th": "เม็ดสีเอฟเฟกต์กำลังทำงาน แบบใกล้ชิด",
      "vi": "Bột màu hiệu ứng đang phát huy, cận cảnh",
      "id": "Pigmen Efek Sedang Bekerja, dari Dekat",
      "ms": "Pigmen Kesan Sedang Berfungsi, dari Dekat"
    }
  },
  {
    "rank": 65,
    "title": "Deep Purple With a Royal Streak",
    "src": "/media/20240327_7350959328213486854.mp4",
    "poster": "/media/posters/20240327_7350959328213486854.jpg",
    "views": 282,
    "duration": 8,
    "titles": {
      "en": "Deep Purple With a Royal Streak",
      "zh": "深紫，带一抹皇家气质",
      "es": "Púrpura profundo con un toque real",
      "fr": "Violet profond avec une touche royale",
      "pt": "Roxo profundo com um toque real",
      "de": "Tiefes Violett mit königlichem Einschlag",
      "ru": "Глубокий фиолетовый с королевской ноткой",
      "ar": "بنفسجي عميق مع لمسة ملكية",
      "th": "ม่วงเข้มกับเสน่ห์แห่งราชวงศ์",
      "vi": "Tím đậm với nét hoàng gia",
      "id": "Ungu Dalam dengan Sentuhan Kerajaan",
      "ms": "Ungu Dalam dengan Sentuhan Diraja"
    }
  },
  {
    "rank": 66,
    "title": "Second Round at the Mixing Bench - Hand-Blended Colour, Take Two",
    "src": "/media/20240612_7379698726190763270.mp4",
    "poster": "/media/posters/20240612_7379698726190763270.jpg",
    "views": 275,
    "duration": 10,
    "titles": {
      "en": "Second Round at the Mixing Bench - Hand-Blended Colour, Take Two",
      "zh": "第二次来到调色台 — 手工调色，第二遍",
      "es": "Segunda ronda en el banco de mezcla — color mezclado a mano, segunda toma",
      "fr": "Deuxième round à l’établi — couleur mélangée à la main, deuxième prise",
      "pt": "Segunda rodada na bancada de mistura — cor misturada à mão, segunda tomada",
      "de": "Zweite Runde an der Mischbank — handgemischte Farbe, zweiter Durchgang",
      "ru": "Второй заход к столу колориста — цвет, смешанный вручную, дубль два",
      "ar": "الجولة الثانية على طاولة الخلط — لون مخلوط يدويًا، المحاولة الثانية",
      "th": "รอบที่สองที่โต๊ะผสมสี — สีผสมมือ ครั้งที่สอง",
      "vi": "Lần thứ hai tại bàn pha — màu pha tay, lần hai",
      "id": "Putaran Kedua di Meja Pencampuran — Warna Campuran Tangan, Pengambilan Kedua",
      "ms": "Pusingan Kedua di Meja Bancuhan — Warna Bancuhan Tangan, Kali Kedua"
    }
  },
  {
    "rank": 67,
    "title": "Built in Our Factory, Ready for Your Market",
    "src": "/media/20240109_7322042903767813381.mp4",
    "poster": "/media/posters/20240109_7322042903767813381.jpg",
    "views": 274,
    "duration": 9,
    "titles": {
      "en": "Built in Our Factory, Ready for Your Market",
      "zh": "在我们工厂制造，为你的市场准备",
      "es": "Fabricado en nuestra fábrica, listo para tu mercado",
      "fr": "Fabriqué dans notre usine, prêt pour votre marché",
      "pt": "Feito na nossa fábrica, pronto para o seu mercado",
      "de": "In unserer Fabrik gebaut, bereit für Ihren Markt",
      "ru": "Сделано на нашем заводе, готово для вашего рынка",
      "ar": "صُنع في مصنعنا، جاهز لسوقك",
      "th": "ผลิตในโรงงานของเรา พร้อมสำหรับตลาดของคุณ",
      "vi": "Sản xuất tại nhà máy của chúng tôi, sẵn sàng cho thị trường của bạn",
      "id": "Dibuat di Pabrik Kami, Siap untuk Pasar Anda",
      "ms": "Dibina di Kilang Kami, Sedia untuk Pasaran Anda"
    }
  },
  {
    "rank": 68,
    "title": "Your Turn: Which Colour Should We Mix Next?",
    "src": "/media/20240322_7349079621444340997.mp4",
    "poster": "/media/posters/20240322_7349079621444340997.jpg",
    "views": 273,
    "duration": 5,
    "titles": {
      "en": "Your Turn: Which Colour Should We Mix Next?",
      "zh": "轮到你了：下一只我们该调什么颜色？",
      "es": "Tu turno: ¿qué color deberíamos mezclar ahora?",
      "fr": "À vous : quelle couleur devrions-nous mélanger ensuite ?",
      "pt": "Sua vez: qual cor devemos misturar agora?",
      "de": "Sie sind dran: welche Farbe sollen wir als Nächstes mischen?",
      "ru": "Ваша очередь: какой цвет нам смешать следующим?",
      "ar": "دورك: ما اللون الذي يجب أن نخلطه تاليًا؟",
      "th": "ตาคุณแล้ว: เราควรผสมสีอะไรต่อไป?",
      "vi": "Đến lượt bạn: chúng tôi nên pha màu gì tiếp theo?",
      "id": "Giliran Anda: Warna Apa yang Harus Kami Campur Berikutnya?",
      "ms": "Giliran Anda: Warna Apa yang Patut Kami Bancuh Seterusnya?"
    }
  },
  {
    "rank": 69,
    "title": "The Pour Never Lies - Judging a Colour by Its Flow",
    "src": "/media/20240116_7324617594932169990.mp4",
    "poster": "/media/posters/20240116_7324617594932169990.jpg",
    "views": 267,
    "duration": 8,
    "titles": {
      "en": "The Pour Never Lies - Judging a Colour by Its Flow",
      "zh": "倾倒不会说谎 — 以流动判断颜色",
      "es": "El vertido nunca miente — juzgando un color por su flujo",
      "fr": "Le versement ne ment jamais — juger une couleur à son écoulement",
      "pt": "O despejo nunca mente — julgando uma cor pelo seu fluxo",
      "de": "Der Guss lügt nie — eine Farbe an ihrem Fluss beurteilen",
      "ru": "Розлив не врёт — судим о цвете по его течению",
      "ar": "السكب لا يكذب أبدًا — الحكم على اللون من تدفقه",
      "th": "การเทไม่เคยโกหก — ตัดสินสีจากการไหลของมัน",
      "vi": "Dòng rót không bao giờ nói dối — đánh giá màu qua độ chảy",
      "id": "Tuangan Tidak Pernah Berbohong — Menilai Warna dari Alirannya",
      "ms": "Tuangan Tidak Pernah Menipu — Menilai Warna dari Alirannya"
    }
  },
  {
    "rank": 70,
    "title": "Rose Colour: Soft Pink With a Pearl Attitude",
    "src": "/media/20240308_7343840207407435013.mp4",
    "poster": "/media/posters/20240308_7343840207407435013.jpg",
    "views": 256,
    "duration": 10,
    "titles": {
      "en": "Rose Colour: Soft Pink With a Pearl Attitude",
      "zh": "玫瑰色：带珍珠态度的柔粉",
      "es": "Color rosa: rosa suave con actitud perla",
      "fr": "Couleur rose : rose doux avec une attitude perlée",
      "pt": "Cor rosa: rosa suave com atitude pérola",
      "de": "Rosafarbe: weiches Pink mit Perlmutt-Attitüde",
      "ru": "Розовый цвет: мягкий розовый с жемчужным характером",
      "ar": "لون وردي: وردي ناعم بروح لؤلؤية",
      "th": "สีโรส: ชมพูอ่อนกับบุคลิกไข่มุก",
      "vi": "Màu hoa hồng: hồng nhạt với phong thái ngọc trai",
      "id": "Warna Mawar: Merah Muda Lembut dengan Sikap Mutiara",
      "ms": "Warna Ros: Merah Jambu Lembut dengan Sikap Mutiara"
    }
  },
  {
    "rank": 71,
    "title": "Customisable Colour, Made by the Manufacturer, Not a Middleman",
    "src": "/media/20240111_7322761248985156869.mp4",
    "poster": "/media/posters/20240111_7322761248985156869.jpg",
    "views": 248,
    "duration": 6,
    "titles": {
      "en": "Customisable Colour, Made by the Manufacturer, Not a Middleman",
      "zh": "可定制颜色，由厂家制造，不是中间商",
      "es": "Color personalizable, hecho por el fabricante, no por un intermediario",
      "fr": "Couleur personnalisable, faite par le fabricant, pas par un intermédiaire",
      "pt": "Cor personalizável, feita pelo fabricante, não por um intermediário",
      "de": "Anpassbare Farbe, vom Hersteller gemacht, nicht vom Zwischenhändler",
      "ru": "Настраиваемый цвет, сделанный производителем, а не посредником",
      "ar": "لون قابل للتخصيص، من صنع الشركة المصنعة، وليس وسيطًا",
      "th": "สีที่ปรับแต่งได้ ผลิตโดยผู้ผลิต ไม่ใช่คนกลาง",
      "vi": "Màu tùy chỉnh được, do nhà sản xuất làm, không phải trung gian",
      "id": "Warna yang Dapat Disesuaikan, Dibuat oleh Produsen, Bukan Perantara",
      "ms": "Warna Boleh Disesuaikan, Dibuat oleh Pengilang, Bukan Orang Tengah"
    }
  },
  {
    "rank": 72,
    "title": "Bright Colours Only: Which One Gets Your Vote?",
    "src": "/media/20240319_7348014484910329093.mp4",
    "poster": "/media/posters/20240319_7348014484910329093.jpg",
    "views": 244,
    "duration": 6,
    "titles": {
      "en": "Bright Colours Only: Which One Gets Your Vote?",
      "zh": "只要亮色：哪一只得你的票？",
      "es": "Solo colores brillantes: ¿cuál se lleva tu voto?",
      "fr": "Que des couleurs vives : laquelle remporte votre vote ?",
      "pt": "Só cores brilhantes: qual recebe o seu voto?",
      "de": "Nur helle Farben: welche bekommt Ihre Stimme?",
      "ru": "Только яркие цвета: какой получит ваш голос?",
      "ar": "ألوان زاهية فقط: أيها يحصل على صوتك؟",
      "th": "สีสดเท่านั้น: สีไหนได้คะแนนจากคุณ?",
      "vi": "Chỉ màu sáng: màu nào nhận được phiếu bầu của bạn?",
      "id": "Hanya Warna Cerah: Mana yang Mendapat Suara Anda?",
      "ms": "Warna Cerah Sahaja: Yang Mana Mendapat Undi Anda?"
    }
  },
  {
    "rank": 73,
    "title": "Fifteen Seconds Inside a Working Paint Factory",
    "src": "/media/20240118_7325362207884086534.mp4",
    "poster": "/media/posters/20240118_7325362207884086534.jpg",
    "views": 243,
    "duration": 13,
    "titles": {
      "en": "Fifteen Seconds Inside a Working Paint Factory",
      "zh": "十五秒走进一家正在运转的油漆工厂",
      "es": "Quince segundos dentro de una fábrica de pintura en funcionamiento",
      "fr": "Quinze secondes dans une usine de peinture en activité",
      "pt": "Quinze segundos dentro de uma fábrica de tintas em funcionamento",
      "de": "Fünfzehn Sekunden in einer arbeitenden Lackfabrik",
      "ru": "Пятнадцать секунд внутри работающего лакокрасочного завода",
      "ar": "خمس عشرة ثانية داخل مصنع دهانات يعمل",
      "th": "สิบห้าวินาทีภายในโรงงานสีที่กำลังทำงาน",
      "vi": "Mười lăm giây bên trong một nhà máy sơn đang hoạt động",
      "id": "Lima Belas Detik di Dalam Pabrik Cat yang Sedang Bekerja",
      "ms": "Lima Belas Saat di Dalam Kilang Cat yang Sedang Beroperasi"
    }
  },
  {
    "rank": 74,
    "title": "Made to Your Spec: Custom Colour Mixing in Action",
    "src": "/media/20240111_7322760924383677702.mp4",
    "poster": "/media/posters/20240111_7322760924383677702.jpg",
    "views": 229,
    "duration": 11,
    "titles": {
      "en": "Made to Your Spec: Custom Colour Mixing in Action",
      "zh": "按你的规格制造：定制调色实拍",
      "es": "Hecho a tu medida: mezcla de color personalizada en acción",
      "fr": "Fait selon vos spécifications : mélange de couleur personnalisé en action",
      "pt": "Feito sob a sua especificação: mistura de cor personalizada em ação",
      "de": "Nach Ihrer Spezifikation gefertigt: individuelle Farbmischung in Aktion",
      "ru": "Сделано по вашей спецификации: индивидуальное смешивание цвета в действии",
      "ar": "مصنوع وفق مواصفاتك: خلط ألوان مخصص أثناء العمل",
      "th": "ผลิตตามสเปกของคุณ: การผสมสีสั่งทำขณะทำงาน",
      "vi": "Làm theo thông số của bạn: pha màu tùy chỉnh đang diễn ra",
      "id": "Dibuat Sesuai Spesifikasi Anda: Pencampuran Warna Kustom Beraksi",
      "ms": "Dibuat Mengikut Spesifikasi Anda: Bancuhan Warna Tersuai Beraksi"
    }
  },
  {
    "rank": 75,
    "title": "Third Visit to the Bench: Hand-Mixing, Slow and Precise",
    "src": "/media/20240612_7379605998924762374.mp4",
    "poster": "/media/posters/20240612_7379605998924762374.jpg",
    "views": 181,
    "duration": 14,
    "titles": {
      "en": "Third Visit to the Bench: Hand-Mixing, Slow and Precise",
      "zh": "第三次来到调色台：手工调配，慢而精准",
      "es": "Tercera visita al banco: mezcla a mano, lenta y precisa",
      "fr": "Troisième visite à l’établi : mélange à la main, lent et précis",
      "pt": "Terceira visita à bancada: mistura à mão, lenta e precisa",
      "de": "Dritter Besuch an der Bank: Handmischung, langsam und präzise",
      "ru": "Третий визит к столу: ручное смешивание, медленно и точно",
      "ar": "الزيارة الثالثة لطاولة الخلط: خلط يدوي، ببطء ودقة",
      "th": "ครั้งที่สามที่โต๊ะผสม: ผสมด้วยมือ ช้าและแม่นยำ",
      "vi": "Lần thứ ba tại bàn pha: pha tay, chậm và chính xác",
      "id": "Kunjungan Ketiga ke Meja: Pencampuran Tangan, Lambat dan Presisi",
      "ms": "Lawatan Ketiga ke Meja: Bancuhan Tangan, Perlahan dan Tepat"
    }
  },
  {
    "rank": 76,
    "title": "The Long Pour: 26 Seconds With a Colour That Keeps Changing",
    "src": "/media/20240104_7320170149661789445.mp4",
    "poster": "/media/posters/20240104_7320170149661789445.jpg",
    "views": 72,
    "duration": 24,
    "titles": {
      "en": "The Long Pour: 26 Seconds With a Colour That Keeps Changing",
      "zh": "长长一倒：26 秒看着一个不断变化的颜色",
      "es": "El vertido largo: 26 segundos con un color que no deja de cambiar",
      "fr": "Le long versement : 26 secondes avec une couleur qui ne cesse de changer",
      "pt": "O despejo longo: 26 segundos com uma cor que não para de mudar",
      "de": "Der lange Guss: 26 Sekunden mit einer Farbe, die sich ständig verändert",
      "ru": "Долгий розлив: 26 секунд с цветом, который всё время меняется",
      "ar": "السكب الطويل: 26 ثانية مع لون يستمر في التغير",
      "th": "การเทยาว: 26 วินาทีกับสีที่เปลี่ยนแปลงตลอดเวลา",
      "vi": "Dòng rót dài: 26 giây với một màu liên tục thay đổi",
      "id": "Tuangan Panjang: 26 Detik dengan Warna yang Terus Berubah",
      "ms": "Tuangan Panjang: 26 Saat dengan Warna yang Terus Berubah"
    }
  },
  {
    "rank": 77,
    "title": "Bright. Smooth. Consistent. Willis 1K Medium Yellow 152 — stabl",
    "src": "/media/kitten-7720552825595415838.mp4",
    "poster": "/media/posters/kitten-7720552825595415838.jpg",
    "views": 436,
    "duration": 16,
    "titles": {
      "en": "Bright. Smooth. Consistent. Willis 1K Medium Yellow 152 — stabl",
      "zh": "Bright. Smooth. Consistent. Willis 1K Medium Yellow 152 — stabl"
    }
  },
  {
    "rank": 78,
    "title": "Willis 168 — 1K Imitated Electroplated Silver! A mirror-like metal",
    "src": "/media/kitten-7719806978138115359.mp4",
    "poster": "/media/posters/kitten-7719806978138115359.jpg",
    "views": 460,
    "duration": 15,
    "titles": {
      "en": "Willis 168 — 1K Imitated Electroplated Silver! A mirror-like metal",
      "zh": "Willis 168 — 1K Imitated Electroplated Silver! A mirror-like metal"
    }
  },
  {
    "rank": 79,
    "title": "1K Crystal Red Pearl Car Paint Bright pearl, good coverage, consiste",
    "src": "/media/kitten-7719065311114267935.mp4",
    "poster": "/media/posters/kitten-7719065311114267935.jpg",
    "views": 1373,
    "duration": 15,
    "titles": {
      "en": "1K Crystal Red Pearl Car Paint Bright pearl, good coverage, consiste",
      "zh": "1K Crystal Red Pearl Car Paint Bright pearl, good coverage, consiste"
    }
  },
  {
    "rank": 80,
    "title": "High‑performance 1K Standard Blue Auto Paint Rich deep blue tone, ex",
    "src": "/media/kitten-7717971142098619678.mp4",
    "poster": "/media/posters/kitten-7717971142098619678.jpg",
    "views": 600,
    "duration": 15,
    "titles": {
      "en": "High‑performance 1K Standard Blue Auto Paint Rich deep blue tone, ex",
      "zh": "High‑performance 1K Standard Blue Auto Paint Rich deep blue tone, ex"
    }
  },
  {
    "rank": 81,
    "title": "Stunning chameleon car paint! We are the direct manufacturer with st",
    "src": "/media/kitten-7717201951796006157.mp4",
    "poster": "/media/posters/kitten-7717201951796006157.jpg",
    "views": 527,
    "duration": 17,
    "titles": {
      "en": "Stunning chameleon car paint! We are the direct manufacturer with st",
      "zh": "Stunning chameleon car paint! We are the direct manufacturer with st"
    }
  },
  {
    "rank": 82,
    "title": "Factory direct 1K Jet Black automotive base coat. Stable color, exce",
    "src": "/media/kitten-7716484544265817374.mp4",
    "poster": "/media/posters/kitten-7716484544265817374.jpg",
    "views": 1369,
    "duration": 17,
    "titles": {
      "en": "Factory direct 1K Jet Black automotive base coat. Stable color, exce",
      "zh": "Factory direct 1K Jet Black automotive base coat. Stable color, exce"
    }
  },
  {
    "rank": 83,
    "title": "Premium auto refinish paint from our factory. 1K & 2K colors, cle",
    "src": "/media/kitten-7715361784432954638.mp4",
    "poster": "/media/posters/kitten-7715361784432954638.jpg",
    "views": 465,
    "duration": 16,
    "titles": {
      "en": "Premium auto refinish paint from our factory. 1K & 2K colors, cle",
      "zh": "Premium auto refinish paint from our factory. 1K & 2K colors, cle"
    }
  },
  {
    "rank": 84,
    "title": "Fresh out of the tank! Our 1K‑5032 Bright Blue Pearl is stunning! V",
    "src": "/media/kitten-7714627861226835230.mp4",
    "poster": "/media/posters/kitten-7714627861226835230.jpg",
    "views": 588,
    "duration": 16,
    "titles": {
      "en": "Fresh out of the tank! Our 1K‑5032 Bright Blue Pearl is stunning! V",
      "zh": "Fresh out of the tank! Our 1K‑5032 Bright Blue Pearl is stunning! V"
    }
  },
  {
    "rank": 85,
    "title": "WILLIS 1K WhiteTop‑Tier Automotive Paint Factory direct supply from",
    "src": "/media/kitten-7713849191008619807.mp4",
    "poster": "/media/posters/kitten-7713849191008619807.jpg",
    "views": 6025,
    "duration": 15,
    "titles": {
      "en": "WILLIS 1K WhiteTop‑Tier Automotive Paint Factory direct supply from",
      "zh": "WILLIS 1K WhiteTop‑Tier Automotive Paint Factory direct supply from"
    }
  },
  {
    "rank": 86,
    "title": "1K Fine Copper Pearl Auto Paint Gorgeous metallic copper effect, gr",
    "src": "/media/kitten-7712365472435539231.mp4",
    "poster": "/media/posters/kitten-7712365472435539231.jpg",
    "views": 1140,
    "duration": 15,
    "titles": {
      "en": "1K Fine Copper Pearl Auto Paint Gorgeous metallic copper effect, gr",
      "zh": "1K Fine Copper Pearl Auto Paint Gorgeous metallic copper effect, gr"
    }
  },
  {
    "rank": 87,
    "title": "Pearl white car paint Smooth finish, brilliant pearl shine. China",
    "src": "/media/kitten-7711644667615497485.mp4",
    "poster": "/media/posters/kitten-7711644667615497485.jpg",
    "views": 566,
    "duration": 15,
    "titles": {
      "en": "Pearl white car paint Smooth finish, brilliant pearl shine. China",
      "zh": "Pearl white car paint Smooth finish, brilliant pearl shine. China"
    }
  },
  {
    "rank": 88,
    "title": "Deep black perfection! Willis 2K Black Automotive Paint High hidi",
    "src": "/media/kitten-7710159586858126623.mp4",
    "poster": "/media/posters/kitten-7710159586858126623.jpg",
    "views": 517,
    "duration": 15,
    "titles": {
      "en": "Deep black perfection! Willis 2K Black Automotive Paint High hidi",
      "zh": "Deep black perfection! Willis 2K Black Automotive Paint High hidi"
    }
  },
  {
    "rank": 89,
    "title": "Premium factory automotive clear coat Stable quality, custom formul",
    "src": "/media/kitten-7708674587101318430.mp4",
    "poster": "/media/posters/kitten-7708674587101318430.jpg",
    "views": 1758,
    "duration": 16,
    "titles": {
      "en": "Premium factory automotive clear coat Stable quality, custom formul",
      "zh": "Premium factory automotive clear coat Stable quality, custom formul"
    }
  },
  {
    "rank": 90,
    "title": "Premium Willis 1K Yellow Pearl Automotive Paint Smooth texture, exc",
    "src": "/media/kitten-7707570440415415582.mp4",
    "poster": "/media/posters/kitten-7707570440415415582.jpg",
    "views": 3522,
    "duration": 16,
    "titles": {
      "en": "Premium Willis 1K Yellow Pearl Automotive Paint Smooth texture, exc",
      "zh": "Premium Willis 1K Yellow Pearl Automotive Paint Smooth texture, exc"
    }
  },
  {
    "rank": 91,
    "title": "WILLIS 1K Fine Silver Auto Paint Factory direct supply | Customizat",
    "src": "/media/kitten-7706832453184539934.mp4",
    "poster": "/media/posters/kitten-7706832453184539934.jpg",
    "views": 1301,
    "duration": 15,
    "titles": {
      "en": "WILLIS 1K Fine Silver Auto Paint Factory direct supply | Customizat",
      "zh": "WILLIS 1K Fine Silver Auto Paint Factory direct supply | Customizat"
    }
  },
  {
    "rank": 92,
    "title": "Vibrant 1K Red Pearl Auto Paint fresh from our factory! Rich metallic",
    "src": "/media/kitten-7706088338024893726.mp4",
    "poster": "/media/posters/kitten-7706088338024893726.jpg",
    "views": 312,
    "duration": 16,
    "titles": {
      "en": "Vibrant 1K Red Pearl Auto Paint fresh from our factory! Rich metallic",
      "zh": "Vibrant 1K Red Pearl Auto Paint fresh from our factory! Rich metallic"
    }
  },
  {
    "rank": 93,
    "title": "1K Bright Red hits different! Look at this gorgeous flow & vibrant",
    "src": "/media/kitten-7705329267579702558.mp4",
    "poster": "/media/posters/kitten-7705329267579702558.jpg",
    "views": 173,
    "duration": 16,
    "titles": {
      "en": "1K Bright Red hits different! Look at this gorgeous flow & vibrant",
      "zh": "1K Bright Red hits different! Look at this gorgeous flow & vibrant"
    }
  },
  {
    "rank": 94,
    "title": "Factory fresh Willis automotive paint! Consistent quality, reliable",
    "src": "/media/kitten-7704626344612613406.mp4",
    "poster": "/media/posters/kitten-7704626344612613406.jpg",
    "views": 2410,
    "duration": 16,
    "titles": {
      "en": "Factory fresh Willis automotive paint! Consistent quality, reliable",
      "zh": "Factory fresh Willis automotive paint! Consistent quality, reliable"
    }
  },
  {
    "rank": 95,
    "title": "Willis Auto Paint Rain from the factory in China Chasing that deal!",
    "src": "/media/kitten-7702735784104742174.mp4",
    "poster": "/media/posters/kitten-7702735784104742174.jpg",
    "views": 262,
    "duration": 50,
    "titles": {
      "en": "Willis Auto Paint Rain from the factory in China Chasing that deal!",
      "zh": "Willis Auto Paint Rain from the factory in China Chasing that deal!"
    }
  },
  {
    "rank": 96,
    "title": "Willis automotive solid paint, factory direct supply. Rich colo",
    "src": "/media/kitten-7702365258689596702.mp4",
    "poster": "/media/posters/kitten-7702365258689596702.jpg",
    "views": 1460,
    "duration": 15,
    "titles": {
      "en": "Willis automotive solid paint, factory direct supply. Rich colo",
      "zh": "Willis automotive solid paint, factory direct supply. Rich colo"
    }
  },
  {
    "rank": 97,
    "title": "1K Golden Pearl automotive paint, smooth flow & stunning green sh",
    "src": "/media/kitten-7701999305602698527.mp4",
    "poster": "/media/posters/kitten-7701999305602698527.jpg",
    "views": 940,
    "duration": 16,
    "titles": {
      "en": "1K Golden Pearl automotive paint, smooth flow & stunning green sh",
      "zh": "1K Golden Pearl automotive paint, smooth flow & stunning green sh"
    }
  },
  {
    "rank": 98,
    "title": "1K Maroon Red Automotive Paint Factory direct supply, stable color",
    "src": "/media/kitten-7701275617198738718.mp4",
    "poster": "/media/posters/kitten-7701275617198738718.jpg",
    "views": 1019,
    "duration": 16,
    "titles": {
      "en": "1K Maroon Red Automotive Paint Factory direct supply, stable color",
      "zh": "1K Maroon Red Automotive Paint Factory direct supply, stable color"
    }
  },
  {
    "rank": 99,
    "title": "Premium WILLIS Automotive Paint | Factory Direct Real factory shot",
    "src": "/media/kitten-7699462912762449183.mp4",
    "poster": "/media/posters/kitten-7699462912762449183.jpg",
    "views": 694,
    "duration": 18,
    "titles": {
      "en": "Premium WILLIS Automotive Paint | Factory Direct Real factory shot",
      "zh": "Premium WILLIS Automotive Paint | Factory Direct Real factory shot"
    }
  },
  {
    "rank": 100,
    "title": "Pouring that perfect silver Willis 1K Moderate White Silver Base C",
    "src": "/media/kitten-7698279723431988511.mp4",
    "poster": "/media/posters/kitten-7698279723431988511.jpg",
    "views": 7145,
    "duration": 17,
    "titles": {
      "en": "Pouring that perfect silver Willis 1K Moderate White Silver Base C",
      "zh": "Pouring that perfect silver Willis 1K Moderate White Silver Base C"
    }
  },
  {
    "rank": 101,
    "title": "WILLISYour Reliable Partner for Automotive Refinish Paints Pain",
    "src": "/media/kitten-7696803714673200414.mp4",
    "poster": "/media/posters/kitten-7696803714673200414.jpg",
    "views": 157,
    "duration": 16,
    "titles": {
      "en": "WILLISYour Reliable Partner for Automotive Refinish Paints Pain",
      "zh": "WILLISYour Reliable Partner for Automotive Refinish Paints Pain"
    }
  },
  {
    "rank": 102,
    "title": "WILLIS Professional Automotive Refinish Paint Check out our 1K Golde",
    "src": "/media/kitten-7696409428492307742.mp4",
    "poster": "/media/posters/kitten-7696409428492307742.jpg",
    "views": 517,
    "duration": 17,
    "titles": {
      "en": "WILLIS Professional Automotive Refinish Paint Check out our 1K Golde",
      "zh": "WILLIS Professional Automotive Refinish Paint Check out our 1K Golde"
    }
  },
  {
    "rank": 103,
    "title": "WILLIS Automotive Paint | Factory Direct We supply full range pro",
    "src": "/media/kitten-7696125523474320670.mp4",
    "poster": "/media/posters/kitten-7696125523474320670.jpg",
    "views": 1770,
    "duration": 17,
    "titles": {
      "en": "WILLIS Automotive Paint | Factory Direct We supply full range pro",
      "zh": "WILLIS Automotive Paint | Factory Direct We supply full range pro"
    }
  },
  {
    "rank": 104,
    "title": "Fresh WILLIS car paint pouring from our factory Full‑set automotive",
    "src": "/media/kitten-7695702075807681823.mp4",
    "poster": "/media/posters/kitten-7695702075807681823.jpg",
    "views": 113,
    "duration": 16,
    "titles": {
      "en": "Fresh WILLIS car paint pouring from our factory Full‑set automotive",
      "zh": "Fresh WILLIS car paint pouring from our factory Full‑set automotive"
    }
  },
  {
    "rank": 105,
    "title": "Eye-catching Citron Yellow Auto Paint Willis factory direct autom",
    "src": "/media/kitten-7694221363329977630.mp4",
    "poster": "/media/posters/kitten-7694221363329977630.jpg",
    "views": 707,
    "duration": 18,
    "titles": {
      "en": "Eye-catching Citron Yellow Auto Paint Willis factory direct autom",
      "zh": "Eye-catching Citron Yellow Auto Paint Willis factory direct autom"
    }
  },
  {
    "rank": 106,
    "title": "Professional Automotive Refinish Paint Factory Custom colors availa",
    "src": "/media/kitten-7693460550574984479.mp4",
    "poster": "/media/posters/kitten-7693460550574984479.jpg",
    "views": 191,
    "duration": 16,
    "titles": {
      "en": "Professional Automotive Refinish Paint Factory Custom colors availa",
      "zh": "Professional Automotive Refinish Paint Factory Custom colors availa"
    }
  },
  {
    "rank": 107,
    "title": "Look at our 1K Super Fine Silver Automotive Paint! Outstanding metall",
    "src": "/media/kitten-7693120448472583454.mp4",
    "poster": "/media/posters/kitten-7693120448472583454.jpg",
    "views": 1326,
    "duration": 19,
    "titles": {
      "en": "Look at our 1K Super Fine Silver Automotive Paint! Outstanding metall",
      "zh": "Look at our 1K Super Fine Silver Automotive Paint! Outstanding metall"
    }
  },
  {
    "rank": 108,
    "title": "WILLIS Automotive Paint Factory We are a professional paint manufac",
    "src": "/media/kitten-7690502492085407007.mp4",
    "poster": "/media/posters/kitten-7690502492085407007.jpg",
    "views": 778,
    "duration": 16,
    "titles": {
      "en": "WILLIS Automotive Paint Factory We are a professional paint manufac",
      "zh": "WILLIS Automotive Paint Factory We are a professional paint manufac"
    }
  },
  {
    "rank": 109,
    "title": "1K Gold Green Blue Chameleon Car Paint Stunning color shifting effe",
    "src": "/media/kitten-7688988359376588063.mp4",
    "poster": "/media/posters/kitten-7688988359376588063.jpg",
    "views": 251,
    "duration": 15,
    "titles": {
      "en": "1K Gold Green Blue Chameleon Car Paint Stunning color shifting effe",
      "zh": "1K Gold Green Blue Chameleon Car Paint Stunning color shifting effe"
    }
  },
  {
    "rank": 110,
    "title": "Smooth flow, excellent coverage, consistent color & stable quality. W",
    "src": "/media/kitten-7687901384204668191.mp4",
    "poster": "/media/posters/kitten-7687901384204668191.jpg",
    "views": 834,
    "duration": 17,
    "titles": {
      "en": "Smooth flow, excellent coverage, consistent color & stable quality. W",
      "zh": "Smooth flow, excellent coverage, consistent color & stable quality. W"
    }
  },
  {
    "rank": 111,
    "title": "WILLIS 1K Fine Bright Silver Fine silver metallic, shiny and consis",
    "src": "/media/kitten-7687169287601048863.mp4",
    "poster": "/media/posters/kitten-7687169287601048863.jpg",
    "views": 1812,
    "duration": 17,
    "titles": {
      "en": "WILLIS 1K Fine Bright Silver Fine silver metallic, shiny and consis",
      "zh": "WILLIS 1K Fine Bright Silver Fine silver metallic, shiny and consis"
    }
  },
  {
    "rank": 112,
    "title": "1K Bright Red Automotive Refinish Paint Excellent fluidity, vibrant",
    "src": "/media/kitten-7686400760438983966.mp4",
    "poster": "/media/posters/kitten-7686400760438983966.jpg",
    "views": 647,
    "duration": 17,
    "titles": {
      "en": "1K Bright Red Automotive Refinish Paint Excellent fluidity, vibrant",
      "zh": "1K Bright Red Automotive Refinish Paint Excellent fluidity, vibrant"
    }
  },
  {
    "rank": 113,
    "title": "FantasyColor 1K Red Pearl Auto Paint FantasyColor is under Willis, ou",
    "src": "/media/kitten-7685684153857215774.mp4",
    "poster": "/media/posters/kitten-7685684153857215774.jpg",
    "views": 746,
    "duration": 16,
    "titles": {
      "en": "FantasyColor 1K Red Pearl Auto Paint FantasyColor is under Willis, ou",
      "zh": "FantasyColor 1K Red Pearl Auto Paint FantasyColor is under Willis, ou"
    }
  },
  {
    "rank": 114,
    "title": "Our Willis 1K Chameleon Automotive Paint. Factory direct supply, avai",
    "src": "/media/kitten-7685306586306317599.mp4",
    "poster": "/media/posters/kitten-7685306586306317599.jpg",
    "views": 704,
    "duration": 16,
    "titles": {
      "en": "Our Willis 1K Chameleon Automotive Paint. Factory direct supply, avai",
      "zh": "Our Willis 1K Chameleon Automotive Paint. Factory direct supply, avai"
    }
  },
  {
    "rank": 115,
    "title": "Factory direct global supply. Full container orders accepted. Custom",
    "src": "/media/kitten-7684542388777372958.mp4",
    "poster": "/media/posters/kitten-7684542388777372958.jpg",
    "views": 596,
    "duration": 17,
    "titles": {
      "en": "Factory direct global supply. Full container orders accepted. Custom",
      "zh": "Factory direct global supply. Full container orders accepted. Custom"
    }
  },
  {
    "rank": 116,
    "title": "Willis Chameleon Auto Paint Amazing color shift: Blue-Green-Purple",
    "src": "/media/kitten-7684155051845225759.mp4",
    "poster": "/media/posters/kitten-7684155051845225759.jpg",
    "views": 1236,
    "duration": 15,
    "titles": {
      "en": "Willis Chameleon Auto Paint Amazing color shift: Blue-Green-Purple",
      "zh": "Willis Chameleon Auto Paint Amazing color shift: Blue-Green-Purple"
    }
  },
  {
    "rank": 117,
    "title": "Willis Automotive Refinish Paint | 1K Black Professional auto pai",
    "src": "/media/kitten-7683434924451351838.mp4",
    "poster": "/media/posters/kitten-7683434924451351838.jpg",
    "views": 432,
    "duration": 15,
    "titles": {
      "en": "Willis Automotive Refinish Paint | 1K Black Professional auto pai",
      "zh": "Willis Automotive Refinish Paint | 1K Black Professional auto pai"
    }
  },
  {
    "rank": 118,
    "title": "Willis W960 Crystal Clear Coat Direct from China paint factory 2:1 m",
    "src": "/media/kitten-7682695560662420766.mp4",
    "poster": "/media/posters/kitten-7682695560662420766.jpg",
    "views": 720,
    "duration": 16,
    "titles": {
      "en": "Willis W960 Crystal Clear Coat Direct from China paint factory 2:1 m",
      "zh": "Willis W960 Crystal Clear Coat Direct from China paint factory 2:1 m"
    }
  },
  {
    "rank": 119,
    "title": "Original Willis automotive paint, stable formula & competitive price",
    "src": "/media/kitten-7682215677511421214.mp4",
    "poster": "/media/posters/kitten-7682215677511421214.jpg",
    "views": 719,
    "duration": 16,
    "titles": {
      "en": "Original Willis automotive paint, stable formula & competitive price",
      "zh": "Original Willis automotive paint, stable formula & competitive price"
    }
  },
  {
    "rank": 120,
    "title": "Smooth‑flow 1K Maroon Red auto base coat. Rich deep color, great",
    "src": "/media/kitten-7681205404642151710.mp4",
    "poster": "/media/posters/kitten-7681205404642151710.jpg",
    "views": 674,
    "duration": 16,
    "titles": {
      "en": "Smooth‑flow 1K Maroon Red auto base coat. Rich deep color, great",
      "zh": "Smooth‑flow 1K Maroon Red auto base coat. Rich deep color, great"
    }
  },
  {
    "rank": 121,
    "title": "Rich metallic flow right out of the can. Great pigment load for s",
    "src": "/media/kitten-7680466626885553438.mp4",
    "poster": "/media/posters/kitten-7680466626885553438.jpg",
    "views": 607,
    "duration": 16,
    "titles": {
      "en": "Rich metallic flow right out of the can. Great pigment load for s",
      "zh": "Rich metallic flow right out of the can. Great pigment load for s"
    }
  },
  {
    "rank": 122,
    "title": "Rich deep‑blue pigment pouring fresh. Premium 1K Standard Blue ba",
    "src": "/media/kitten-7680105217282542878.mp4",
    "poster": "/media/posters/kitten-7680105217282542878.jpg",
    "views": 693,
    "duration": 15,
    "titles": {
      "en": "Rich deep‑blue pigment pouring fresh. Premium 1K Standard Blue ba",
      "zh": "Rich deep‑blue pigment pouring fresh. Premium 1K Standard Blue ba"
    }
  },
  {
    "rank": 123,
    "title": "1K Moderate‑Silver automotive paint in production flow. Nice metallic",
    "src": "/media/kitten-7679353188918594847.mp4",
    "poster": "/media/posters/kitten-7679353188918594847.jpg",
    "views": 26800,
    "duration": 15,
    "titles": {
      "en": "1K Moderate‑Silver automotive paint in production flow. Nice metallic",
      "zh": "1K Moderate‑Silver automotive paint in production flow. Nice metallic"
    }
  },
  {
    "rank": 124,
    "title": "Fresh pouring of Willis 2K Super White 203 High‑hiding power, excel",
    "src": "/media/kitten-7678624986730482974.mp4",
    "poster": "/media/posters/kitten-7678624986730482974.jpg",
    "views": 782,
    "duration": 16,
    "titles": {
      "en": "Fresh pouring of Willis 2K Super White 203 High‑hiding power, excel",
      "zh": "Fresh pouring of Willis 2K Super White 203 High‑hiding power, excel"
    }
  },
  {
    "rank": 125,
    "title": "Flowing 1K Bright Red car paint Factory direct, steady color & goo",
    "src": "/media/kitten-7677518410292530463.mp4",
    "poster": "/media/posters/kitten-7677518410292530463.jpg",
    "views": 1786,
    "duration": 14,
    "titles": {
      "en": "Flowing 1K Bright Red car paint Factory direct, steady color & goo",
      "zh": "Flowing 1K Bright Red car paint Factory direct, steady color & goo"
    }
  },
  {
    "rank": 126,
    "title": "Bold 2K Ferrari Red 214 Stable paint formula | Factory direct supply",
    "src": "/media/kitten-7676770620243299614.mp4",
    "poster": "/media/posters/kitten-7676770620243299614.jpg",
    "views": 551,
    "duration": 15,
    "titles": {
      "en": "Bold 2K Ferrari Red 214 Stable paint formula | Factory direct supply",
      "zh": "Bold 2K Ferrari Red 214 Stable paint formula | Factory direct supply"
    }
  },
  {
    "rank": 127,
    "title": "Witness our 1K fine white‑silver automotive paint being filled fresh",
    "src": "/media/kitten-7676019327178444062.mp4",
    "poster": "/media/posters/kitten-7676019327178444062.jpg",
    "views": 1343,
    "duration": 18,
    "titles": {
      "en": "Witness our 1K fine white‑silver automotive paint being filled fresh",
      "zh": "Witness our 1K fine white‑silver automotive paint being filled fresh"
    }
  },
  {
    "rank": 128,
    "title": "Production moments from our automotive paint workshop Every can goe",
    "src": "/media/kitten-7675285739780738335.mp4",
    "poster": "/media/posters/kitten-7675285739780738335.jpg",
    "views": 375,
    "duration": 17,
    "titles": {
      "en": "Production moments from our automotive paint workshop Every can goe",
      "zh": "Production moments from our automotive paint workshop Every can goe"
    }
  },
  {
    "rank": 129,
    "title": "Beautiful red‑pearl auto paint pouring in production Reliable formul",
    "src": "/media/kitten-7674159503905967391.mp4",
    "poster": "/media/posters/kitten-7674159503905967391.jpg",
    "views": 9105,
    "duration": 14,
    "titles": {
      "en": "Beautiful red‑pearl auto paint pouring in production Reliable formul",
      "zh": "Beautiful red‑pearl auto paint pouring in production Reliable formul"
    }
  },
  {
    "rank": 130,
    "title": "Smooth silver metallic for auto refinish work Consistent formula, ni",
    "src": "/media/kitten-7673400773773954334.mp4",
    "poster": "/media/posters/kitten-7673400773773954334.jpg",
    "views": 563,
    "duration": 18,
    "titles": {
      "en": "Smooth silver metallic for auto refinish work Consistent formula, ni",
      "zh": "Smooth silver metallic for auto refinish work Consistent formula, ni"
    }
  },
  {
    "rank": 131,
    "title": "As a long‑established direct manufacturer of automotive paint, we del",
    "src": "/media/kitten-7672677866852666654.mp4",
    "poster": "/media/posters/kitten-7672677866852666654.jpg",
    "views": 471,
    "duration": 23,
    "titles": {
      "en": "As a long‑established direct manufacturer of automotive paint, we del",
      "zh": "As a long‑established direct manufacturer of automotive paint, we del"
    }
  },
  {
    "rank": 132,
    "title": "Rich, deep‑toned 1K Purplish‑Red automotive base paint. Excellent flu",
    "src": "/media/kitten-7672295959379922206.mp4",
    "poster": "/media/posters/kitten-7672295959379922206.jpg",
    "views": 272,
    "duration": 18,
    "titles": {
      "en": "Rich, deep‑toned 1K Purplish‑Red automotive base paint. Excellent flu",
      "zh": "Rich, deep‑toned 1K Purplish‑Red automotive base paint. Excellent flu"
    }
  },
  {
    "rank": 133,
    "title": "Fresh batch 1K Grey Primer pouring Great adhesion for car refinish",
    "src": "/media/kitten-7671552401945480479.mp4",
    "poster": "/media/posters/kitten-7671552401945480479.jpg",
    "views": 557,
    "duration": 15,
    "titles": {
      "en": "Fresh batch 1K Grey Primer pouring Great adhesion for car refinish",
      "zh": "Fresh batch 1K Grey Primer pouring Great adhesion for car refinish"
    }
  },
  {
    "rank": 134,
    "title": "Original factory‑mixed auto color for Toyota 209 Rich deep black tone",
    "src": "/media/kitten-7670841678139280670.mp4",
    "poster": "/media/posters/kitten-7670841678139280670.jpg",
    "views": 1191,
    "duration": 17,
    "titles": {
      "en": "Original factory‑mixed auto color for Toyota 209 Rich deep black tone",
      "zh": "Original factory‑mixed auto color for Toyota 209 Rich deep black tone"
    }
  },
  {
    "rank": 135,
    "title": "1K Copper Pearl automotive paint in production. Exclusive metallic",
    "src": "/media/kitten-7670053735388777759.mp4",
    "poster": "/media/posters/kitten-7670053735388777759.jpg",
    "views": 492,
    "duration": 17,
    "titles": {
      "en": "1K Copper Pearl automotive paint in production. Exclusive metallic",
      "zh": "1K Copper Pearl automotive paint in production. Exclusive metallic"
    }
  },
  {
    "rank": 136,
    "title": "Crafting this stunning 2K Jet Black automotive paint right now. Our W",
    "src": "/media/kitten-7669681316832595231.mp4",
    "poster": "/media/posters/kitten-7669681316832595231.jpg",
    "views": 747,
    "duration": 17,
    "titles": {
      "en": "Crafting this stunning 2K Jet Black automotive paint right now. Our W",
      "zh": "Crafting this stunning 2K Jet Black automotive paint right now. Our W"
    }
  },
  {
    "rank": 137,
    "title": "Great metallic shine with Willis 1K Fine Silver automotive basecoat",
    "src": "/media/kitten-7668202958961528094.mp4",
    "poster": "/media/posters/kitten-7668202958961528094.jpg",
    "views": 331,
    "duration": 14,
    "titles": {
      "en": "Great metallic shine with Willis 1K Fine Silver automotive basecoat",
      "zh": "Great metallic shine with Willis 1K Fine Silver automotive basecoat"
    }
  },
  {
    "rank": 138,
    "title": "Behind‑the‑scenes at our paint factory Quality automotive paint rea",
    "src": "/media/kitten-7667108954907888926.mp4",
    "poster": "/media/posters/kitten-7667108954907888926.jpg",
    "views": 637,
    "duration": 13,
    "titles": {
      "en": "Behind‑the‑scenes at our paint factory Quality automotive paint rea",
      "zh": "Behind‑the‑scenes at our paint factory Quality automotive paint rea"
    }
  },
  {
    "rank": 139,
    "title": "WILLIS 1K Fine Silver Auto Basecoat. Smooth metallic effect, great co",
    "src": "/media/kitten-7665971963604520223.mp4",
    "poster": "/media/posters/kitten-7665971963604520223.jpg",
    "views": 458,
    "duration": 15,
    "titles": {
      "en": "WILLIS 1K Fine Silver Auto Basecoat. Smooth metallic effect, great co",
      "zh": "WILLIS 1K Fine Silver Auto Basecoat. Smooth metallic effect, great co"
    }
  },
  {
    "rank": 140,
    "title": "Creamy smooth 1K white car paint! Perfect white base for any car buil",
    "src": "/media/kitten-7664863249233431838.mp4",
    "poster": "/media/posters/kitten-7664863249233431838.jpg",
    "views": 679,
    "duration": 15,
    "titles": {
      "en": "Creamy smooth 1K white car paint! Perfect white base for any car buil",
      "zh": "Creamy smooth 1K white car paint! Perfect white base for any car buil"
    }
  },
  {
    "rank": 141,
    "title": "Stunning 1K Bluish Green Auto Basecoat! Rich smooth color, perfect c",
    "src": "/media/kitten-7664524331166240031.mp4",
    "poster": "/media/posters/kitten-7664524331166240031.jpg",
    "views": 1203,
    "duration": 16,
    "titles": {
      "en": "Stunning 1K Bluish Green Auto Basecoat! Rich smooth color, perfect c",
      "zh": "Stunning 1K Bluish Green Auto Basecoat! Rich smooth color, perfect c"
    }
  },
  {
    "rank": 142,
    "title": "China‑based Willis auto paint manufacturerFind wholesale agents to he",
    "src": "/media/kitten-7662285315410775327.mp4",
    "poster": "/media/posters/kitten-7662285315410775327.jpg",
    "views": 458,
    "duration": 31,
    "titles": {
      "en": "China‑based Willis auto paint manufacturerFind wholesale agents to he",
      "zh": "China‑based Willis auto paint manufacturerFind wholesale agents to he"
    }
  },
  {
    "rank": 143,
    "title": "Our 2K clear‑coat adopts professional anti‑UV formula. It effectively",
    "src": "/media/kitten-7661085440115592478.mp4",
    "poster": "/media/posters/kitten-7661085440115592478.jpg",
    "views": 602,
    "duration": 27,
    "titles": {
      "en": "Our 2K clear‑coat adopts professional anti‑UV formula. It effectively",
      "zh": "Our 2K clear‑coat adopts professional anti‑UV formula. It effectively"
    }
  },
  {
    "rank": 144,
    "title": "All auto painting supplies one-stop solution Factory direct | High qu",
    "src": "/media/kitten-7648107329769966862.mp4",
    "poster": "/media/posters/kitten-7648107329769966862.jpg",
    "views": 1280,
    "duration": 12,
    "titles": {
      "en": "All auto painting supplies one-stop solution Factory direct | High qu",
      "zh": "All auto painting supplies one-stop solution Factory direct | High qu"
    }
  },
  {
    "rank": 145,
    "title": "Find me to customize the color you want!",
    "src": "/media/kitten-7644117140836076830.mp4",
    "poster": "/media/posters/kitten-7644117140836076830.jpg",
    "views": 972,
    "duration": 19,
    "titles": {
      "en": "Find me to customize the color you want!",
      "zh": "Find me to customize the color you want!"
    }
  },
  {
    "rank": 146,
    "title": "Our high‑quality automotive varnish is in bulk stock! Fast delivery,",
    "src": "/media/kitten-7643368354048199967.mp4",
    "poster": "/media/posters/kitten-7643368354048199967.jpg",
    "views": 376,
    "duration": 26,
    "titles": {
      "en": "Our high‑quality automotive varnish is in bulk stock! Fast delivery,",
      "zh": "Our high‑quality automotive varnish is in bulk stock! Fast delivery,"
    }
  },
  {
    "rank": 147,
    "title": "One-stop purchasing is more worry-free",
    "src": "/media/kitten-7642891822385106207.mp4",
    "poster": "/media/posters/kitten-7642891822385106207.jpg",
    "views": 1915,
    "duration": 21,
    "titles": {
      "en": "One-stop purchasing is more worry-free",
      "zh": "One-stop purchasing is more worry-free"
    }
  },
  {
    "rank": 148,
    "title": "Elevate your car’s finish with our Crystal Clear Coat. Mirror‑like gl",
    "src": "/media/kitten-7642512006473370911.mp4",
    "poster": "/media/posters/kitten-7642512006473370911.jpg",
    "views": 312,
    "duration": 21,
    "titles": {
      "en": "Elevate your car’s finish with our Crystal Clear Coat. Mirror‑like gl",
      "zh": "Elevate your car’s finish with our Crystal Clear Coat. Mirror‑like gl"
    }
  },
  {
    "rank": 149,
    "title": "Do you want to customize colors? Please contact me",
    "src": "/media/kitten-7638796570355436831.mp4",
    "poster": "/media/posters/kitten-7638796570355436831.jpg",
    "views": 110,
    "duration": 4,
    "titles": {
      "en": "Do you want to customize colors? Please contact me",
      "zh": "Do you want to customize colors? Please contact me"
    }
  },
  {
    "rank": 150,
    "title": "Professional automotive paint manufacturer, welcoming global agents ​",
    "src": "/media/kitten-7638276833217203487.mp4",
    "poster": "/media/posters/kitten-7638276833217203487.jpg",
    "views": 739,
    "duration": 25,
    "titles": {
      "en": "Professional automotive paint manufacturer, welcoming global agents ​",
      "zh": "Professional automotive paint manufacturer, welcoming global agents ​"
    }
  },
  {
    "rank": 151,
    "title": "Premium Auto Paint | Mirror Gloss & Long Lasting Color Stable formula",
    "src": "/media/kitten-7637415440876178719.mp4",
    "poster": "/media/posters/kitten-7637415440876178719.jpg",
    "views": 696,
    "duration": 18,
    "titles": {
      "en": "Premium Auto Paint | Mirror Gloss & Long Lasting Color Stable formula",
      "zh": "Premium Auto Paint | Mirror Gloss & Long Lasting Color Stable formula"
    }
  },
  {
    "rank": 152,
    "title": "Premium Auto Paint | Mirror Gloss & Long Lasting Color Stable formula",
    "src": "/media/kitten-7636336929725762846.mp4",
    "poster": "/media/posters/kitten-7636336929725762846.jpg",
    "views": 465,
    "duration": 13,
    "titles": {
      "en": "Premium Auto Paint | Mirror Gloss & Long Lasting Color Stable formula",
      "zh": "Premium Auto Paint | Mirror Gloss & Long Lasting Color Stable formula"
    }
  },
  {
    "rank": 153,
    "title": "Blue",
    "src": "/media/kitten-7634553637515070751.mp4",
    "poster": "/media/posters/kitten-7634553637515070751.jpg",
    "views": 912,
    "duration": 10,
    "titles": {
      "en": "Blue",
      "zh": "Blue"
    }
  },
  {
    "rank": 154,
    "title": "Perfect",
    "src": "/media/kitten-7634386908042333470.mp4",
    "poster": "/media/posters/kitten-7634386908042333470.jpg",
    "views": 388,
    "duration": 11,
    "titles": {
      "en": "Perfect",
      "zh": "Perfect"
    }
  },
  {
    "rank": 155,
    "title": "Orange Red Silver",
    "src": "/media/kitten-7634003638020623646.mp4",
    "poster": "/media/posters/kitten-7634003638020623646.jpg",
    "views": 588,
    "duration": 10,
    "titles": {
      "en": "Orange Red Silver",
      "zh": "Orange Red Silver"
    }
  },
  {
    "rank": 156,
    "title": "Auto paint factory with complete production line. Full range of car r",
    "src": "/media/kitten-7633848064813419806.mp4",
    "poster": "/media/posters/kitten-7633848064813419806.jpg",
    "views": 96,
    "duration": 40,
    "titles": {
      "en": "Auto paint factory with complete production line. Full range of car r",
      "zh": "Auto paint factory with complete production line. Full range of car r"
    }
  },
  {
    "rank": 157,
    "title": "2. Welcome to inquire! We have years of focus on R&D and production o",
    "src": "/media/kitten-7629656330189540638.mp4",
    "poster": "/media/posters/kitten-7629656330189540638.jpg",
    "views": 1146,
    "duration": 14,
    "titles": {
      "en": "2. Welcome to inquire! We have years of focus on R&D and production o",
      "zh": "2. Welcome to inquire! We have years of focus on R&D and production o"
    }
  },
  {
    "rank": 158,
    "title": "1K yellow pearl car paint has pure luster, good finish and lasting pe",
    "src": "/media/kitten-7620372842336619807.mp4",
    "poster": "/media/posters/kitten-7620372842336619807.jpg",
    "views": 147,
    "duration": 15,
    "titles": {
      "en": "1K yellow pearl car paint has pure luster, good finish and lasting pe",
      "zh": "1K yellow pearl car paint has pure luster, good finish and lasting pe"
    }
  },
  {
    "rank": 159,
    "title": "s there any color more iconic than Ferrari Red? We just finished a",
    "src": "/media/kitten-7619251273518435614.mp4",
    "poster": "/media/posters/kitten-7619251273518435614.jpg",
    "views": 194,
    "duration": 14,
    "titles": {
      "en": "s there any color more iconic than Ferrari Red? We just finished a",
      "zh": "s there any color more iconic than Ferrari Red? We just finished a"
    }
  },
  {
    "rank": 160,
    "title": "paint manufacturer if you are interested in o",
    "src": "/media/kitten-7618850127385496862.mp4",
    "poster": "/media/posters/kitten-7618850127385496862.jpg",
    "views": 70,
    "duration": 18,
    "titles": {
      "en": "paint manufacturer if you are interested in o",
      "zh": "paint manufacturer if you are interested in o"
    }
  },
  {
    "rank": 161,
    "title": "This factory provides each kind of automobile coating, supplies each",
    "src": "/media/kitten-7616661803086499102.mp4",
    "poster": "/media/posters/kitten-7616661803086499102.jpg",
    "views": 190,
    "duration": 17,
    "titles": {
      "en": "This factory provides each kind of automobile coating, supplies each",
      "zh": "This factory provides each kind of automobile coating, supplies each"
    }
  }
]
