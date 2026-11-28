// Technical documents library — TDS (technical data sheets) and SDS
// (safety data sheets) for the main product lines, in English. The PDF
// files live under /uploads/docs/ on the site (backend-served uploads),
// so they are not part of the frontend build.
export const DOC_PAGES = {
  tds: {
    title: 'Technical Data Sheets (TDS)',
    titleZh: '技术数据表（TDS）',
    sub: 'Mixing ratios, application, drying and curing data for our main product lines — the same documents we send to distributors and importers.',
    subZh: '主要产品线的配比、施工、干燥与固化数据 —— 与我们发给经销商和进口商的同一套文件。'
  },
  sds: {
    title: 'Safety Data Sheets (SDS)',
    titleZh: '安全数据表（SDS）',
    sub: 'GHS safety data sheets for shipping, customs clearance and warehouse handling of our paints and solvents.',
    subZh: '用于运输、清关与仓储的 GHS 安全数据表，覆盖我们的油漆与溶剂产品。'
  }
}

export const DOCS = {
  tds: [
    {
      title: '680 Clearcoat — Technical Data Sheet',
      titleZh: '680 清漆 — 技术数据表',
      desc: 'Mixing ratio (2:1:1), pot life, application and drying data for the 680 high-solids clear coat system.',
      descZh: '680 高固清漆体系的配比（2:1:1）、可使用时间、施工与干燥数据。',
      file: '/uploads/docs/TDS-680-Clearcoat-EN.pdf'
    },
    {
      title: '9800 Clearcoat — Technical Data Sheet',
      titleZh: '9800 清漆 — 技术数据表',
      desc: 'Technical data for the 9800 two-component PU clear coat: mixing ratio 2:1:0.2, spraying and curing times.',
      descZh: '9800 双组份 PU 清漆技术数据：配比 2:1:0.2、喷涂与固化时间。',
      file: '/uploads/docs/TDS-9800-Clearcoat-EN.pdf'
    },
    {
      title: '1K Basecoat — Technical Data Sheet',
      titleZh: '1K 色漆 — 技术数据表',
      desc: 'Application data for 1K acrylic basecoat colours: thinning ratio, spray setup, flash-off and drying.',
      descZh: '1K 丙烯酸色漆的施工数据：稀释配比、喷涂参数、闪干与干燥。',
      file: '/uploads/docs/TDS-1K-Basecoat-EN.pdf'
    },
    {
      title: 'Primer — Technical Data Sheet',
      titleZh: '底漆 — 技术数据表',
      desc: 'Mixing, application, drying and sanding data for automotive primer surfacer.',
      descZh: '汽车中涂底漆的配比、施工、干燥与打磨数据。',
      file: '/uploads/docs/TDS-Primer-EN.pdf'
    },
    {
      title: '137 Thinner — Technical Data Sheet',
      titleZh: '137 稀释剂 — 技术数据表',
      desc: 'Composition, physical properties and usage of the 137 thinner for 2K automotive paints.',
      descZh: '137 稀释剂的成份、理化性质与使用说明，适用于 2K 汽车漆。',
      file: '/uploads/docs/TDS_137_S200.pdf'
    }
  ],
  sds: [
    {
      title: 'Acrylic Paint — Safety Data Sheet',
      titleZh: '丙烯酸色漆 — 安全数据表',
      desc: 'GHS safety data sheet for acrylic colour paint: hazards, composition, handling, storage and transport (UN1263).',
      descZh: '丙烯酸色漆的 GHS 安全数据表：危险性、成份、操作、储存与运输（UN1263）。',
      file: '/uploads/docs/SDS-Acrylic-Paint-EN.pdf'
    },
    {
      title: 'Acrylic Varnish (Clear Coat) — Safety Data Sheet',
      titleZh: '丙烯酸清漆 — 安全数据表',
      desc: 'GHS safety data sheet for acrylic clear coat (varnish): hazards, composition, handling, storage and transport (UN1263).',
      descZh: '丙烯酸清漆的 GHS 安全数据表：危险性、成份、操作、储存与运输（UN1263）。',
      file: '/uploads/docs/SDS-Acrylic-Varnish-EN.pdf'
    },
    {
      title: 'Hardener — Safety Data Sheet',
      titleZh: '固化剂 — 安全数据表',
      desc: 'GHS safety data sheet for 2K hardener (curing agent): hazards, composition, handling, storage and transport (UN1263).',
      descZh: '2K 固化剂的 GHS 安全数据表：危险性、成份、操作、储存与运输（UN1263）。',
      file: '/uploads/docs/SDS-Hardener-EN.pdf'
    },
    {
      title: 'Thinner — Safety Data Sheet',
      titleZh: '稀释剂 — 安全数据表',
      desc: 'GHS safety data sheet for paint thinner: hazards, composition, handling, storage and transport information.',
      descZh: '稀释剂的 GHS 安全数据表：危险性、成份、操作、储存与运输信息。',
      file: '/uploads/docs/SDS-Thinner-EN.pdf'
    }
  ]
}
