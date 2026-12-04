import { reactive } from 'vue'

// Runtime site configuration for the overseas PC showcase.
// Managed in the overseas admin site configuration. pc-config.json supplies
// fallback defaults when the backend is unavailable.
export const siteConfig = reactive({
  defaultTheme: 'h', // one of a–h, selected by the admin for all visitors
  heroTitle: '', // homepage hero headline (legacy single-language); empty = the line is not shown
  heroTitleI18n: {}, // hero headline per language ({lang: text}); wins over heroTitle when it has a value
  heroSubtitle: '', // homepage hero sub-line (legacy single-language); empty = the line is not shown
  heroSubtitleI18n: {}, // hero sub-line per language ({lang: text})
  announcement: '', // thin notice shown in the top bar when set (legacy single-language)
  announcementI18n: {}, // top-bar notice per language ({lang: text})
  showRfq: true, // RFQ panel + section visibility
  showCart: false, // cart buttons/drawer + orders link; hidden unless the admin turns it on (inquiry-site default)
  showPrices: true, // global price switch; false = every product renders as 面议 (no prices, no add-to-cart)
  showDealer: false, // hero "become a dealer" card; hidden unless the admin turns it on
  showContact: true, // hero contact card (hotline / WhatsApp / email, no dealer wording); shown unless the admin turns it off
  whatsapp: '', // shown in the footer when set
  email: '', // shown in the footer when set
  currency: 'USD', // legacy label, shown in the top bar only in demo mode
  baseCurrency: 'CNY', // currency the stored prices are in; the storefront converts for display (utils/currency.js)
  logo: '', // header logo image URL (also used as favicon); empty = text store name
  defaultLanguage: 'en', // one of en/zh/es/fr/pt; a visitor's own choice wins
  // Homepage content blocks (admin-editable). Empty string / empty array
  // means "use the built-in theme/i18n default" on the storefront.
  navigationConfigured: false,
  navItems: [], // top navigation [{label, link, type?, categoryId?}]; empty = i18n zone labels
  heroEyebrow: '', // small line above the hero headline (legacy single-language); empty = not shown
  heroEyebrowI18n: {}, // hero eyebrow per language ({lang: text})
  dealerTitle: '', // dealer (distributor) card title
  dealerText: '', // dealer card body text
  dealerButton: '', // dealer card button label
  hotline: '', // export hotline phone shown on the dealer card
  storyTitle: '', // brand story title (theme F section)
  storyText: '', // brand story body text
  storyTitleI18n: {}, // brand story title per language ({lang: text})
  storyTextI18n: {}, // brand story body text per language ({lang: text})
  profileUrl: 'https://williscarpaint.com/', // legacy: the profile page used to iframe this URL; kept only so old config files still parse — the storefront no longer reads it (profile is a native page now)
  profileContent: { banner: { title: {}, subtitle: {}, image: '' }, heroImages: [], sections: [], gallery: [], faqs: [], testimonials: [] }, // company profile content (native page): banner { title/subtitle: {lang: text}, image } (hero carousel URLs kept for data compatibility — the current layout no longer renders them), sections [{ title/body: {lang: text} (body paragraphs split on blank lines), bullets: [{lang: text}], image }], gallery URLs, faqs [{ q/a: {lang: text} }], testimonials [{ name, text: {lang: text} }]
  // "Start Chat with" floating panel (SocialWidget): full profile URLs;
  // empty = that icon is hidden. wechat is an account ID (tap copies it).
  // whatsapp / email / hotline above are reused as panel icons too.
  tiktok: '', // TikTok profile URL
  instagram: '', // Instagram profile URL
  facebook: '', // Facebook page URL
  youtube: '', // YouTube channel URL
  wechat: '', // WeChat account ID
  // Footer content (admin-edited on the 「页脚」 page): blurb / note /
  // copyright are {lang: text} maps (copyright supports a {year}
  // placeholder, replaced at render); footerColumns are link columns
  // [{ title: {lang: text}, links: [{ labels, type, link, categoryId }] }]
  // whose links dispatch like nav items. Empty here = the storefront
  // falls back to its built-in footer copy, so the footer is never blank.
  footerBlurb: {},
  footerNote: {},
  footerCopyright: {},
  footerColumns: [],
  // Header search-box placeholder copy ({lang: text} map, admin-edited
  // on the site-config page). Empty per language = the built-in i18n
  // searchPh copy for that language.
  searchPlaceholder: {},
  // Hero card "talk to sales" button behaviour (admin site-config):
  // 'contact' opens the contact-details modal, 'rfq' the quote form,
  // 'chat' the online chat window.
  salesBtnAction: 'contact'
})

const BOOLEAN_KEYS = new Set(['showRfq', 'showCart', 'showPrices', 'showDealer', 'showContact', 'navigationConfigured'])

function mergeConfig(data) {
  if (!data || typeof data !== 'object') return
  for (const k of Object.keys(siteConfig)) {
    // navItems is an array: any array value wins, including an empty one
    // (the admin may deliberately clear the navigation).
    if (k === 'navItems') {
      if (Array.isArray(data[k])) {
        siteConfig.navItems = data[k]
          .filter((i) => i && typeof i === 'object')
          .map((i) => {
            const item = { label: String(i.label || ''), link: String(i.link || ''), enabled: i.enabled !== false, labelKey: String(i.labelKey || '') }
            const type = String(i.type || '')
            if (type === 'category' || type === 'anchor' || type === 'external' || type === 'page') item.type = type
            if (i.categoryId !== undefined && i.categoryId !== null && String(i.categoryId) !== '') {
              item.categoryId = String(i.categoryId)
            }
            // Multi-language names ({lang: text}): keep string values
            // only; the nav renderer resolves names[lang] → en → zh →
            // label.
            if (i.names && typeof i.names === 'object' && !Array.isArray(i.names)) {
              const names = {}
              for (const [code, v] of Object.entries(i.names)) {
                if (typeof v === 'string' && v.trim()) names[code] = v
              }
              if (Object.keys(names).length) item.names = names
            }
            return item
          })
      }
      continue
    }
    // profileUrl is the exception to the "empty = keep default" rule
    // below: an explicitly cleared value ('') must win over the built-in
    // default, because clearing it in the admin is how the profile page
    // switches back to the text version. Only undefined/null (field not
    // sent at all) keeps the default.
    if (k === 'profileUrl') {
      if (typeof data[k] === 'string') siteConfig.profileUrl = data[k]
      continue
    }
    // profileContent is an object: any object the backend sends wins,
    // including an emptied one (the admin may deliberately clear the
    // custom profile content); only a missing/non-object value keeps
    // the default. Sub-arrays are normalised so the profile view can
    // rely on their presence.
    if (k === 'profileContent') {
      if (data[k] && typeof data[k] === 'object' && !Array.isArray(data[k])) {
        siteConfig.profileContent = {
          banner: (data[k].banner && typeof data[k].banner === 'object' && !Array.isArray(data[k].banner))
            ? {
                title: (data[k].banner.title && typeof data[k].banner.title === 'object') ? data[k].banner.title : {},
                subtitle: (data[k].banner.subtitle && typeof data[k].banner.subtitle === 'object') ? data[k].banner.subtitle : {},
                image: typeof data[k].banner.image === 'string' ? data[k].banner.image : ''
              }
            : { title: {}, subtitle: {}, image: '' },
          heroImages: Array.isArray(data[k].heroImages) ? data[k].heroImages : [],
          sections: Array.isArray(data[k].sections) ? data[k].sections : [],
          gallery: Array.isArray(data[k].gallery) ? data[k].gallery : [],
          faqs: Array.isArray(data[k].faqs) ? data[k].faqs : [],
          testimonials: Array.isArray(data[k].testimonials) ? data[k].testimonials : []
        }
      }
      continue
    }
    // Footer text maps are objects: any object the backend sends wins
    // (an emptied map renders the built-in copy via the tx fallback);
    // a missing/non-object value keeps the default.
    if (k === 'footerBlurb' || k === 'footerNote' || k === 'footerCopyright' || k === 'searchPlaceholder'
      || k === 'heroTitleI18n' || k === 'heroSubtitleI18n' || k === 'announcementI18n' || k === 'heroEyebrowI18n') {
      if (data[k] && typeof data[k] === 'object' && !Array.isArray(data[k])) siteConfig[k] = data[k]
      continue
    }
    // Footer link columns are an array: any array wins, including an
    // empty one (the admin may deliberately clear the columns, which
    // falls back to the built-in columns on the storefront). Entries
    // are lightly normalised so the footer can rely on the shape.
    if (k === 'footerColumns') {
      if (Array.isArray(data[k])) {
        siteConfig.footerColumns = data[k]
          .filter((c) => c && typeof c === 'object' && !Array.isArray(c))
          .map((c) => ({
            title: (c.title && typeof c.title === 'object' && !Array.isArray(c.title)) ? c.title : {},
            links: (Array.isArray(c.links) ? c.links : [])
              .filter((l) => l && typeof l === 'object' && !Array.isArray(l))
              .map((l) => ({
                labels: (l.labels && typeof l.labels === 'object' && !Array.isArray(l.labels)) ? l.labels : {},
                type: ['category', 'anchor', 'page', 'external'].includes(String(l.type || '')) ? String(l.type) : '',
                link: typeof l.link === 'string' ? l.link : '',
                categoryId: l.categoryId !== undefined && l.categoryId !== null ? String(l.categoryId) : ''
              }))
          }))
      }
      continue
    }
    // Display switches are booleans. Coerce the string forms too: a
    // "false" string (e.g. from a hand-written pc-config.json) is
    // truthy in JS and would silently defeat the admin's off switch
    // (ZenTao #24/#25 hardening) — only real booleans and the exact
    // strings 'true'/'false' are accepted, anything else is ignored.
    if (BOOLEAN_KEYS.has(k)) {
      if (typeof data[k] === 'boolean') siteConfig[k] = data[k]
      else if (data[k] === 'true' || data[k] === 'false') siteConfig[k] = data[k] === 'true'
      continue
    }
    if (data[k] === undefined || data[k] === null || data[k] === '') continue
    if (k === 'defaultTheme') {
      const theme = String(data[k]).toLowerCase()
      if (/^[a-h]$/.test(theme)) siteConfig.defaultTheme = theme
    } else {
      siteConfig[k] = data[k]
    }
  }
}

async function fetchJsonWithTimeout(url, ms) {
  const ctrl = new AbortController()
  const t = setTimeout(() => ctrl.abort(), ms)
  try {
    const res = await fetch(url, { signal: ctrl.signal, cache: 'no-store' })
    if (!res.ok) return null
    const body = await res.json()
    if (body && typeof body === 'object' && 'code' in body && 'data' in body) {
      return body.code === 200 ? body.data : null
    }
    return body
  } catch {
    return null
  } finally {
    clearTimeout(t)
  }
}

export async function loadSiteConfig() {
  // 1) Static file next to the built site (plat export flow).
  mergeConfig(await fetchJsonWithTimeout('pc-config.json', 2500))
  // 2) Overseas backend config endpoint — wins when reachable, so the
  //    admin can later switch to API-managed config without a rebuild.
  const base = (import.meta.env?.VITE_API_BASE || '/api').replace(/\/$/, '')
  mergeConfig(await fetchJsonWithTimeout(`${base}/site-config`, 10000))
}
