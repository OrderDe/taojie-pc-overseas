<script setup>
import { navigationItems } from './utils/navigation'
import { computed, onMounted, ref, watch } from 'vue'
import ProductCard from './components/ProductCard.vue'
import CartDrawer from './components/CartDrawer.vue'
import RfqPanel from './components/RfqPanel.vue'
import ChatWidget from './components/ChatWidget.vue'
import SocialWidget from './components/SocialWidget.vue'
import VideoCard from './components/VideoCard.vue'
import { VIDEOS } from './data/videos.js'
// data/docs.js, data/message.js and data/articles.js are code-split and
// loaded on demand (ensureDocs / ensureMsg / ensureArticles below): the
// TDS/SDS library, message-board strings and TECH TALK articles are only
// fetched when a visitor actually opens those views, which keeps the
// first-paint bundle small.
import { fetchCategories, fetchKeywords, fetchProducts, fetchProductDetail, fetchBrands, demoBrands, fetchFormulaBrands, fetchFormulaModels, fetchFormulaSearch, fetchFormulaDetail, fetchCustomPage, submitRfq } from './api.js'
import { siteConfig } from './siteConfig.js'
import { LANGS, locale, setLocale, t, tx, localizedConfig, specKeyLabel, collapseCategoryPath } from './i18n.js'
import { CURRENCIES, displayCode, baseCode, isConverted, formatPrice, initFx, setDisplay, currencyForLocale } from './utils/currency.js'
import { startTracking, trackView, trackClick } from './utils/track.js'
import { buildChatProduct, saveChatProduct } from './utils/chatProduct.js'
import { showAsNegotiable } from './utils/pricing.js'

const THEMES = {
  a: { label: 'A · Classic Mall' },
  b: { label: 'B · Cross-Border Pro' },
  c: { label: 'C · Minimal Modern' },
  d: { label: 'D · Dark Industrial' },
  e: { label: 'E · Orange Pulse' },
  f: { label: 'F · Editorial Wholesale' },
  g: { label: 'G · Port Trade' },
  h: { label: 'H · Colour Field' }
}
// All visitors use the theme selected in the admin site configuration.
const theme = computed(() => {
  const key = String(siteConfig.defaultTheme || 'h').toLowerCase()
  return THEMES[key] ? key : 'h'
})

const view = ref('home') // 'home' | 'detail' | 'formula' | 'profile' | 'page' | 'videos' | 'docs'
const docsKind = ref('tds') // 'tds' | 'sds' — which document library the docs view shows
const docsData = ref(null) // data/docs.js module namespace, once lazy-loaded
let docsLoading = null
function ensureDocs() {
  if (docsData.value) return Promise.resolve()
  if (!docsLoading) docsLoading = import('./data/docs.js').then((m) => { docsData.value = m }).catch(() => {})
  return docsLoading
}
const docsPage = computed(() => (docsData.value ? docsData.value.DOC_PAGES[docsKind.value] : { title: '', titleZh: '', sub: '', subZh: '', titleI: {}, subI: {} }))
const docsList = computed(() => (docsData.value ? docsData.value.DOCS[docsKind.value] : []))
// Docs view localization: zh uses the *Zh fields, en the plain fields,
// the other ten languages use the t/d/titleI/subI maps in data/docs.js.
const docLoc = (map, zh, en) => (locale.value === 'zh' ? zh : (map?.[locale.value] || en))
const docsTitle = computed(() => docLoc(docsPage.value.titleI, docsPage.value.titleZh, docsPage.value.title))
const docsSub = computed(() => docLoc(docsPage.value.subI, docsPage.value.subZh, docsPage.value.sub))
const docTitle = (d) => docLoc(d.t, d.titleZh, d.title)
const docDesc = (d) => docLoc(d.d, d.descZh, d.desc)
const viewBtnText = computed(() => (locale.value === 'zh' ? '在线查看' : ((docsData.value && docsData.value.VIEW_BTN[locale.value]) || 'View PDF')))
const docFile = (d, code) => d.files?.[code] || d.file
// A language link is shown ONLY when a real file in that language
// exists for the document (English always; others via the files map).
const docLangs = (d) => (docsData.value ? docsData.value.DOC_LANGS.filter((l) => l.code === 'en' || d.files?.[l.code]) : [{ code: 'en', label: 'English' }])
// Message board: a page-style form that posts into the RFQ inbox
// (productName tagged), so messages land in the admin's RFQ list.
const msgData = ref(null) // data/message.js module namespace, once lazy-loaded
let msgLoading = null
function ensureMsg() {
  if (msgData.value) return Promise.resolve()
  if (!msgLoading) msgLoading = import('./data/message.js').then((m) => { msgData.value = m }).catch(() => {})
  return msgLoading
}
const msgStr = computed(() => { const M = msgData.value && msgData.value.MSG; return M ? (M[locale.value] || M.en) : {} })
const msgForm = ref({ name: '', company: '', country: '', contact: '', message: '' })
const msgState = ref('idle') // 'idle' | 'sending' | 'done' | 'error'
async function openMessage() {
  await ensureMsg()
  view.value = 'message'
  currentPageLabel.value = 'message'; trackView('message')
  syncTitle()
  window.scrollTo({ top: 0 })
  if (window.location.pathname !== '/message') history.pushState(null, '', '/message')
}
async function submitMessage() {
  const f = msgForm.value
  if (!f.name.trim() || !f.contact.trim() || !f.message.trim()) { msgState.value = 'error'; return }
  msgState.value = 'sending'
  const ok = await submitRfq({ name: f.name.trim(), company: f.company.trim(), country: f.country.trim(), contact: f.contact.trim(), productName: '留言板留言', quantity: '', message: f.message.trim() })
  msgState.value = ok ? 'done' : 'error'
}
function resetMessage() {
  msgForm.value = { name: '', company: '', country: '', contact: '', message: '' }
  msgState.value = 'idle'
}
// News: TECH TALK article list + article detail (data/articles.js).
// Non-English bodies load lazily from /i18n/articles-<lang>.json
// (hand-translated, same standard as the TDS/SDS documents).
const articlesData = ref(null) // data/articles.js module namespace, once lazy-loaded
let articlesLoading = null
function ensureArticles() {
  if (articlesData.value) return Promise.resolve()
  if (!articlesLoading) articlesLoading = import('./data/articles.js').then((m) => { articlesData.value = m }).catch(() => {})
  return articlesLoading
}
const articlesList = computed(() => (articlesData.value ? articlesData.value.ARTICLES : []))
const newsStr = computed(() => { const N = articlesData.value && articlesData.value.NEWS_STR; return N ? (N[locale.value] || N.en) : {} })
const techViewAll = computed(() => { const T = articlesData.value && articlesData.value.TECH_VIEWALL; return T ? (T[locale.value] || T.en) : '' })
const articleSlug = ref('')
const articleI18n = ref({})
async function loadArticleI18n(lang) {
  // Clear the previous language's map up front: while the new file is
  // in flight the titles fall back to English/Chinese instead of
  // lingering in the language the visitor just switched away from.
  articleI18n.value = {}
  if (!lang || lang === 'en') return
  try {
    const r = await fetch('/i18n/articles-' + lang + '.json', { cache: 'no-store' })
    if (r.ok) {
      const map = {}
      ;(await r.json()).forEach((x) => { map[x.slug] = x })
      if (locale.value === lang) articleI18n.value = map
    }
  } catch (e) { /* keep English fallback */ }
}
watch(locale, (l) => loadArticleI18n(l))
const articlesView = computed(() => articlesList.value.map((a) => {
  const L = articleI18n.value[a.slug]
  return L ? { ...a, title: L.title, points: L.points, paras: L.paras, sections: L.sections } : a
}))
const currentArticle = computed(() => articlesView.value.find((a) => a.slug === articleSlug.value) || null)
const articleTitle = (a) => (articleI18n.value[a.slug] ? a.title : (locale.value === 'zh' ? a.titleZh : a.title))
function openNews() {
  view.value = 'news'
  currentPageLabel.value = 'news'; trackView('news')
  syncTitle()
  window.scrollTo({ top: 0 })
  if (window.location.pathname !== '/news') history.pushState(null, '', '/news')
}
function openArticle(slug) {
  articleSlug.value = slug
  view.value = 'article'
  currentPageLabel.value = 'news'; trackView('news')
  const a = articlesList.value.find((x) => x.slug === slug)
  if (a) syncTitle()
  window.scrollTo({ top: 0 })
  const path = '/news/' + slug
  if (window.location.pathname !== path) history.pushState(null, '', path)
}
const categories = ref([])
const products = ref([])
const productsPage = ref(1)
const productsTotal = ref(0)
const PRODUCTS_PER_PAGE = 20
const productsPages = computed(() => Math.max(1, Math.ceil(productsTotal.value / PRODUCTS_PER_PAGE)))
const keywords = ref([])
const brands = ref(demoBrands())
const demoMode = ref(false)
const loading = ref(true)
const query = ref('')
const searchedQuery = ref('')
const activeCategory = ref('')
const activeBrand = ref('')
// Set when a brand nav item (link #brand/<id>) opened the catalogue:
// resultsTitle shows the nav item's own name (e.g. 美诗彩专区).
const brandSectionNames = ref(null)
const selected = ref(null)
// Detail page renders as 面议 when the product is negotiable OR the
// admin's global price switch (showPrices) is off.
const selectedNegotiable = computed(() => showAsNegotiable(selected.value))
// ---- Detail-page spec groups ----
// The API's specs map carries far more than the old flat table showed
// well: a free-form "Customization options" blob mixing duplicated
// basics with the real application/construction/attention notes and
// the OEM min-order lines, and a "Packaging and delivery" blob with
// quantity-tiered lead times. buildSpecGroups() routes every key into
// a display group, parses those two blobs into readable rows (never
// dumps them raw), hides noise rows (MF / EINECS-style entries whose
// value is just "NO", the tag field, empty values) and never shows a
// "Free" sample line — samples are quoted on request (site rule).
// Unknown keys fall through to the basic group, so any of the 428
// products' spec combinations renders without blanks or errors.
function specNormKey(k) {
  return String(k ?? '').trim().toLowerCase().replace(/\s+/g, ' ').replace(/[:：]+$/, '').trim()
}
function specVal(v) {
  if (v === null || v === undefined) return ''
  if (typeof v === 'object') return String(tx(v) ?? '').trim()
  return String(v).trim()
}
const SPEC_HIDDEN_KEYS = new Set(['mf', 'einecs no.', 'einecs no', 'tag'])
const SPEC_NO_VALUES = new Set(['', 'no', 'n/a', 'na', 'none', '-', '—'])
const SPEC_BASIC_ORDER = ['model number', 'brand name', 'brand', 'type', 'color', 'colour', 'size', 'weight', 'main raw material', 'state', 'shelf life', 'place of origin', 'origin']
function parseCustomizationBlob(text) {
  const out = { customs: [], appMethod: '', construction: '', attention: '', mixRatio: '', packing: '' }
  for (const seg of String(text).split(';')) {
    const s = seg.trim()
    if (!s) continue
    // "Customized logo (+ from /Min. order: 100 liters)" — test before
    // the label:value split, its inner colon would corrupt the label.
    if (/customi[sz]|graphic/i.test(s) && /min\.?\s*order/i.test(s)) {
      const name = s.split('(')[0].trim()
      const mo = s.match(/min\.?\s*order\s*:\s*([^)]+)\)?\s*$/i)
      if (name) out.customs.push({ name, minOrder: mo ? mo[1].trim() : '' })
      continue
    }
    const m = s.match(/^([^:]{2,40}):\s*(.+)$/)
    if (!m) continue
    const label = m[1].trim().toLowerCase().replace(/\s+/g, ' ')
    const val = m[2].trim()
    if (label === 'application method') out.appMethod = val
    else if (label === 'construction methods' || label === 'construction method') out.construction = val
    else if (label === 'attention') out.attention = val
    else if (label === 'mixing ratio' || label === 'mix ratio') out.mixRatio = val
    else if (label === 'packing' || label === 'packaging') out.packing = val
    // Remaining segments duplicate top-level keys (Brand Name, Color,
    // Type, …) — intentionally dropped, the originals render already.
  }
  return out
}
function parseLeadTimeTiers(text) {
  // Tier lists use commas both as separators and as thousand marks
  // ("501 - 1,000"), so protect digit-group commas before splitting.
  const splitList = (s) => s.replace(/(\d),(\d{3})(?!\d)/g, '$1\u0001$2').split(',').map((x) => x.replace(/\u0001/g, ',').trim()).filter(Boolean)
  let qty = null, lead = null
  for (const seg of String(text).split(';')) {
    const m = seg.trim().match(/^([^:]+):\s*(.+)$/)
    if (!m) continue
    const label = m[1].trim().toLowerCase()
    if (label.startsWith('quantity')) qty = splitList(m[2])
    else if (label.startsWith('lead time')) lead = splitList(m[2])
  }
  if (qty && lead && qty.length === lead.length && qty.length >= 2) {
    return qty.map((q, i) => ({ qty: q, time: lead[i] }))
  }
  return null
}
function buildSpecGroups(specs) {
  if (!specs || typeof specs !== 'object') return []
  const basic = [], mixing = [], packing = [], custom = []
  let ratio = '', ratioLabel = ''
  const entries = Object.entries(specs)
  const hasPackingKey = entries.some(([k]) => ['packing', 'packaging', 'standard packaging', 'package'].includes(specNormKey(k)))
  const sortBasic = (rows) => rows.sort((a, b) => {
    const ia = SPEC_BASIC_ORDER.indexOf(a.norm), ib = SPEC_BASIC_ORDER.indexOf(b.norm)
    return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib) || a.seq - b.seq
  })
  entries.forEach(([rawKey, rawVal], seq) => {
    const norm = specNormKey(rawKey)
    const value = specVal(rawVal)
    if (SPEC_HIDDEN_KEYS.has(norm)) return
    if (SPEC_NO_VALUES.has(value.toLowerCase())) return
    if (norm === 'customization options' || norm === 'customisation options') {
      const p = parseCustomizationBlob(value)
      for (const c of p.customs) custom.push({ label: tx(c.name), value: c.minOrder ? `Min. order: ${tx(c.minOrder)}` : '', seq })
      if (p.appMethod) mixing.push({ label: specKeyLabel('Application Method'), value: tx(p.appMethod), seq })
      if (p.construction) mixing.push({ label: specKeyLabel('Construction methods'), value: tx(p.construction), seq })
      if (p.attention) mixing.push({ label: specKeyLabel('Attention'), value: tx(p.attention), seq })
      if (p.mixRatio && !ratio) { ratio = tx(p.mixRatio); ratioLabel = specKeyLabel('Mixing ratio') }
      if (p.packing && !hasPackingKey) packing.push({ label: specKeyLabel('Packing'), value: tx(p.packing), seq })
      return
    }
    if (norm === 'packaging and delivery') {
      const tiers = parseLeadTimeTiers(value)
      if (tiers) {
        const text = tiers.map(({ qty: q, time }) => `${q}: ${/^\d+$/.test(time) ? `${time} ${t('daysUnit')}` : tx(time)}`).join(' · ')
        packing.push({ label: specKeyLabel('Lead time'), value: text, seq })
      } else {
        packing.push({ label: specKeyLabel(rawKey), value: tx(value), seq })
      }
      return
    }
    if (norm === 'mixing ratio' || norm === 'mix ratio' || norm === 'dilution ratio' || norm === 'dilution') {
      if (!ratio) { ratio = tx(value); ratioLabel = specKeyLabel(rawKey) }
      return
    }
    if (norm === 'packing' || norm === 'packaging' || norm === 'standard packaging' || norm === 'package' || norm === 'delivery time') {
      packing.push({ label: specKeyLabel(rawKey), value: tx(value), seq })
      return
    }
    if (norm === 'service') {
      custom.push({ label: specKeyLabel(rawKey), value: tx(value.replace(/\\+/g, '/')), seq })
      return
    }
    if (norm === 'sample') {
      // Never render the raw value ("Free") — samples are on request.
      basic.push({ label: specKeyLabel(rawKey), value: t('sampleOnRequest'), norm, seq })
      return
    }
    basic.push({ label: specKeyLabel(rawKey), value: tx(value), norm, seq })
  })
  sortBasic(basic)
  const groups = []
  if (basic.length) groups.push({ id: 'basic', titleKey: 'specGroupBasic', rows: basic })
  if (ratio || mixing.length) groups.push({ id: 'mixing', titleKey: 'specGroupMixing', ratio, ratioLabel, rows: mixing })
  if (packing.length) groups.push({ id: 'packing', titleKey: 'specGroupPacking', rows: packing })
  if (custom.length) groups.push({ id: 'custom', titleKey: 'specGroupCustom', rows: custom })
  return groups
}
const specGroups = computed(() => buildSpecGroups(selected.value?.specs))
const expandedCategoryIds = ref(new Set())
const navigationCategories = computed(() => {
  const result = []
  const walk = (parentId) => {
    for (const c of categories.value.filter(row => String(row.parentId || '') === parentId)) {
      result.push({ ...c, hasChildren: categories.value.some(row => String(row.parentId || '') === String(c.id)) })
      if (expandedCategoryIds.value.has(String(c.id))) walk(String(c.id))
    }
  }
  walk('')
  return result
})
const cart = ref([])
const cartOpen = ref(false)
const rfqProduct = ref('')
// RFQ form lives in a global modal (no in-flow section any more);
// rfqNonce remounts the panel per open so its form/done state resets
// and the product prefill applies afresh.
const rfqOpen = ref(false)
const rfqNonce = ref(0)
// Contact-details modal: the default target of the hero cards'
// "talk to sales" buttons (see onSalesBtn / siteConfig.salesBtnAction).
const contactOpen = ref(false)
const wxCopied = ref(false)
const toast = ref('')
// Label of the page the visitor is currently on, for the statistics
// beacon: heartbeats report it, trackView updates it at each stop.
const currentPageLabel = ref('home')

// A configured logo doubles as the browser tab favicon; an empty logo
// leaves the built-in favicon untouched.
watch(() => siteConfig.logo, (logo) => {
  if (!logo) return
  let link = document.querySelector('link[rel="icon"]')
  if (!link) {
    link = document.createElement('link')
    link.rel = 'icon'
    document.head.appendChild(link)
  }
  link.href = logo
}, { immediate: true })

const langOpen = ref(false)
const currentLang = computed(() => LANGS.find((l) => l.code === locale.value) || LANGS[0])
// Pager arrows (round 3): the glyphs are chosen in the template by layout
// direction — in RTL the previous-page button shows › and next shows ‹.
// (The old flip-rtl transform never worked on these buttons: they are the
// only arrows carrying flip-rtl on the <button> element itself instead of
// an inner span, and as flex items of .formula-pager their display is
// blockified, so the inline-block transform path that flips the span
// arrows never applied to the glyph.) Click handlers are unchanged.
const isRTL = computed(() => locale.value === 'ar')
const pagerPrevGlyph = computed(() => (isRTL.value ? '›' : '‹'))
const pagerNextGlyph = computed(() => (isRTL.value ? '‹' : '›'))
// Soft link: changing the language also brings its default currency
// along (see LANG_CURRENCY in utils/currency.js). The currency pill
// stays independently clickable afterwards — a manual pickCurrency is
// honoured until the next language change. Demo mode has no currency
// switcher, so the link is skipped there.
function pickLang(code) {
  setLocale(code)
  if (!demoMode.value) {
    const linked = currencyForLocale(code)
    if (linked) setDisplay(linked)
  }
  langOpen.value = false
}

const curOpen = ref(false)
function pickCurrency(code) { setDisplay(code); curOpen.value = false }

const cartCount = computed(() => cart.value.reduce((s, i) => s + i.qty, 0))
const meta = computed(() => THEMES[theme.value])
// Hero copy comes only from the admin site config — there is no theme
// default fallback: an empty field hides that line on the storefront.
// Per-language maps win over the legacy single-language fields
// (localizedConfig: I18n[lang] → I18n.en → I18n.zh → legacy → '').
const heroTitle = computed(() => localizedConfig(siteConfig.heroTitleI18n, siteConfig.heroTitle))
const heroSub = computed(() => localizedConfig(siteConfig.heroSubtitleI18n, siteConfig.heroSubtitle))
const heroEyebrow = computed(() => localizedConfig(siteConfig.heroEyebrowI18n, siteConfig.heroEyebrow))
// Homepage redesign A: WhatsApp deep link shared by the A hero and the
// closing CTA band (same construction as the intro section's button).
const haWaLink = computed(() => siteConfig.whatsapp ? 'https://wa.me/' + siteConfig.whatsapp.replace(/\D/g, '') : '')
// Top-bar announcement: same I18n-first resolution; the built-in
// i18n announcement remains the theme default when nothing is set.
const announcementText = computed(() => localizedConfig(siteConfig.announcementI18n, siteConfig.announcement) || t('announcement'))
// Hero side column: the contact card (showContact, default on — contact
// details only, no dealer wording), falling back to the dealer card only
// when the contact card is off and the dealer card is on. (The RFQ form
// used to sit here for theme G; it is a global modal now.) The column
// exists only when one of them is enabled, so hiding them all leaves
// no empty grid track.
const heroSideVisible = computed(() => siteConfig.showContact || siteConfig.showDealer)
// Top navigation: admin-configured navItems win; empty = i18n defaults
// (label-only items with no click action).
const zones = computed(() => navigationItems(siteConfig,t))

// Nav click dispatch. Items saved by the current admin carry an explicit
// type; older items have none, so infer from link — http(s) → external,
// #… → anchor, anything else (or empty) → no action, as before.
function navType(item) {
  const type = String(item.type || '')
  if (type === 'category' || type === 'anchor' || type === 'external' || type === 'page') return type
  const link = String(item.link || '')
  if (/^https?:\/\//i.test(link)) return 'external'
  if (link.startsWith('#page/')) return 'page'
  if (link.startsWith('#')) return 'anchor'
  return ''
}
function scrollToAnchor(id) {
  // Same deferred scrollIntoView pattern as requestQuote: the home view
  // may need one render pass first when coming from the detail view.
  // A missing element (e.g. the dealer card is switched off) is a no-op.
  setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 60)
}
async function onNav(item) {
  trackClick(`导航:${item.label}`)
  const type = navType(item)
  if (type === 'page') {
    const slug = pageSlugFromLink(item.link) || pageSlugFromLink(item.pageSlug)
    if (slug) { openCustomPage(slug); return }
  }
  clearPageHash()
  if (type === 'category') {
    await pickCategory(String(item.categoryId || ''))
    scrollToAnchor('catalogue')
  } else if (type === 'anchor') {
    // The formula library and company profile are app views, reachable
    // from admin-configured nav items via the #formula / #profile links.
    if (item.link === '#formula') { openFormula(); return }
    if (item.link === '#profile') { openProfile(); return }
    if (item.link === '#videos') { openVideos(); return }
    if (String(item.link || '').startsWith('#brand/')) { await openBrandSection(item); return }
    if (item.link === '#tds') { openDocs('tds'); return }
    if (item.link === '#sds') { openDocs('sds'); return }
    if (item.link === '#message') { openMessage(); return }
    if (item.link === '#news') { openNews(); return }
    // The RFQ form is a modal now, not a page section: #rfq opens it
    // from whatever view the visitor is on.
    if (item.link === '#rfq') { openRfqModal(); return }
    const id = String(item.link || '').replace(/^#/, '')
    if (!id) return
    view.value = 'home'
    scrollToAnchor(id)
  } else if (type === 'external') {
    if (item.link) window.open(item.link, '_blank', 'noopener')
  }
}

// Header search-box placeholder: the admin-configured {lang: text} map
// wins (tx fallback chain: current language, then English, then the
// first filled language); unset languages fall back to the built-in
// i18n copy, so an untouched config behaves exactly as before.
const searchPlaceholder = computed(() => tx(siteConfig.searchPlaceholder) || t('searchPh'))

// ---- Footer (admin-configured; built-in copy as fallback) ----
// Blurb / note / copyright and the link columns come from the site
// config's footer fields; anything unset falls back to the copy that
// used to be hardcoded in the template, so the footer is never blank.
const footerBlurbText = computed(() => tx(siteConfig.footerBlurb) || t('footerAbout'))
const footerNoteText = computed(() => tx(siteConfig.footerNote) || t('noteText'))
const footerCopyrightText = computed(() => {
  const raw = tx(siteConfig.footerCopyright)
  return raw ? raw.split('{year}').join(String(new Date().getFullYear())) : t('copyright', { theme: meta.value.label })
})
// A category link saved without a categoryId (the seeded defaults) is
// matched by any of its labels against the live category names (full
// path or leaf segment); no match = plain text.
function matchFooterCategory(labels) {
  const wanted = Object.values(labels || {}).map((v) => String(v || '').trim()).filter(Boolean)
  if (!wanted.length) return ''
  for (const c of categories.value) {
    const name = tx(c.name)
    if (wanted.includes(name) || wanted.includes(leafName(name))) return String(c.id)
  }
  return ''
}
// Build the nav-shaped dispatch item for a footer link, or null when
// the link is text-only (type '' or an unresolvable target).
function footerNavItem(link) {
  const type = String(link.type || '')
  const label = tx(link.labels)
  if (type === 'category') {
    const id = String(link.categoryId || '') || matchFooterCategory(link.labels)
    return id ? { label, type: 'category', categoryId: id } : null
  }
  if (type === 'anchor' && link.link) return { label, type: 'anchor', link: String(link.link) }
  if (type === 'page' && link.link) return { label, type: 'page', link: String(link.link) }
  if (type === 'external' && link.link) return { label, type: 'external', link: String(link.link) }
  return null
}
const footerCols = computed(() => (siteConfig.footerColumns || [])
  .map((c) => ({
    title: tx(c.title),
    links: (c.links || [])
      .map((l) => ({ label: tx(l.labels), item: footerNavItem(l) }))
      // With the RFQ kill-switch off, footer links into the quote
      // form (#rfq anchors) disappear with every other quote entry.
      .filter((l) => l.label && (siteConfig.showRfq || !(l.item && l.item.type === 'anchor' && l.item.link === '#rfq')))
  }))
  .filter((c) => c.title || c.links.length))

// Real category names are full paths ("汽车油漆 / 1K银粉色母系列 / 1K银粉色母系列");
// compact UI spots show only the leaf segment.
function leafName(name) {
  const parts = String(name || '').split('/').map((s) => s.trim()).filter(Boolean)
  return parts.length ? parts[parts.length - 1] : String(name || '')
}
const resultsTitle = computed(() => {
  if (searchedQuery.value) return t('searchResults', { q: searchedQuery.value })
  if (brandSectionNames.value && activeBrand.value) return tx(brandSectionNames.value) || t('featured')
  if (activeCategory.value) {
    const c = categories.value.find((x) => String(x.id) === activeCategory.value)
    return c ? tx(c.name) : t('categoryTitle')
  }
  return t('featured')
})

function noteDemo(d) { if (d) demoMode.value = true }
function showToast(msg) { toast.value = msg; setTimeout(() => { toast.value = '' }, 2200) }

let productsRequest = 0
async function loadProducts() {
  const request = ++productsRequest
  loading.value = true
  const { items, total, demo, error } = await fetchProducts({ keyword: query.value, categoryId: activeCategory.value, brandId: activeBrand.value, page: productsPage.value, limit: PRODUCTS_PER_PAGE })
  if (request !== productsRequest) return
  if (error) showToast('商品加载失败，请稍后重试')
  products.value = items
  if (typeof total === 'number') productsTotal.value = total
  noteDemo(demo)
  loading.value = false
}

// Filter changes (search / category / brand) restart at page 1.
async function reloadProducts() {
  productsPage.value = 1
  await loadProducts()
}

async function goProductsPage(n) {
  const target = Math.min(Math.max(1, n), productsPages.value)
  if (target === productsPage.value) return
  productsPage.value = target
  await loadProducts()
  document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

async function loadBrands() {
  const categoryId = activeCategory.value
  const lang = locale.value
  const { items } = await fetchBrands({ categoryId })
  if (categoryId !== activeCategory.value || lang !== locale.value) return
  brands.value = items
  if (!items.some((b) => String(b.id) === activeBrand.value)) activeBrand.value = ''
}

async function onSearch() {
  const q = query.value.trim()
  if (q) trackClick(`搜索:${q}`)
  brandSectionNames.value = null
  view.value = 'home'; searchedQuery.value = q; activeBrand.value = ''; await reloadProducts()
  currentPageLabel.value = 'catalogue'; trackView('catalogue')
}
async function pickCategory(id, toggleBranch = false) {
  const expanded = new Set(expandedCategoryIds.value)
  const wasExpanded = expanded.has(id)
  const visited = new Set()
  let ancestorId = id
  while (ancestorId && !visited.has(ancestorId)) {
    visited.add(ancestorId)
    expanded.add(ancestorId)
    ancestorId = String(categories.value.find(c => String(c.id) === ancestorId)?.parentId || '')
  }
  if (!id) expanded.clear()
  else if (toggleBranch && wasExpanded) expanded.delete(id)
  expandedCategoryIds.value = expanded
  const cat = categories.value.find((c) => String(c.id) === id)
  trackClick(`分类:${id ? (cat ? leafName(tx(cat.name)) : id) : '全部'}`)
  activeCategory.value = id
  brandSectionNames.value = null
  query.value = ''
  searchedQuery.value = ''
  activeBrand.value = ''
  view.value = 'home'
  await Promise.all([reloadProducts(), loadBrands()])
  currentPageLabel.value = 'catalogue'; trackView('catalogue')
}
// A brand nav item (link #brand/<id>, e.g. 美诗彩专区) opens the
// catalogue filtered to that brand, titled with the nav item's name.
async function openBrandSection(item) {
  const brandId = String(item.link || '').replace('#brand/', '')
  view.value = 'home'
  activeCategory.value = ''
  searchedQuery.value = ''
  query.value = ''
  brandSectionNames.value = item.names || null
  activeBrand.value = brandId
  productsPage.value = 1
  expandedCategoryIds.value = new Set()
  await Promise.all([loadProducts(), loadBrands()])
  currentPageLabel.value = 'catalogue'; trackView('catalogue')
  scrollToAnchor('catalogue')
}

// Brand chip toggle: clicking the selected brand (or the "all" chip) clears it.
async function pickBrand(id) {
  brandSectionNames.value = null
  const brand = brands.value.find((b) => String(b.id) === id)
  trackClick(`品牌:${brand ? brand.name : '全部'}`)
  activeBrand.value = activeBrand.value === id ? '' : id; await reloadProducts()
}

async function openProduct(p) {
  const name = tx(p.name)
  trackClick(`点商品:${name}`)
  const { item, demo } = await fetchProductDetail(p.id)
  if (!item) { showToast('商品详情加载失败，请稍后重试'); return }
  selected.value = { ...p, ...item, specs: { ...(p.specs || {}), ...(item.specs || {}) } }
  noteDemo(demo)
  view.value = 'detail'
  currentPageLabel.value = `detail:${name}`; trackView(currentPageLabel.value)
  window.scrollTo({ top: 0 })
}

// ---- Paint formula library + company profile ----
// Data comes only from /api/formula/*; with the backend down the page
// shows its empty state (no demo colours are invented).
const formulaBrands = ref([])
const formulaModels = ref([])
const fBrand = ref('')
const fModel = ref('')
const fKeyword = ref('')
const formulaRows = ref([])
const formulaTotal = ref(0)
const formulaPage = ref(1)
const FORMULA_PAGE_SIZE = 15
const formulaLoading = ref(false)
const formulaSearched = ref(false)
const formulaDetail = ref(null)
const recipeGrams = ref(1000)
const formulaPages = computed(() => Math.max(1, Math.ceil(formulaTotal.value / FORMULA_PAGE_SIZE)))

let formulaSearchRequest = 0
let formulaModelsRequest = 0
let formulaDetailRequest = 0
async function loadFormulaModels() {
  const request = ++formulaModelsRequest
  const lang = locale.value
  if (!fBrand.value) { formulaModels.value = []; fModel.value = ''; return }
  const { items } = await fetchFormulaModels(fBrand.value)
  if (request !== formulaModelsRequest || lang !== locale.value) return
  formulaModels.value = items
  if (!items.some((m) => m.id === fModel.value)) fModel.value = ''
}
async function runFormulaSearch(page = 1) {
  const request = ++formulaSearchRequest
  const lang = locale.value
  formulaLoading.value = true
  const { items, total } = await fetchFormulaSearch({
    brandId: fBrand.value, modelId: fModel.value, keyword: fKeyword.value.trim(),
    page, pageSize: FORMULA_PAGE_SIZE
  })
  if (request !== formulaSearchRequest || lang !== locale.value) return
  formulaRows.value = items
  formulaTotal.value = total
  formulaPage.value = page
  formulaSearched.value = true
  formulaLoading.value = false
}
async function onFormulaBrandChange() { fModel.value = ''; await loadFormulaModels() }
async function openFormula() {
  view.value = 'formula'
  formulaDetail.value = null
  currentPageLabel.value = 'formula'; trackView('formula')
  window.scrollTo({ top: 0 })
  if (!formulaBrands.value.length) {
    const [{ items }] = await Promise.all([fetchFormulaBrands(), loadFormulaModels()])
    formulaBrands.value = items
  }
  if (!formulaSearched.value) runFormulaSearch(1)
}
// Homepage redesign A: the formula band on the home view drives the
// same formula state as the formula page — submitting it lands on the
// formula view with the search already run.
async function homeFormulaSearch() {
  fModel.value = ''
  await openFormula()
  await runFormulaSearch(1)
}
// Homepage redesign A: system cards jump to the matching catalogue
// category (matched on the raw category name in any language) and
// scroll the catalogue into view; without a match they only scroll.
function findCategoryId(keywords) {
  const text = (c) => (c.name && typeof c.name === 'object' ? Object.values(c.name).join(' ') : String(c.name || '')).toLowerCase()
  for (const kw of keywords) {
    const hit = categories.value.find((c) => text(c).includes(kw))
    if (hit) return String(hit.id)
  }
  return ''
}
async function goSystem(keywords) {
  const id = findCategoryId(keywords)
  if (id) await pickCategory(id)
  scrollToAnchor('catalogue')
}
async function openFormulaDetail(row) {
  const request = ++formulaDetailRequest
  const lang = locale.value
  trackClick(`配方:${row.colorNum || row.carColor}`)
  const { item } = await fetchFormulaDetail(row.id)
  if (request !== formulaDetailRequest || lang !== locale.value) return
  if (!item) { showToast(t('formulaEmpty')); return }
  formulaDetail.value = item
  recipeGrams.value = 1000
  currentPageLabel.value = `formula:${item.colorNum || item.carColor}`; trackView(currentPageLabel.value)
  window.scrollTo({ top: 0 })
}
function openProfile() {
  view.value = 'profile'
  currentPageLabel.value = 'profile'; trackView('profile')
  window.scrollTo({ top: 0 })
  loadProfileShowcase()
}
// ---- Video showcase (/videos) ----
// The 62 TikTok films are static files under /media/ (see
// data/videos.js); the view also answers to the /videos path so
// shared links and refreshes land on it — nginx falls back to
// index.html for unknown paths. The home view shows the top 12.
const homeVideos = VIDEOS.slice(0, 12)
const videosPage = ref(1)
const VIDEOS_PER_PAGE = 20
const videosPages = computed(() => Math.max(1, Math.ceil(VIDEOS.length / VIDEOS_PER_PAGE)))
const pagedVideos = computed(() => VIDEOS.slice((videosPage.value - 1) * VIDEOS_PER_PAGE, videosPage.value * VIDEOS_PER_PAGE))
// Media Library page: the 11 factory films downloaded from the quick-app
// shop lead the page as their own playable block (the custom-page API has
// no video field, so the block is keyed by the page slug in the template).
const LIBRARY_VIDEO_SRCS = [
  '/media/factory-gate.mp4', '/media/factory-exterior.mp4', '/media/mixing-tanks.mp4',
  '/media/warehouse-drums.mp4', '/media/filling-hardener.mp4', '/media/filling-clearcoat.mp4',
  '/media/filling-b400.mp4', '/media/mooncolor-warehouse.mp4', '/media/qimo-copper-pearl.mp4',
  '/media/stone-paint-cards.mp4', '/media/showroom-interior.mp4',
]
const libraryVideos = VIDEOS.filter((v) => LIBRARY_VIDEO_SRCS.includes(v.src))
function goVideosPage(n) {
  videosPage.value = Math.min(Math.max(1, n), videosPages.value)
  window.scrollTo({ top: 0 })
}
function openVideos() {
  videosPage.value = 1
  view.value = 'videos'
  currentPageLabel.value = 'videos'; trackView('videos')
  syncTitle()
  window.scrollTo({ top: 0 })
  if (window.location.pathname !== '/videos') history.pushState(null, '', '/videos')
}
// ---- Technical documents (/tds, /sds) ----
// Static PDF library (see data/docs.js); the views answer to the /tds
// and /sds paths like /videos does, so shared links and refreshes land
// on them.
async function openDocs(kind) {
  await ensureDocs()
  docsKind.value = kind
  view.value = 'docs'
  currentPageLabel.value = kind; trackView(kind)
  syncTitle()
  window.scrollTo({ top: 0 })
  const path = '/' + kind
  if (window.location.pathname !== path) history.pushState(null, '', path)
}
async function goHome() {
  view.value = 'home'
  if (['/videos', '/tds', '/sds', '/message', '/news'].includes(window.location.pathname) || window.location.pathname.startsWith('/news/')) history.pushState(null, '', '/')
  clearPageHash()
  // Landing on home must match what a refresh shows: clear any
  // catalogue filter (category / brand / search), restart paging and
  // reload, instead of keeping the previous filtered list.
  activeCategory.value = ''
  activeBrand.value = ''
  brandSectionNames.value = null
  searchedQuery.value = ''
  query.value = ''
  productsPage.value = 1
  expandedCategoryIds.value = new Set()
  await Promise.all([loadProducts(), loadBrands()])
  window.scrollTo({ top: 0 })
}
// ---- Custom pages (admin-authored standalone pages) ----
// A nav item of type 'page' carries its target as link '#page/<slug>';
// the view also opens on a matching location.hash, so shared links and
// refreshes land on the page. Content comes from /api/pages/:slug; a
// hidden or unknown slug (or an unreachable backend without a bundled
// sample) lands on the pageNotFound empty state.
const PAGE_SLUG_RE = /^[a-z0-9][a-z0-9-]{1,60}$/
function pageSlugFromLink(link) {
  const raw = String(link || '').trim()
  const slug = raw.startsWith('#page/') ? raw.slice(6) : raw.startsWith('page/') ? raw.slice(5) : raw
  return PAGE_SLUG_RE.test(slug) ? slug : ''
}
function pageSlugFromHash(hash) {
  const raw = String(hash || '')
  return raw.startsWith('#page/') ? pageSlugFromLink(raw) : ''
}
function clearPageHash() {
  if (pageSlugFromHash(window.location.hash)) {
    history.replaceState(null, '', window.location.pathname + window.location.search)
  }
}
const customPage = ref(null)
const customPageSlug = ref('')
const customPageLoading = ref(false)
let customPageRequest = 0
async function openCustomPage(slug) {
  if (!PAGE_SLUG_RE.test(String(slug || ''))) return
  const targetHash = `#page/${slug}`
  if (window.location.hash !== targetHash) history.replaceState(null, '', targetHash)
  view.value = 'page'
  customPageSlug.value = slug
  customPage.value = null
  pageGalleryPage.value = 1
  pageGalleryFolder.value = ''
  pageGalleryFolderTitle.value = ''
  customPageLoading.value = true
  currentPageLabel.value = `page:${slug}`; trackView(currentPageLabel.value)
  window.scrollTo({ top: 0 })
  const request = ++customPageRequest
  const { item, demo } = await fetchCustomPage(slug)
  if (request !== customPageRequest) return
  noteDemo(demo)
  customPage.value = item
  customPageLoading.value = false
}
// Sections that resolve to nothing in every language (and carry no
// image) are dropped, same rule as the profile page sections.
const customPageSections = computed(() => (customPage.value?.sections || [])
  .filter((s) => s && (tx(s.title) || sectionParas(s).length || sectionImage(s))))
// Custom-page gallery pagination: the Company Materials page carries
// 700+ photos, and rendering them all at once stalls the page (blank
// cards while the browser chews through the queue), so the grid shows
// one page of photos with the same pager as the videos view.
const PAGE_GALLERY_PER_PAGE = 24
const pageGalleryPage = ref(1)
// Category filter for the gallery: a section whose cover image lives
// in a folder with more photos in the page gallery (e.g. the Media
// Library's 白色系列 cover sits in /images/library/white/) acts as a
// category entry — clicking it narrows the gallery to that folder, so
// a section that says "40 photos" actually shows its 40 photos
// instead of one cover image above a 769-photo river.
const pageGalleryFolder = ref('')
const pageGalleryFolderTitle = ref('')
const pageGalleryAll = computed(() => (customPage.value?.gallery || []).filter((u) => typeof u === 'string' && u))
const pageGalleryItems = computed(() => (pageGalleryFolder.value
  ? pageGalleryAll.value.filter((u) => u.startsWith(pageGalleryFolder.value))
  : pageGalleryAll.value))
const pageGalleryPages = computed(() => Math.max(1, Math.ceil(pageGalleryItems.value.length / PAGE_GALLERY_PER_PAGE)))
const pagedPageGallery = computed(() => pageGalleryItems.value.slice((pageGalleryPage.value - 1) * PAGE_GALLERY_PER_PAGE, pageGalleryPage.value * PAGE_GALLERY_PER_PAGE))
function goPageGalleryPage(n) {
  pageGalleryPage.value = Math.min(Math.max(1, n), pageGalleryPages.value)
  document.getElementById('page-gallery-top')?.scrollIntoView({ block: 'start' })
}
function sectionGalleryFolder(s) {
  const cover = sectionImage(s)
  if (!cover) return ''
  const folder = cover.slice(0, cover.lastIndexOf('/') + 1)
  if (!folder || folder === '/') return ''
  return pageGalleryAll.value.filter((u) => u.startsWith(folder)).length > 1 ? folder : ''
}
function openSectionGallery(s) {
  const folder = sectionGalleryFolder(s)
  if (!folder) return
  pageGalleryFolder.value = folder
  pageGalleryFolderTitle.value = tx(s.title)
  pageGalleryPage.value = 1
  document.getElementById('page-gallery-top')?.scrollIntoView({ block: 'start' })
}
function clearSectionGallery() {
  pageGalleryFolder.value = ''
  pageGalleryFolderTitle.value = ''
  pageGalleryPage.value = 1
  document.getElementById('page-gallery-top')?.scrollIntoView({ block: 'start' })
}
// ---- Company profile (native page, prototype layout) ----
// profileContent is shape-guarded by the backend and normalised by
// mergeConfig; the filters here only drop unusable entries. Sections
// are matched to layout slots by title keywords — every stored
// language is searched, so a section keeps its slot whatever UI
// language the visitor picked; sections matched to no slot render in
// the two-column zone, so no stored content is ever lost. When no
// custom content exists at all, the profile view falls back to the
// storyTitle/storyText text version.
const profileGallery = computed(() => (siteConfig.profileContent?.gallery || []).filter((u) => typeof u === 'string' && u))
function sectionParas(s) {
  return String(tx(s?.body) || '').split(/\n+/).map((p) => p.trim()).filter(Boolean)
}
function sectionBullets(s) {
  return (s?.bullets || []).map((b) => tx(b)).filter(Boolean)
}
function sectionImage(s) {
  return typeof s?.image === 'string' && s.image ? s.image : ''
}
const customSections = computed(() => (siteConfig.profileContent?.sections || [])
  .filter((s) => s && (tx(s.title) || sectionParas(s).length || sectionBullets(s).length || sectionImage(s))))

// Banner: title/subtitle are {lang: text} maps and the image a plain
// URL. A missing banner title falls back to the story title, then to
// the page name, so the band is never blank.
const profileBanner = computed(() => {
  const b = siteConfig.profileContent?.banner
  const o = b && typeof b === 'object' && !Array.isArray(b) ? b : {}
  return {
    title: o.title && typeof o.title === 'object' && !Array.isArray(o.title) ? o.title : {},
    subtitle: o.subtitle && typeof o.subtitle === 'object' && !Array.isArray(o.subtitle) ? o.subtitle : {},
    image: typeof o.image === 'string' ? o.image : ''
  }
})
const bannerTitle = computed(() => tx(profileBanner.value.title) || siteConfig.storyTitle || t('companyProfile'))
const bannerSubtitle = computed(() => tx(profileBanner.value.subtitle))

// Section → layout-slot matching by title keywords. Order matters:
// "Technical Team & Support" contains "Support", so the tech matcher
// runs before the support one. There is deliberately no slot for the
// product-lineup section: the live category / featured blocks below
// replace it, and the section itself still renders via the
// unmatched-sections zone.
const SECTION_MATCHERS = [
  ['about', ['关于我们', 'about us', 'about']],
  ['tech', ['技术团队', 'technical', 'technology']],
  ['quality', ['质量', 'quality', 'certification']],
  ['factory', ['工厂', 'factory']],
  ['facts', ['企业概况', 'company facts', 'facts']],
  ['support', ['出口', 'support', 'service']]
]
function sectionRole(s) {
  const text = Object.values(s?.title || {}).filter((v) => typeof v === 'string').join(' ').toLowerCase()
  if (!text) return ''
  for (const [role, words] of SECTION_MATCHERS) {
    if (words.some((w) => text.includes(w))) return role
  }
  return ''
}
const profileBuckets = computed(() => {
  const list = customSections.value
  const assigned = new Map()
  for (const [role] of SECTION_MATCHERS) {
    const hit = list.find((s) => !assigned.has(s) && sectionRole(s) === role)
    if (hit) assigned.set(hit, role)
  }
  // About slot: the matched section, else the first unassigned one,
  // else simply the first section — the intro block never disappears.
  let about = list.find((s) => assigned.get(s) === 'about') || null
  if (!about) {
    about = list.find((s) => !assigned.has(s)) || list[0] || null
    if (about) assigned.set(about, 'about')
  }
  const get = (role) => list.find((s) => assigned.get(s) === role) || null
  return {
    about,
    support: get('support'),
    factory: get('factory'),
    facts: get('facts'),
    duo: [get('quality'), get('tech'), ...list.filter((s) => !assigned.has(s))].filter(Boolean)
  }
})
const aboutSection = computed(() => profileBuckets.value.about)
const supportSection = computed(() => profileBuckets.value.support)
const factorySection = computed(() => profileBuckets.value.factory)
const factsSection = computed(() => profileBuckets.value.facts)
const duoSections = computed(() => profileBuckets.value.duo)

// Testimonials / FAQs: entries that resolve to nothing in every
// language are dropped; both blocks render only when non-empty.
const profileTestimonials = computed(() => (siteConfig.profileContent?.testimonials || [])
  .filter((x) => x && tx(x.text)))
const profileFaqs = computed(() => (siteConfig.profileContent?.faqs || [])
  .filter((f) => f && tx(f.q)))
function faqParas(f) {
  return String(tx(f?.a) || '').split(/\n+/).map((p) => p.trim()).filter(Boolean)
}
const profileHasCustom = computed(() => customSections.value.length > 0 || profileGallery.value.length > 0
  || profileTestimonials.value.length > 0 || profileFaqs.value.length > 0
  || !!tx(profileBanner.value.title) || !!profileBanner.value.image)

// ---- Profile showcase: live catalogue linkage ----
// Category cards come from the real willis-* categories (card image =
// first product photo found in that category; a category with no
// photo anywhere is skipped), and the featured row is picked from the
// WILLIS brand by the prototype's model keywords, then filled from
// the rest of the brand pool. Loads lazily on the first profile
// visit; with no such data both blocks simply stay hidden.
// Prototype models for the featured row. Hardener / thinner are
// generic words (they match 100+ products via blurbs), so those two
// picks go straight to their dedicated willis categories instead of
// a keyword search.
const FEATURED_PICKS = [
  { kw: 'W990' },
  { kw: 'Hardener', categoryId: 'willis-hardener-curing-agent' },
  { kw: 'thinner', categoryId: 'willis-thinner' },
  { kw: '163A' },
  { kw: 'W-L97A' },
  { kw: 'W635' },
  { kw: '201' },
  { kw: '207' }
]
const willisCategories = computed(() => categories.value.filter((c) => String(c.id).startsWith('willis-')))
const profileCatImages = ref({})
const featuredProducts = ref([])
let showcaseRequested = false
function isWillisProduct(p) {
  return String(p?.brandId || '') === 'willis' || /willis/i.test(String(p?.brand || ''))
    || String(p?.categoryId || '').startsWith('willis-')
}
async function fillCategoryImages(cats) {
  const missing = (cats || []).filter((c) => !profileCatImages.value[String(c.id)])
  await Promise.all(missing.map(async (c) => {
    const { items } = await fetchProducts({ categoryId: String(c.id), limit: 48 })
    const hit = items.find((p) => p.image)
    if (hit) profileCatImages.value = { ...profileCatImages.value, [String(c.id)]: hit.image }
  }))
}
async function loadProfileShowcase() {
  if (showcaseRequested) return
  showcaseRequested = true
  const { items: pool } = await fetchProducts({ brandId: 'willis', limit: 48 })
  // One keyword search per prototype model; the backend matches
  // keywords against every stored language of a name, so the model
  // codes hit regardless of the visitor's UI language.
  const hits = await Promise.all(FEATURED_PICKS.map(async (pick) => {
    const { items } = pick.categoryId
      ? await fetchProducts({ categoryId: pick.categoryId, limit: 48 })
      : await fetchProducts({ keyword: pick.kw, limit: 48 })
    const willis = items.filter(isWillisProduct)
    // Prefer a name match: the backend also searches blurbs, so a
    // keyword can hit products that merely mention it in their copy
    // (every paint mentions "hardener"); the prototype models are the
    // ones carrying the code in their name.
    return willis.find((p) => String(p.name || '').toLowerCase().includes(pick.kw.toLowerCase())) || willis[0] || null
  }))
  const picked = []
  const seen = new Set()
  const pushUnique = (p) => { if (p && !seen.has(String(p.id))) { seen.add(String(p.id)); picked.push(p) } }
  hits.forEach(pushUnique)
  for (const p of pool) { if (picked.length >= 8) break; pushUnique(p) }
  featuredProducts.value = picked.slice(0, 8)
  // Category card images: brand pool + featured picks first, then a
  // per-category fetch for whatever is still missing a photo.
  const images = { ...profileCatImages.value }
  for (const p of [...pool, ...picked]) {
    const cid = String(p?.categoryId || '')
    if (cid && p.image && !images[cid]) images[cid] = p.image
  }
  profileCatImages.value = images
  await fillCategoryImages(willisCategories.value)
}
// Categories can land after the first profile visit (initial page
// load); top up any card images that are still missing then.
watch(willisCategories, (cats) => { if (view.value === 'profile') fillCategoryImages(cats) })
const willisCategoryCards = computed(() => willisCategories.value
  .map((c) => ({ ...c, image: profileCatImages.value[String(c.id)] || '' }))
  .filter((c) => c.image))
async function openProfileCategory(c) {
  await pickCategory(String(c.id))
  scrollToAnchor('catalogue')
}
// Recipe math for one colour number: share = dose / total dose of its
// lines; grams and running cumulative follow the visitor's total grams.
function recipeRows(lines) {
  const list = lines || []
  const total = list.reduce((s, l) => s + (Number(l.dose) || 0), 0)
  let acc = 0
  return list.map((l) => {
    const dose = Number(l.dose) || 0
    const grams = total > 0 ? (Number(recipeGrams.value) || 0) * dose / total : 0
    acc += grams
    return { ...l, share: total > 0 ? dose / total * 100 : 0, grams, cumulative: acc }
  })
}

function addToCart(p) {
  const found = cart.value.find((i) => String(i.id) === String(p.id))
  if (found) found.qty += 1
  else cart.value.push({ id: p.id, name: p.name, price: p.price, unit: p.unit, visual: p.visual, qty: 1 })
  showToast(t('added', { name: tx(p.name) }))
}
function removeFromCart(id) { cart.value = cart.value.filter((i) => String(i.id) !== String(id)) }
// Top-bar Help opens the online chat panel (ChatWidget listens for this).
function openHelpChat() { window.dispatchEvent(new Event('tj-open-chat')) }
// 免费获取报价 / 联系销售 entries open the RFQ modal (globally mounted, so
// it works from any view). showRfq stays the admin kill-switch: with it
// off, the entries are inert just like the old hidden section was.
function requestQuote(p) {
  trackClick('点联系销售/询价')
  rfqProduct.value = p ? tx(p.name) : ''
  openRfqModal()
}
function openRfqModal() {
  if (!siteConfig.showRfq) return
  contactOpen.value = false
  rfqNonce.value += 1
  rfqOpen.value = true
}
function closeRfqModal() { rfqOpen.value = false }
// Hero card "talk to sales" buttons dispatch on the admin-chosen
// behaviour (siteConfig.salesBtnAction): the contact-details modal
// by default, the quote form, or the online chat window. The other
// RFQ entries (nav / footer #rfq links, the catalogue button,
// product-scoped entries) keep going straight to the RFQ modal.
function onSalesBtn() {
  trackClick('点联系销售')
  const action = siteConfig.salesBtnAction
  if (action === 'rfq') { rfqProduct.value = ''; openRfqModal() }
  else if (action === 'chat') openHelpChat()
  else openContactModal()
}
function openContactModal() {
  rfqOpen.value = false
  wxCopied.value = false
  contactOpen.value = true
}
function closeContactModal() { contactOpen.value = false }
// WeChat has no web jump: a tap copies the ID (same pattern as the
// floating social panel); the ID itself stays visible either way.
async function copyWechatId() {
  wxCopied.value = false
  try {
    await navigator.clipboard.writeText(siteConfig.wechat)
    wxCopied.value = true
  } catch { /* clipboard unavailable; the ID is shown for manual copy */ }
}
// 询价 on a product (card / detail page): open the online chat with the
// product attached, instead of scrolling to the RFQ form. The ChatWidget
// owns the attachment state; it also persists locally so the widget
// still shows the product card when it mounts after this event.
function requestQuoteChat(p) {
  // showRfq is the master kill-switch for every quote entry, this
  // chat-bound one included (its buttons are hidden too — this guard
  // is the belt-and-braces half, same as openRfqModal's).
  if (!siteConfig.showRfq) return
  const snapshot = buildChatProduct(p)
  if (!snapshot) return
  trackClick('询价打开聊天')
  saveChatProduct(snapshot)
  window.dispatchEvent(new CustomEvent('tj-open-chat', { detail: { product: snapshot } }))
}

async function refreshCatalogue() {
  const lang = locale.value
  ++productsRequest
  loading.value = true
  const [cats, kws] = await Promise.all([fetchCategories(), fetchKeywords(), loadBrands()])
  if (lang !== locale.value) return
  categories.value = cats.items
  keywords.value = kws.items
  noteDemo(cats.demo || kws.demo)
  await loadProducts()
  // The profile showcase is fetched once per language too: its
  // product names are language-resolved server-side like the
  // catalogue's, so a language switch must refetch it instead of
  // leaving the profile page in the previous language.
  if (showcaseRequested) {
    showcaseRequested = false
    loadProfileShowcase()
  }
  if (view.value === 'detail' && selected.value) {
    const id = selected.value.id
    const { item } = await fetchProductDetail(id)
    if (lang === locale.value && selected.value?.id === id && item) selected.value = item
  }
}
async function refreshFormulaLanguage() {
  if (view.value !== 'formula') {
    formulaBrands.value = []
    formulaModels.value = []
    formulaRows.value = []
    formulaSearched.value = false
    formulaDetail.value = null
    // The home formula band keeps its brand list across language
    // switches: reload it in the new language instead of leaving the
    // band's select empty until the formula view is opened.
    const lang = locale.value
    fetchFormulaBrands().then(({ items }) => { if (lang === locale.value) formulaBrands.value = items })
    return
  }
  const lang = locale.value
  const detailId = formulaDetail.value?.id
  ++formulaDetailRequest
  const requests = [runFormulaSearch(formulaPage.value), loadFormulaModels()]
  requests.push(fetchFormulaBrands().then(({ items }) => {
    if (lang === locale.value) formulaBrands.value = items
  }))
  if (detailId) requests.push(fetchFormulaDetail(detailId).then(({ item }) => {
    if (lang === locale.value && formulaDetail.value?.id === detailId && item) formulaDetail.value = item
  }))
  await Promise.all(requests)
}
// Browser tab title follows the current view AND language (the
// per-view strings live in the i18n dictionary as title* keys);
// article / product / custom-page titles use their own localized
// names. Called from the view openers and re-run on view or
// language changes via the watcher below.
function syncTitle() {
  const v = view.value
  if (v === 'article' && currentArticle.value) document.title = articleTitle(currentArticle.value) + ' | Car Paint Factory'
  else if (v === 'news') document.title = t('titleNews')
  else if (v === 'message') document.title = t('titleMessage')
  else if (v === 'videos') document.title = t('titleVideos')
  else if (v === 'docs') document.title = docsKind.value === 'sds' ? t('titleSds') : t('titleTds')
  else if (v === 'formula') document.title = t('titleFormula')
  else if (v === 'profile') document.title = t('titleProfile')
  else if (v === 'detail' && selected.value) document.title = tx(selected.value.name) + ' | Car Paint Factory'
  else if (v === 'page' && customPage.value) document.title = (tx(customPage.value.titles) || t('titleHome')) + ' | Car Paint Factory'
  else if (v === 'home' && brandSectionNames.value) document.title = (tx(brandSectionNames.value) || t('titleHome'))
  else document.title = t('titleHome')
}
watch([view, locale, docsKind, articleSlug, selected, brandSectionNames, customPage], () => syncTitle())
watch(locale, () => { refreshCatalogue(); refreshFormulaLanguage() })
onMounted(async () => {
  // Visitor statistics: report this landing and start the heartbeat.
  // The beacon is fire-and-forget, so it runs in demo mode too.
  currentPageLabel.value = 'home'
  startTracking(() => currentPageLabel.value)
  trackView('home')
  // Start the TECH TALK chunk loading in the background (homepage tech
  // section + news views); first paint does not wait for it.
  ensureArticles()
  // Route FIRST, before any await: a slow or failing catalogue load
  // must never strand a deep link (/videos, /tds, /sds, #page/<slug>)
  // on the home view.
  const initialSlug = pageSlugFromHash(window.location.hash)
  if (initialSlug) openCustomPage(initialSlug)
  const onVideosPath = () => window.location.pathname.replace(/\/+$/, '') === '/videos'
  if (onVideosPath()) {
    view.value = 'videos'
    currentPageLabel.value = 'videos'; trackView('videos')
  }
  const onDocsPath = () => {
    const p = window.location.pathname.replace(/\/+$/, '')
    return p === '/tds' ? 'tds' : p === '/sds' ? 'sds' : ''
  }
  if (onDocsPath()) {
    docsKind.value = onDocsPath()
    view.value = 'docs'
    currentPageLabel.value = onDocsPath(); trackView(onDocsPath())
    ensureDocs()
  }
  loadArticleI18n(locale.value)
  const onMessagePath = () => window.location.pathname.replace(/\/+$/, '') === '/message'
  if (onMessagePath()) {
    view.value = 'message'
    currentPageLabel.value = 'message'; trackView('message')
    ensureMsg()
  }
  const newsSlugFromPath = () => {
    const m = window.location.pathname.replace(/\/+$/, '').match(/^\/news\/(.+)$/)
    return m ? m[1] : ''
  }
  const onNewsPath = () => window.location.pathname.replace(/\/+$/, '') === '/news' || !!newsSlugFromPath()
  if (onNewsPath()) {
    const s = newsSlugFromPath()
    if (s && articlesList.value.some((a) => a.slug === s)) { articleSlug.value = s; view.value = 'article' }
    else view.value = 'news'
    currentPageLabel.value = 'news'; trackView('news')
    // Articles load lazily: on a deep link to one article the slug check
    // above may run before the chunk arrives — re-check once it lands.
    if (s) ensureArticles().then(() => {
      if (view.value === 'news' && articlesList.value.some((a) => a.slug === s)) {
        articleSlug.value = s; view.value = 'article'
        const a = articlesList.value.find((x) => x.slug === s)
        if (a) syncTitle()
      }
    })
  }
  await refreshCatalogue()
  // Homepage redesign A: the home formula band needs the brand list
  // before the visitor ever opens the formula view.
  if (!formulaBrands.value.length) {
    const lang = locale.value
    fetchFormulaBrands().then(({ items }) => { if (lang === locale.value) formulaBrands.value = items })
  }
  if (!demoMode.value) initFx(siteConfig.baseCurrency, locale.value)
  window.addEventListener('popstate', () => {
    const dk = onDocsPath()
    if (onVideosPath() && view.value !== 'videos') {
      view.value = 'videos'
      currentPageLabel.value = 'videos'; trackView('videos')
    } else if (dk && (view.value !== 'docs' || docsKind.value !== dk)) {
      docsKind.value = dk
      view.value = 'docs'
      currentPageLabel.value = dk; trackView(dk)
      ensureDocs()
    } else if (!onVideosPath() && view.value === 'videos') {
      view.value = 'home'
    } else if (!dk && view.value === 'docs') {
      view.value = 'home'
    } else if (onMessagePath() && view.value !== 'message') {
      view.value = 'message'
      currentPageLabel.value = 'message'; trackView('message')
      ensureMsg()
    } else if (!onMessagePath() && view.value === 'message') {
      view.value = 'home'
    } else if (onNewsPath() && view.value !== 'news' && view.value !== 'article') {
      const s = newsSlugFromPath()
      if (s && articlesList.value.some((a) => a.slug === s)) { articleSlug.value = s; view.value = 'article' }
      else view.value = 'news'
      currentPageLabel.value = 'news'; trackView('news')
      if (s && view.value === 'news') ensureArticles().then(() => {
        if (view.value === 'news' && articlesList.value.some((a) => a.slug === s)) { articleSlug.value = s; view.value = 'article' }
      })
    } else if (!onNewsPath() && (view.value === 'news' || view.value === 'article')) {
      view.value = 'home'
    }
  })
  window.addEventListener('hashchange', () => {
    const slug = pageSlugFromHash(window.location.hash)
    if (slug && slug !== customPageSlug.value) openCustomPage(slug)
  })
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeRfqModal(); closeContactModal() } })
})
</script>

<template>
  <div id="top" class="site" :data-theme="theme">
    <!-- Top bar -->
    <div class="topbar">
      <div class="wrap topbar-in">
        <span class="topbar-left">{{ announcementText }}</span>
        <span class="topbar-right">
          <a v-if="siteConfig.showCart" href="#" @click.prevent>{{ t('orders') }}</a>
          <a href="#" @click.prevent="openHelpChat">{{ t('help') }}</a>
          <span class="lang-menu">
            <button type="button" class="lang-btn" aria-haspopup="listbox" :aria-expanded="langOpen" @click="langOpen = !langOpen; curOpen = false">
              {{ currentLang.label }}<span class="lang-caret">▾</span>
            </button>
            <span v-if="langOpen" class="lang-backdrop" @click="langOpen = false"></span>
            <span v-if="langOpen" class="lang-list" role="listbox">
              <button v-for="l in LANGS" :key="l.code" type="button" role="option" :aria-selected="l.code === locale"
                :class="{ active: l.code === locale }" @click="pickLang(l.code)">
                <span>{{ l.label }}</span><span v-if="l.code === locale" class="lang-check">✓</span>
              </button>
            </span>
          </span>
          <span v-if="!demoMode" class="lang-menu">
            <button type="button" class="lang-btn" aria-haspopup="listbox" :aria-expanded="curOpen" @click="curOpen = !curOpen; langOpen = false">
              {{ displayCode }}<span class="lang-caret">▾</span>
            </button>
            <span v-if="curOpen" class="lang-backdrop" @click="curOpen = false"></span>
            <span v-if="curOpen" class="lang-list tall" role="listbox">
              <button v-for="c in CURRENCIES" :key="c.code" type="button" role="option" :aria-selected="c.code === displayCode"
                :class="{ active: c.code === displayCode }" @click="pickCurrency(c.code)">
                <span>{{ c.code }} {{ c.symbol }}</span><span v-if="c.code === displayCode" class="lang-check">✓</span>
              </button>
            </span>
          </span>
          <span v-else class="topbar-cur">{{ siteConfig.currency }}</span>
        </span>
      </div>
    </div>

    <!-- Header -->
    <header class="header">
      <div class="wrap header-in">
        <a class="logo" href="/" @click.prevent="goHome"><img v-if="siteConfig.logo" class="logo-img" :src="siteConfig.logo" alt="TAOJIE" /><template v-else>TAOJIE<span class="logo-dot">.</span></template></a>
        <form class="search" @submit.prevent="onSearch">
          <input v-model="query" :placeholder="searchPlaceholder" />
          <button type="submit">{{ t('search') }}</button>
        </form>
        <button v-if="siteConfig.showCart" class="cart-btn" @click="cartOpen = true">{{ t('cart') }} <b>{{ cartCount }}</b></button>
      </div>
    </header>

    <!-- Zone nav -->
    <nav class="zones"><div class="wrap zones-in">
      <button v-for="(item, idx) in zones" :key="idx" @click="onNav(item)">{{ item.label }}</button>
      <button v-if="siteConfig.showRfq" class="zones-rfq" @click="requestQuote(null)">{{ t('rfqTitle') }}</button>
    </div></nav>

    <main v-if="view === 'home'">
      <!-- Hero — prototype A "can shelf" (approved design): the five
           system cans on a near-white shelf, product first. All copy
           comes from i18n ha* keys; the old config-driven hero, its
           category rail (now a bar above the catalogue) and its side
           cards are replaced by this block. -->
      <section class="ha-hero">
        <div class="wrap">
          <p class="ha-kicker">{{ t('haKicker') }}</p>
          <h1 dir="auto">{{ t('haTitle') }}</h1>
          <p class="ha-sub" dir="auto">{{ t('haSub') }}</p>
          <div class="ha-shelf">
            <figure><div class="ha-can"><img src="/images/home/can-clearcoat.jpg" :alt="t('haCanClear')" /></div><figcaption>{{ t('haCanClear') }}<small>{{ t('haCanClearSub') }}</small></figcaption></figure>
            <figure><div class="ha-can"><img src="/images/home/can-basecoat.gif" :alt="t('haCanBase')" /></div><figcaption>{{ t('haCanBase') }}<small>{{ t('haCanBaseSub') }}</small></figcaption></figure>
            <figure><div class="ha-can"><img src="/images/home/can-primer.jpg" :alt="t('haCanPrimer')" /></div><figcaption>{{ t('haCanPrimer') }}<small>{{ t('haCanPrimerSub') }}</small></figcaption></figure>
            <figure><div class="ha-can"><img src="/images/home/can-clearcoat.jpg" :alt="t('haCanHardener')" /></div><figcaption>{{ t('haCanHardener') }}<small>{{ t('haCanHardenerSub') }}</small></figcaption></figure>
            <figure><div class="ha-can"><img src="/images/home/can-thinner.jpg" :alt="t('haCanThinner')" /></div><figcaption>{{ t('haCanThinner') }}<small>{{ t('haCanThinnerSub') }}</small></figcaption></figure>
          </div>
          <div class="ha-shelfline"></div>
          <div class="ha-hero-cta">
            <a v-if="haWaLink" class="ha-btn ha-btn-red" :href="haWaLink" target="_blank" rel="noopener">{{ t('haCtaWhatsapp') }}</a>
            <button type="button" class="ha-btn ha-btn-outline" @click="scrollToAnchor('home-search')">{{ t('haCtaFormulas') }}</button>
          </div>
        </div>
      </section>

      <!-- Trust strip (prototype A): verifiable numbers only. -->
      <div class="ha-strip"><div class="wrap ha-strip-in">
        <div class="ha-facts"><span><b>428</b> {{ t('haFactProducts') }}</span><span><b>22,900+</b> {{ t('haFactFormulas') }}</span><span><b>12</b> {{ t('haFactLangs') }}</span><span><b>ISO</b> 9001 · 14001</span><span>{{ t('haFactExporting') }} <b>2017</b></span></div>
        <span class="ha-chip">{{ t('haSamplesChip') }}</span>
      </div></div>

      <!-- Product system cards (prototype A): jump to the matching
           catalogue category. -->
      <section class="ha-sec">
        <div class="wrap">
          <h2 class="ha-h2">{{ t('haSysTitle') }}</h2>
          <p class="ha-lead">{{ t('haSysLead') }}</p>
          <div class="ha-sysgrid">
            <article class="ha-syscard" @click="goSystem(['clear coat', 'clearcoat'])"><div class="ha-ph"><img src="/images/home/can-clearcoat.jpg" :alt="t('haCanClear')" loading="lazy" /></div><div class="ha-pb"><h3>{{ t('haCanClear') }}</h3><p>{{ t('haCardClearP') }}</p><div class="ha-tags"><span>{{ t('haTagRatio') }}</span><span>1L · 4L · 20L</span></div></div></article>
            <article class="ha-syscard" @click="goSystem(['basecoat', '1k car paint'])"><div class="ha-ph"><img src="/images/home/can-basecoat.gif" :alt="t('haCanBase')" loading="lazy" /></div><div class="ha-pb"><h3>{{ t('haCanBase') }}</h3><p>{{ t('haCardBaseP') }}</p><div class="ha-tags"><span>1K · 2K</span><span>{{ t('haTagColourMatched') }}</span></div></div></article>
            <article class="ha-syscard" @click="goSystem(['primer'])"><div class="ha-ph"><img src="/images/home/sys-primer.jpg" :alt="t('haCanPrimer')" loading="lazy" /></div><div class="ha-pb"><h3>{{ t('haCanPrimer') }}</h3><p>{{ t('haCardPrimerP') }}</p><div class="ha-tags"><span>Epoxy</span><span>{{ t('haTagFiller') }}</span></div></div></article>
            <article class="ha-syscard" @click="goSystem(['hardener', 'thinner'])"><div class="ha-ph"><img src="/images/home/sys-hardener.jpg" :alt="t('haCardHardT')" loading="lazy" /></div><div class="ha-pb"><h3>{{ t('haCardHardT') }}</h3><p>{{ t('haCardHardP') }}</p><div class="ha-tags"><span>{{ t('haCanHardenerSub') }}</span><span>1L · 4L</span></div></div></article>
          </div>
        </div>
      </section>

      <!-- Product grid -->
      <section id="catalogue" class="wrap catalogue">
          <aside class="rail rail-bar">
            <h2>{{ t('allCategories') }}</h2>
            <button :class="{ active: !activeCategory }" @click="pickCategory('')">{{ t('allProducts') }}</button>
            <button v-for="c in navigationCategories" :key="c.id" :class="{ active: activeCategory === String(c.id) }"
              :style="{ paddingLeft: (12 + (c.level - 1) * 14) + 'px' }" :title="c.pathName"
              :aria-expanded="c.hasChildren ? expandedCategoryIds.has(String(c.id)) : undefined" @click="pickCategory(String(c.id), true)">
              {{ tx(c.name) }} <span v-if="c.hasChildren" class="flip-rtl">{{ expandedCategoryIds.has(String(c.id)) ? '⌄' : '›' }}</span>
            </button>
          </aside>
        <div class="catalogue-head">
          <h2>{{ resultsTitle }}</h2>
          <span v-if="loading">{{ t('loading') }}</span>
          <span v-else>{{ t('productsCount', { n: productsTotal }) }}</span>
          <button v-if="siteConfig.showRfq" class="btn btn-primary btn-sm catalogue-rfq" @click="requestQuote(null)">{{ t('rfqTitle') }}</button>
        </div>
        <div v-if="brands.length" class="brands">
          <button type="button" :class="{ active: !activeBrand }" @click="pickBrand('')">{{ t('allProducts') }}</button>
          <button v-for="b in brands" :key="b.id" type="button" :class="{ active: activeBrand === String(b.id) }" @click="pickBrand(String(b.id))">{{ b.name }}</button>
        </div>
        <div v-if="!loading && !products.length" class="empty">{{ t('empty') }}</div>
        <div class="grid">
          <ProductCard v-for="p in products" :key="p.id" :product="p" :theme="theme"
            @open="openProduct" @add="addToCart" @quote="requestQuoteChat" />
        </div>
        <div v-if="productsPages > 1" class="formula-pager">
          <button class="btn btn-ghost btn-sm" :disabled="productsPage <= 1" @click="goProductsPage(productsPage - 1)">{{ pagerPrevGlyph }}</button>
          <span class="bidi-ltr">{{ productsPage }} / {{ productsPages }}</span>
          <button class="btn btn-ghost btn-sm" :disabled="productsPage >= productsPages" @click="goProductsPage(productsPage + 1)">{{ pagerNextGlyph }}</button>
        </div>
      </section>

      <!-- Formula search band (prototype A): drives the real formula
           state and lands on the formula view with results. -->
      <section class="ha-sec ha-search-sec" id="home-search">
        <div class="wrap">
          <div class="ha-searchband">
            <div>
              <h3>{{ t('haSearchTitle') }}</h3>
              <p>{{ t('haSearchText') }}</p>
            </div>
            <form class="ha-searchform" @submit.prevent="homeFormulaSearch">
              <select v-model="fBrand" :aria-label="t('haBrandPh')">
                <option value="">{{ t('haBrandPh') }} ▾</option>
                <option v-for="b in formulaBrands" :key="b.id" :value="b.id">{{ b.name }}</option>
              </select>
              <input v-model="fKeyword" type="text" :placeholder="t('haCodePh')" :aria-label="t('haCodePh')" />
              <button class="ha-btn ha-btn-dark" type="submit">{{ t('search') }}</button>
            </form>
          </div>
        </div>
      </section>

      <!-- Featured: owner introduction film — the most prominent slot
           on the home page, directly under the hero. -->
      <section class="wrap intro-feature">
        <div class="intro-media">
          <video src="/media/intro-ryan.mp4" poster="/media/posters/intro-ryan.jpg" controls playsinline preload="metadata"></video>
        </div>
        <div class="intro-copy">
          <p class="hero-eyebrow">{{ t('introEyebrow') }}</p>
          <h2>{{ t('introTitle') }}</h2>
          <p class="intro-text">{{ t('introText') }}</p>
          <ul class="intro-points">
            <li>{{ t('introPoint1') }}</li>
            <li>{{ t('introPoint2') }}</li>
            <li>{{ t('introPoint3') }}</li>
          </ul>
          <a v-if="siteConfig.whatsapp" class="btn btn-primary" :href="'https://wa.me/' + siteConfig.whatsapp.replace(/\D/g, '')" target="_blank" rel="noopener">{{ t('introBtn') }}</a>
        </div>
      </section>

      <!-- Video showcase: the most-watched dozen films; the full
           set lives on the /videos view. Posters only until a tap —
           nothing preloads over the 5 Mbps link. -->
      <section id="videos" class="wrap video-section">
        <div class="ha-videos-head">
          <div>
            <h2 class="ha-h2">{{ t('haVideosTitle') }}</h2>
            <p class="ha-lead ha-lead-inline">{{ t('haVideosLead') }}</p>
          </div>
          <button type="button" class="btn btn-ghost btn-sm" @click="openVideos">{{ t('viewAllVideos') }} <span class="flip-rtl">→</span></button>
        </div>
        <div class="video-grid">
          <VideoCard v-for="v in homeVideos" :key="v.rank" :video="v" />
        </div>
      </section>

      <!-- TECH TALK feature: the technical column is a signature
           of this site — big masthead, latest articles, right under
           the owner intro and before the catalogue. -->
      <section class="wrap home-tech">
        <div class="home-tech-head">
          <p class="hero-eyebrow">{{ newsStr.series }}</p>
          <h2 class="home-tech-title">{{ newsStr.title }}</h2>
          <p class="home-tech-sub">{{ newsStr.sub }}</p>
        </div>
        <div class="news-grid">
          <article v-for="a in articlesView.slice(0, 4)" :key="a.slug" class="news-card" @click="openArticle(a.slug)">
            <img :src="a.cover" :alt="articleTitle(a)" loading="lazy" />
            <div class="news-card-body">
              <span class="news-tag">{{ newsStr.series }} #{{ a.n }}</span>
              <h3>{{ articleTitle(a) }}</h3>
              <span class="news-read">{{ newsStr.read }} <span class="flip-rtl">→</span></span>
            </div>
          </article>
        </div>
        <div class="home-tech-more">
          <button type="button" class="btn btn-primary" @click="openNews">{{ techViewAll }} <span class="flip-rtl">→</span></button>
        </div>
      </section>

      <!-- Brand story (theme F) -->
      <section v-if="theme === 'f'" id="story" class="wrap story">
        <h2>{{ siteConfig.storyTitle || t('storyTitle') }}</h2>
        <p>{{ siteConfig.storyText || t('storyText') }}</p>
      </section>

      <!-- Closing CTA band (prototype A). -->
      <section class="ha-ctaband">
        <div class="wrap ha-cta-in">
          <div>
            <h2>{{ t('haCtaTitle') }}</h2>
            <p>{{ t('haCtaText') }}</p>
          </div>
          <a v-if="haWaLink" class="ha-btn ha-btn-red" :href="haWaLink" target="_blank" rel="noopener">WhatsApp&nbsp; {{ siteConfig.whatsapp }}</a>
        </div>
      </section>

    </main>

    <!-- Detail view -->
    <main v-else-if="view === 'detail' && selected" class="wrap detail">
      <button class="btn btn-ghost btn-sm" @click="view = 'home'">{{ t('back') }}</button>
      <div class="detail-grid">
        <div class="detail-media-col">
          <video v-for="url in selected.videos" :key="url" class="detail-video" :src="url" :poster="selected.image || undefined" controls preload="metadata"></video>
          <div v-for="(url,index) in (selected.images.length ? selected.images : [''])" :key="url || index" class="detail-media" :style="{ background: `linear-gradient(135deg, ${selected.visual[0]}, ${selected.visual[1]})` }">
            <img v-if="url" :src="url" :alt="selected.name + ' ' + (index + 1)" @error="$event.target.remove()" />
            <span v-else class="detail-glyph">{{ selected.visual[2] }}</span>
            <span class="card-spectrum"></span>
          </div>
        </div>
        <div class="detail-info">
          <p class="card-cat">{{ collapseCategoryPath(tx(selected.category)) }}</p>
          <p v-if="selected.tag" class="detail-tag-row"><span class="card-tag detail-tag">{{ selected.tag }}</span></p>
          <h1>{{ tx(selected.name) }}</h1>
          <p class="detail-price"><b v-if="selectedNegotiable" class="price-negotiable">{{ t('negotiable') }}</b>
            <template v-else>
              <b>{{ formatPrice(selected.price) }}</b>
              <s v-if="selected.otPrice > selected.price">{{ formatPrice(selected.otPrice) }}</s>
              <small v-if="selected.unit && String(selected.unit).trim() && String(selected.unit).trim() !== '无'">/ {{ tx(selected.unit) }}</small>
            </template></p>
          <p v-if="isConverted && !selectedNegotiable" class="fx-note">{{ t('fxNote', { base: baseCode }) }}</p>
          <p v-if="selected.sales" class="detail-sales">{{ t('sold', { n: selected.sales }) }}</p>
          <!-- Bug #4: negotiable goods have no price line to hang the unit
               on; show 单位 on its own line instead. -->
          <p v-if="selectedNegotiable && selected.unit && String(selected.unit).trim() && String(selected.unit).trim() !== '无'" class="detail-sales">{{ t('specUnit') }}: {{ tx(selected.unit) }}</p>
          <p v-if="selected.blurb" class="detail-blurb">{{ tx(selected.blurb) }}</p>

          <div v-if="selected.moq && !selectedNegotiable" class="detail-tiers">
            <h3>{{ t('tiersTitle') }}</h3>
            <p>{{ t('tiersText', { moq: selected.moq, unit: tx(selected.unit), moq5: selected.moq * 5, moq20: selected.moq * 20 }) }}</p>
          </div>

          <div v-if="specGroups.length" class="spec-groups">
            <section v-for="g in specGroups" :key="g.id" class="spec-group" :class="{ 'spec-group-mix': g.id === 'mixing' }">
              <h3 class="spec-group-title">{{ t(g.titleKey) }}</h3>
              <p v-if="g.ratio" class="spec-ratio"><span>{{ g.ratioLabel }}</span><b>{{ g.ratio }}</b></p>
              <table v-if="g.rows.length" class="spec-table">
                <tr v-for="(r, i) in g.rows" :key="i"><th>{{ r.label }}</th><td>{{ r.value }}</td></tr>
              </table>
            </section>
          </div>
          <p v-else class="detail-blurb">{{ t('tdsNote') }}</p>

          <div class="detail-docs">
            <button class="btn btn-ghost btn-sm" @click="openDocs('tds')">{{ t('viewTds') }}</button>
            <button class="btn btn-ghost btn-sm" @click="openDocs('sds')">{{ t('viewSds') }}</button>
          </div>

          <div v-if="siteConfig.showCart || siteConfig.showRfq" class="detail-actions" :class="{ 'actions-solo': !siteConfig.showCart }">
            <button v-if="siteConfig.showCart && !selectedNegotiable" class="btn btn-primary" @click="addToCart(selected)">{{ t('addToCart') }}</button>
            <button v-if="siteConfig.showRfq" class="btn btn-ghost" @click="requestQuoteChat(selected)">{{ t('requestQuote') }}</button>
          </div>
          <p class="trust" v-if="theme === 'b'">{{ t('trustText') }}</p>
        </div>
      </div>
    </main>

    <!-- Formula search view -->
    <main v-else-if="view === 'formula'" class="wrap formula-page">
      <template v-if="!formulaDetail">
        <h1 class="page-title">{{ t('formulaSearch') }}</h1>
        <form class="formula-bar" @submit.prevent="runFormulaSearch(1)">
          <label>{{ t('formulaBrand') }}
            <select v-model="fBrand" @change="onFormulaBrandChange">
              <option value="">{{ t('formulaAllBrands') }}</option>
              <option v-for="b in formulaBrands" :key="b.id" :value="b.id">{{ b.name }}</option>
            </select>
          </label>
          <label>{{ t('formulaModel') }}
            <select v-model="fModel">
              <option value="">{{ t('formulaAllModels') }}</option>
              <option v-for="m in formulaModels" :key="m.id" :value="m.id">{{ m.model }}</option>
            </select>
          </label>
          <input v-model="fKeyword" class="formula-kw" :placeholder="t('formulaKeywordPh')" />
          <button type="submit" class="btn btn-primary">{{ t('search') }}</button>
        </form>
        <p class="formula-count"><span v-if="formulaLoading">{{ t('loading') }}</span><span v-else>{{ t('formulaCount', { n: formulaTotal }) }}</span></p>
        <div v-if="!formulaLoading && formulaSearched && !formulaRows.length" class="empty">{{ t('formulaEmpty') }}</div>
        <table v-if="formulaRows.length" class="formula-table">
          <thead><tr><th></th><th>{{ t('colBrand') }}</th><th>{{ t('colModel') }}</th><th>{{ t('colColor') }}</th><th>{{ t('colCode') }}</th><th>{{ t('colUpdated') }}</th></tr></thead>
          <tbody>
            <tr v-for="row in formulaRows" :key="row.id" @click="openFormulaDetail(row)">
              <td><img v-if="row.carImage" class="formula-thumb" :src="row.carImage" alt="" @error="$event.target.remove()" /></td>
              <td>{{ row.brandName }}</td><td>{{ row.modelName }}</td><td>{{ row.carColor }}</td><td>{{ row.colorNum }}</td><td>{{ row.updateTime }}</td>
            </tr>
          </tbody>
        </table>
        <div v-if="formulaPages > 1" class="formula-pager">
          <button class="btn btn-ghost btn-sm" :disabled="formulaPage <= 1" @click="runFormulaSearch(formulaPage - 1)">{{ pagerPrevGlyph }}</button>
          <span class="bidi-ltr">{{ formulaPage }} / {{ formulaPages }}</span>
          <button class="btn btn-ghost btn-sm" :disabled="formulaPage >= formulaPages" @click="runFormulaSearch(formulaPage + 1)">{{ pagerNextGlyph }}</button>
        </div>
      </template>
      <template v-else>
        <button class="btn btn-ghost btn-sm" @click="formulaDetail = null">{{ t('back') }}</button>
        <h1 class="page-title">{{ formulaDetail.carColor }}</h1>
        <p class="formula-meta">{{ formulaDetail.brandName }} · {{ formulaDetail.modelName }} · {{ t('colCode') }}: {{ formulaDetail.colorNum }}<span v-if="formulaDetail.cardNum"> · {{ formulaDetail.cardNum }}</span></p>
        <img v-if="formulaDetail.carImage" class="formula-photo" :src="formulaDetail.carImage" alt="" @error="$event.target.remove()" />
        <div v-if="!formulaDetail.numbers.length" class="empty">{{ t('noFormula') }}</div>
        <section v-for="num in formulaDetail.numbers" :key="num.id" class="formula-num">
          <h3>{{ t('recipeTitle') }} · {{ num.name }} <small>{{ num.colorName }}</small></h3>
          <p v-if="num.labL !== null && num.labL !== undefined" class="formula-lab">{{ t('labLabel') }}: L {{ num.labL }} · a {{ num.labA }} · b {{ num.labB }}</p>
          <p v-if="!num.formula.length" class="formula-lab">{{ t('noFormula') }}</p>
          <template v-else>
            <label class="formula-grams">{{ t('gramsLabel') }} <input v-model.number="recipeGrams" type="number" min="0" step="any" /></label>
            <table class="formula-table">
              <thead><tr><th>{{ t('colToner') }}</th><th>{{ t('colShare') }}</th><th>{{ t('colGrams') }}</th><th>{{ t('colCumulative') }}</th></tr></thead>
              <tbody>
                <tr v-for="line in recipeRows(num.formula)" :key="line.id">
                  <td>{{ line.name || line.model }}<small v-if="line.name && line.model"> · {{ line.model }}</small></td>
                  <td>{{ line.share.toFixed(1) }}%</td>
                  <td>{{ line.grams.toFixed(1) }}</td>
                  <td>{{ line.cumulative.toFixed(1) }}</td>
                </tr>
              </tbody>
            </table>
          </template>
        </section>
      </template>
    </main>

    <!-- Company profile view: native page in the site's own theme,
         laid out after the approved prototype — full-width banner,
         live willis category + featured-product blocks, the
         admin-authored sections slotted by title (about split,
         services features, quality/tech duo, factory gallery),
         testimonials, FAQs, and a dark facts + contact band. -->
    <template v-else-if="view === 'profile' && profileHasCustom">
      <section class="profile-banner" :style="profileBanner.image ? { backgroundImage: `url(${profileBanner.image})` } : {}">
        <div class="profile-banner-shade">
          <div class="wrap profile-banner-in">
            <h1>{{ bannerTitle }}</h1>
            <p v-if="bannerSubtitle" class="profile-banner-sub">{{ bannerSubtitle }}</p>
            <div class="profile-banner-btns">
              <button type="button" class="btn btn-light" @click="scrollToAnchor('profile-categories')">{{ t('viewProducts') }}</button>
              <button type="button" class="btn btn-banner-ghost" @click="scrollToAnchor('profile-contact')">{{ t('contactUs') }}</button>
            </div>
          </div>
        </div>
      </section>
      <main class="wrap profile-page">
        <section v-if="willisCategoryCards.length" id="profile-categories" class="profile-block">
          <h2 class="profile-block-title">{{ t('productCategories') }}</h2>
          <div class="profile-cat-grid">
            <button v-for="c in willisCategoryCards" :key="c.id" type="button" class="profile-cat-card" @click="openProfileCategory(c)">
              <span class="profile-cat-media"><img :src="c.image" :alt="leafName(tx(c.name))" loading="lazy" @error="$event.target.remove()" /></span>
              <span class="profile-cat-name">{{ leafName(tx(c.name)) }}</span>
            </button>
          </div>
        </section>
        <section v-if="featuredProducts.length" class="profile-block">
          <h2 class="profile-block-title">{{ t('ourProducts') }}</h2>
          <div class="grid">
            <ProductCard v-for="p in featuredProducts" :key="p.id" :product="p" :theme="theme"
              @open="openProduct" @add="addToCart" @quote="requestQuoteChat" />
          </div>
        </section>
        <section v-if="aboutSection" class="profile-block profile-about" :class="{ 'no-img': !sectionImage(aboutSection) }">
          <div class="profile-about-text">
            <h2 v-if="tx(aboutSection.title)">{{ tx(aboutSection.title) }}</h2>
            <p v-for="(para, j) in sectionParas(aboutSection)" :key="j">{{ para }}</p>
            <ul v-if="sectionBullets(aboutSection).length">
              <li v-for="(b, j) in sectionBullets(aboutSection)" :key="j">{{ b }}</li>
            </ul>
          </div>
          <img v-if="sectionImage(aboutSection)" class="profile-about-img" :src="sectionImage(aboutSection)" :alt="tx(aboutSection.title) || t('companyProfile')" loading="lazy" />
        </section>
        <section v-if="supportSection" class="profile-block">
          <h2 v-if="tx(supportSection.title)" class="profile-block-title">{{ tx(supportSection.title) }}</h2>
          <p v-for="(para, j) in sectionParas(supportSection)" :key="j" class="profile-lead">{{ para }}</p>
          <img v-if="sectionImage(supportSection)" class="profile-section-img" :src="sectionImage(supportSection)" :alt="tx(supportSection.title) || t('companyProfile')" loading="lazy" />
          <div v-if="sectionBullets(supportSection).length" class="profile-features">
            <div v-for="(b, j) in sectionBullets(supportSection)" :key="j" class="profile-feature">
              <span class="profile-feature-ico" aria-hidden="true">{{ ['◎', '✦', '✓', '✚'][j % 4] }}</span>
              <span>{{ b }}</span>
            </div>
          </div>
        </section>
        <section v-if="duoSections.length" class="profile-block profile-duo">
          <div v-for="(s, i) in duoSections" :key="i" class="profile-duo-col">
            <h2 v-if="tx(s.title)">{{ tx(s.title) }}</h2>
            <img v-if="sectionImage(s)" class="profile-section-img" :src="sectionImage(s)" :alt="tx(s.title) || t('companyProfile')" loading="lazy" />
            <p v-for="(para, j) in sectionParas(s)" :key="j">{{ para }}</p>
            <ul v-if="sectionBullets(s).length">
              <li v-for="(b, j) in sectionBullets(s)" :key="j">{{ b }}</li>
            </ul>
          </div>
        </section>
        <section v-if="factorySection || profileGallery.length" class="profile-block">
          <h2 v-if="factorySection && tx(factorySection.title)" class="profile-block-title">{{ tx(factorySection.title) }}</h2>
          <template v-if="factorySection">
            <p v-for="(para, j) in sectionParas(factorySection)" :key="j" class="profile-lead">{{ para }}</p>
            <ul v-if="sectionBullets(factorySection).length">
              <li v-for="(b, j) in sectionBullets(factorySection)" :key="j">{{ b }}</li>
            </ul>
          </template>
          <div v-if="profileGallery.length" class="profile-factory-grid">
            <img v-for="(img, i) in profileGallery" :key="i" :src="img" :class="{ wide: i === 0 }" :alt="t('companyProfile')" loading="lazy" />
          </div>
        </section>
        <section v-if="profileTestimonials.length" class="profile-testimonials">
          <h2>{{ t('testimonials') }}</h2>
          <div class="testimonial-grid">
            <blockquote v-for="(x, i) in profileTestimonials" :key="i" class="testimonial-card">
              <p>{{ tx(x.text) }}</p>
              <cite v-if="x.name">— {{ x.name }}</cite>
            </blockquote>
          </div>
        </section>
        <section v-if="profileFaqs.length" class="profile-faqs">
          <h2>{{ t('faqs') }}</h2>
          <details v-for="(f, i) in profileFaqs" :key="i" class="faq-item">
            <summary>{{ tx(f.q) }}</summary>
            <p v-for="(para, j) in faqParas(f)" :key="j">{{ para }}</p>
          </details>
        </section>
        <section id="profile-contact" class="profile-contact-band">
          <div v-if="factsSection" class="profile-facts">
            <h2 v-if="tx(factsSection.title)">{{ tx(factsSection.title) }}</h2>
            <p v-for="(para, j) in sectionParas(factsSection)" :key="j" class="profile-facts-para">{{ para }}</p>
            <div v-if="sectionBullets(factsSection).length" class="profile-facts-row">
              <p v-for="(b, j) in sectionBullets(factsSection)" :key="j">{{ b }}</p>
            </div>
          </div>
          <div class="profile-promo">
          <h3>{{ t('contact') }}</h3>
          <p>{{ t('contactText') }}</p>
          <p v-if="siteConfig.hotline" class="promo-tel">{{ t('exportHotline') }}<br /><b>{{ siteConfig.hotline }}</b></p>
          <p v-if="siteConfig.whatsapp" class="promo-tel">{{ t('whatsappLabel') }}<br /><b>{{ siteConfig.whatsapp }}</b></p>
          <p v-if="siteConfig.email" class="promo-tel">{{ t('emailLabel') }}<br /><b>{{ siteConfig.email }}</b></p>
          <div v-if="siteConfig.tiktok || siteConfig.instagram || siteConfig.facebook || siteConfig.x || siteConfig.whatsappChannel || siteConfig.youtube || siteConfig.wechat" class="profile-social">
            <a v-if="siteConfig.tiktok" :href="siteConfig.tiktok" target="_blank" rel="noopener">TikTok</a>
            <a v-if="siteConfig.instagram" :href="siteConfig.instagram" target="_blank" rel="noopener">Instagram</a>
            <a v-if="siteConfig.facebook" :href="siteConfig.facebook" target="_blank" rel="noopener">Facebook</a>
            <a v-if="siteConfig.x" :href="siteConfig.x" target="_blank" rel="noopener">X</a>
            <a v-if="siteConfig.whatsappChannel" :href="siteConfig.whatsappChannel" target="_blank" rel="noopener">WhatsApp Channel</a>
            <a v-if="siteConfig.youtube" :href="siteConfig.youtube" target="_blank" rel="noopener">YouTube</a>
            <span v-if="siteConfig.wechat">WeChat: <b>{{ siteConfig.wechat }}</b></span>
          </div>
          <button v-if="siteConfig.showRfq" class="btn btn-light" @click="requestQuote(null)">{{ t('talkToSales') }}</button>
          </div>
        </section>
      </main>
    </template>

    <!-- Company profile view, text fallback (no custom content yet) -->
    <main v-else-if="view === 'profile'" class="wrap profile-page">
      <div class="profile-head">
        <img v-if="siteConfig.logo" class="profile-logo" :src="siteConfig.logo" alt="TAOJIE" />
        <span v-else class="logo">TAOJIE<span class="logo-dot">.</span></span>
      </div>
      <h1 class="page-title">{{ siteConfig.storyTitle || t('storyTitle') }}</h1>
      <p class="profile-story">{{ siteConfig.storyText || t('storyText') }}</p>
      <div v-if="siteConfig.hotline || siteConfig.whatsapp || siteConfig.email" class="profile-contact">
        <p v-if="siteConfig.hotline">{{ t('exportHotline') }}: <b>{{ siteConfig.hotline }}</b></p>
        <p v-if="siteConfig.whatsapp">{{ t('whatsappLabel') }}: <b>{{ siteConfig.whatsapp }}</b></p>
        <p v-if="siteConfig.email">{{ t('emailLabel') }}: <b>{{ siteConfig.email }}</b></p>
      </div>
      <div v-if="siteConfig.tiktok || siteConfig.instagram || siteConfig.facebook || siteConfig.whatsappChannel || siteConfig.youtube || siteConfig.wechat" class="profile-social">
        <a v-if="siteConfig.tiktok" :href="siteConfig.tiktok" target="_blank" rel="noopener">TikTok</a>
        <a v-if="siteConfig.instagram" :href="siteConfig.instagram" target="_blank" rel="noopener">Instagram</a>
        <a v-if="siteConfig.facebook" :href="siteConfig.facebook" target="_blank" rel="noopener">Facebook</a>
        <a v-if="siteConfig.whatsappChannel" :href="siteConfig.whatsappChannel" target="_blank" rel="noopener">WhatsApp Channel</a>
        <a v-if="siteConfig.youtube" :href="siteConfig.youtube" target="_blank" rel="noopener">YouTube</a>
        <span v-if="siteConfig.wechat">WeChat: <b>{{ siteConfig.wechat }}</b></span>
      </div>
      <button v-if="siteConfig.showRfq" class="btn btn-primary" @click="requestQuote(null)">{{ t('talkToSales') }}</button>
    </main>

    <!-- Custom page view (admin-authored standalone page): hero band
         with the page title, its sections and gallery, then the same
         contact card that closes the company-profile page. -->
    <template v-else-if="view === 'page'">
      <template v-if="customPage">
        <section class="page-band">
          <div class="wrap page-band-in">
            <h1>{{ tx(customPage.titles) }}</h1>
          </div>
        </section>
        <main class="wrap profile-page">
          <section v-if="customPage.slug === 'library' && libraryVideos.length" class="profile-block">
            <h2 class="profile-block-title">{{ t('factoryVideos') }}</h2>
            <div class="video-grid">
              <VideoCard v-for="v in libraryVideos" :key="v.rank" :video="v" />
            </div>
          </section>
          <section v-for="(s, i) in customPageSections" :key="i" class="profile-block">
            <h2 v-if="tx(s.title)" class="profile-block-title" :class="{ 'gallery-link': sectionGalleryFolder(s) }" @click="openSectionGallery(s)">{{ tx(s.title) }}</h2>
            <img v-if="sectionImage(s)" class="profile-section-img" :class="{ 'gallery-link': sectionGalleryFolder(s) }" :src="sectionImage(s)" :alt="tx(s.title)" loading="lazy" @click="openSectionGallery(s)" />
            <p v-for="(para, j) in sectionParas(s)" :key="j">{{ para }}</p>
            <div v-if="s.gallery && s.gallery.length" class="profile-factory-grid">
              <img v-for="(img, k) in s.gallery" :key="k" :src="img" :alt="tx(s.title)" loading="lazy" />
            </div>
          </section>
          <div v-if="pageGalleryItems.length" id="page-gallery-top">
            <div v-if="pageGalleryFolder" class="gallery-filter-bar">
              <b>{{ pageGalleryFolderTitle }} ({{ pageGalleryItems.length }})</b>
              <button class="btn btn-ghost btn-sm" @click="clearSectionGallery">✕</button>
            </div>
            <div class="profile-factory-grid">
              <img v-for="(img, i) in pagedPageGallery" :key="img" :src="img" :class="{ wide: i === 0 && pageGalleryPage === 1 }" :alt="tx(customPage.titles)" loading="lazy" />
            </div>
            <div v-if="pageGalleryPages > 1" class="formula-pager">
              <button class="btn btn-ghost btn-sm" :disabled="pageGalleryPage <= 1" @click="goPageGalleryPage(pageGalleryPage - 1)">{{ pagerPrevGlyph }}</button>
              <span class="bidi-ltr">{{ pageGalleryPage }} / {{ pageGalleryPages }}</span>
              <button class="btn btn-ghost btn-sm" :disabled="pageGalleryPage >= pageGalleryPages" @click="goPageGalleryPage(pageGalleryPage + 1)">{{ pagerNextGlyph }}</button>
            </div>
          </div>
          <section class="profile-contact-band">
            <div class="profile-promo">
              <h3>{{ t('contact') }}</h3>
              <p>{{ t('contactText') }}</p>
              <p v-if="siteConfig.hotline" class="promo-tel">{{ t('exportHotline') }}<br /><b>{{ siteConfig.hotline }}</b></p>
              <p v-if="siteConfig.whatsapp" class="promo-tel">{{ t('whatsappLabel') }}<br /><b>{{ siteConfig.whatsapp }}</b></p>
              <p v-if="siteConfig.email" class="promo-tel">{{ t('emailLabel') }}<br /><b>{{ siteConfig.email }}</b></p>
              <button v-if="siteConfig.showRfq" class="btn btn-light" @click="requestQuote(null)">{{ t('talkToSales') }}</button>
            </div>
          </section>
        </main>
      </template>
      <main v-else class="wrap profile-page">
        <p v-if="customPageLoading" class="empty">{{ t('loading') }}</p>
        <div v-else class="empty">{{ t('pageNotFound') }}</div>
      </main>
    </template>

    <!-- Video showcase view (/videos): all 62 films, click to play -->
    <main v-else-if="view === 'videos'" class="wrap videos-page">
      <button class="btn btn-ghost btn-sm" @click="goHome">{{ t('back') }}</button>
      <h1 class="page-title">{{ t('videosTitle') }}</h1>
      <p class="videos-sub">{{ t('videosSub', { n: VIDEOS.length }) }}</p>
      <div class="video-grid">
        <VideoCard v-for="v in pagedVideos" :key="v.rank" :video="v" />
      </div>
      <div v-if="videosPages > 1" class="formula-pager">
        <button class="btn btn-ghost btn-sm" :disabled="videosPage <= 1" @click="goVideosPage(videosPage - 1)">{{ pagerPrevGlyph }}</button>
        <span class="bidi-ltr">{{ videosPage }} / {{ videosPages }}</span>
        <button class="btn btn-ghost btn-sm" :disabled="videosPage >= videosPages" @click="goVideosPage(videosPage + 1)">{{ pagerNextGlyph }}</button>
      </div>
    </main>

    <!-- Technical documents view (/tds, /sds): PDF library, click to open -->
    <main v-else-if="view === 'docs'" class="wrap docs-page">
      <button class="btn btn-ghost btn-sm" @click="goHome">{{ t('back') }}</button>
      <h1 class="page-title">{{ docsTitle }}</h1>
      <p class="docs-sub">{{ docsSub }}</p>
      <div class="doc-list">
        <article v-for="d in docsList" :key="d.file" class="doc-card">
          <div class="doc-info">
            <h3><a class="doc-title-link" :href="d.file" target="_blank" rel="noopener">{{ docTitle(d) }}</a></h3>
            <p>{{ docDesc(d) }}</p>
          </div>
          <a class="btn btn-primary btn-sm doc-btn" :href="d.file" target="_blank" rel="noopener">{{ viewBtnText }}</a>
          <div class="doc-langs">
            <a v-for="l in docLangs(d)" :key="l.code" class="doc-lang" :href="docFile(d, l.code)" target="_blank" rel="noopener">{{ l.label }}</a>
          </div>
        </article>
      </div>
    </main>

    <main v-else-if="view === 'message'" class="wrap docs-page">
      <button class="btn btn-ghost btn-sm" @click="goHome">{{ t('back') }}</button>
      <h1 class="page-title">{{ msgStr.title }}</h1>
      <p class="docs-sub">{{ msgStr.sub }}</p>
      <div class="msg-card rfq">
        <div v-if="msgState === 'done'" class="rfq-done">
          <p><b>{{ msgStr.done }}</b></p>
          <p>{{ msgStr.doneSub }}</p>
          <button class="btn btn-ghost btn-sm" @click="resetMessage">{{ msgStr.again }}</button>
        </div>
        <form v-else novalidate @submit.prevent="submitMessage">
          <div class="rfq-field">
            <label class="msg-label" for="msg-name">{{ msgStr.name }} *</label>
            <input id="msg-name" v-model="msgForm.name" required :placeholder="msgStr.namePh" />
          </div>
          <div class="msg-row">
            <div class="rfq-field">
              <label class="msg-label" for="msg-company">{{ msgStr.company }}</label>
              <input id="msg-company" v-model="msgForm.company" />
            </div>
            <div class="rfq-field">
              <label class="msg-label" for="msg-country">{{ msgStr.country }}</label>
              <input id="msg-country" v-model="msgForm.country" />
            </div>
          </div>
          <div class="rfq-field">
            <label class="msg-label" for="msg-contact">{{ msgStr.contact }} *</label>
            <input id="msg-contact" v-model="msgForm.contact" required :placeholder="msgStr.contactPh" />
          </div>
          <div class="rfq-field">
            <label class="msg-label" for="msg-text">{{ msgStr.message }} *</label>
            <textarea id="msg-text" v-model="msgForm.message" rows="5" required :placeholder="msgStr.messagePh"></textarea>
          </div>
          <p v-if="msgState === 'error'" class="rfq-error" role="alert">{{ msgStr.error }}</p>
          <button class="btn btn-primary btn-block" type="submit" :disabled="msgState === 'sending'">{{ msgState === 'sending' ? msgStr.sending : msgStr.submit }}</button>
        </form>
      </div>
    </main>

    <main v-else-if="view === 'news'" class="wrap docs-page">
      <button class="btn btn-ghost btn-sm" @click="goHome">{{ t('back') }}</button>
      <div class="news-hero">
        <p class="hero-eyebrow">{{ newsStr.series }}</p>
        <h1 class="page-title news-hero-title">{{ newsStr.title }}</h1>
        <p class="docs-sub">{{ newsStr.sub }}</p>
      </div>
      <div class="news-grid">
        <article v-for="a in articlesView" :key="a.slug" class="news-card" @click="openArticle(a.slug)">
          <img :src="a.cover" :alt="articleTitle(a)" loading="lazy" />
          <div class="news-card-body">
            <span class="news-tag">{{ newsStr.series }} #{{ a.n }}</span>
            <h3>{{ articleTitle(a) }}</h3>
            <span class="news-read">{{ newsStr.read }} <span class="flip-rtl">→</span></span>
          </div>
        </article>
      </div>
    </main>

    <main v-else-if="view === 'article' && currentArticle" class="wrap docs-page article-page" @contextmenu.prevent @copy.prevent @cut.prevent @dragstart.prevent>
      <button class="btn btn-ghost btn-sm" @click="openNews"><span class="flip-rtl">←</span> {{ newsStr.backList }}</button>
      <h1 class="page-title article-title">{{ articleTitle(currentArticle) }}</h1>
      <img class="article-cover" :src="currentArticle.cover" :alt="articleTitle(currentArticle)" />
      <div class="article-points">
        <h4>{{ newsStr.pointsTitle }}</h4>
        <ul>
          <li v-for="(p, i) in currentArticle.points" :key="i">{{ p }}</li>
        </ul>
      </div>
      <div class="article-body">
        <div v-if="currentArticle.sections && currentArticle.sections.length" class="article-sections">
          <section v-for="(sec, si) in currentArticle.sections" :key="si" class="article-sec">
            <h3 v-if="sec.h" class="article-sec-h">{{ sec.h }}</h3>
            <p v-for="(para, pi) in sec.paras" :key="pi" :class="{ 'article-lead': si === 0 && pi === 0 }">{{ para }}</p>
          </section>
        </div>
        <p v-else v-for="(para, i) in currentArticle.paras" :key="i" :class="{ 'article-lead': i === 0 }">{{ para }}</p>
      </div>
</main>

    <footer class="footer">
      <div class="wrap footer-in">
        <div>
          <p class="logo logo-foot">TAOJIE<span class="logo-dot">.</span></p>
          <p>{{ footerBlurbText }}</p>
        </div>
        <!-- Link columns from the site config (「页脚」 page in the
             admin); links dispatch through onNav like nav items, and
             text-only links render as plain spans. -->
        <template v-if="footerCols.length">
          <div v-for="(col, ci) in footerCols" :key="ci">
            <h4>{{ col.title }}</h4>
            <p>
              <template v-for="(l, li) in col.links" :key="li">
                <a v-if="l.item" href="#" @click.prevent="onNav(l.item)">{{ l.label }}</a>
                <span v-else>{{ l.label }}</span>
                <br v-if="li < col.links.length - 1" />
              </template>
            </p>
          </div>
        </template>
        <!-- Fallback: the previously hardcoded columns, used whenever
             the config carries no usable columns. -->
        <template v-else>
          <div>
            <h4>{{ t('shop') }}</h4><p>{{ tx('Automotive Paint') }}<br />{{ tx('Primers & Clear Coats') }}<br />{{ tx('Home & Living') }}<br />{{ tx('Appliances') }}</p>
          </div>
          <div>
            <h4>{{ t('buyers') }}</h4><p>{{ t('rfqTitle') }}<br />{{ tx('Distributor Program') }}<br />{{ tx('Private Label') }}<br />{{ tx('Samples') }}</p>
          </div>
        </template>
        <div v-if="siteConfig.whatsapp || siteConfig.email">
          <h4>{{ t('contact') }}</h4>
          <p><span v-if="siteConfig.whatsapp">{{ t('whatsappLabel') }}<br />{{ siteConfig.whatsapp }}<br /></span><span v-if="siteConfig.email">{{ t('emailLabel') }}<br />{{ siteConfig.email }}</span></p>
        </div>
      </div>
      <p class="wrap copyright">{{ footerCopyrightText }}</p>
    </footer>

    <!-- RFQ modal: the 免费获取报价 form as a global overlay (replaces the
         old in-flow section at the bottom of the home view). -->
    <div v-if="rfqOpen" class="modal-backdrop" @click="closeRfqModal">
      <div class="modal-card" role="dialog" aria-modal="true" :aria-label="t('rfqTitle')" @click.stop>
        <button class="icon-btn modal-close" @click="closeRfqModal" aria-label="Close">×</button>
        <RfqPanel :key="rfqNonce" :product-name="rfqProduct" />
      </div>
    </div>
    <!-- Contact-details modal: default target of the hero cards'
         "talk to sales" buttons (the admin can reroute them to the
         RFQ form or the chat via salesBtnAction). Only channels the
         admin actually filled in are rendered. -->
    <div v-if="contactOpen" class="modal-backdrop" @click="closeContactModal">
      <div class="modal-card" role="dialog" aria-modal="true" :aria-label="t('contact')" @click.stop>
        <button class="icon-btn modal-close" @click="closeContactModal" aria-label="Close">×</button>
        <h3 class="contact-modal-title">{{ t('contact') }}</h3>
        <div v-if="siteConfig.hotline || siteConfig.whatsapp || siteConfig.email || siteConfig.wechat" class="contact-rows">
          <p v-if="siteConfig.hotline" class="contact-row">
            <span class="contact-label">{{ t('exportHotline') }}</span>
            <a class="contact-value" :href="'tel:' + siteConfig.hotline.replace(/[\s()-]/g, '')">{{ siteConfig.hotline }}</a>
          </p>
          <p v-if="siteConfig.whatsapp" class="contact-row">
            <span class="contact-label">{{ t('whatsappLabel') }}</span>
            <b class="contact-value">{{ siteConfig.whatsapp }}</b>
            <a class="btn btn-primary btn-sm" :href="'https://wa.me/' + siteConfig.whatsapp.replace(/\D/g, '')" target="_blank" rel="noopener">{{ t('openWhatsApp') }}</a>
          </p>
          <p v-if="siteConfig.email" class="contact-row">
            <span class="contact-label">{{ t('emailLabel') }}</span>
            <a class="contact-value" :href="'mailto:' + siteConfig.email">{{ siteConfig.email }}</a>
          </p>
          <p v-if="siteConfig.wechat" class="contact-row">
            <span class="contact-label">{{ t('wechatLabel') }}</span>
            <b class="contact-value">{{ siteConfig.wechat }}</b>
            <button type="button" class="btn btn-ghost btn-sm" @click="copyWechatId">{{ wxCopied ? t('copied') : t('tapToCopy') }}</button>
          </p>
        </div>
        <p v-else class="contact-empty">{{ t('contactComingSoon') }}</p>
      </div>
    </div>
    <CartDrawer :open="cartOpen" :items="cart" @close="cartOpen = false" @remove="removeFromCart" @clear="cart = []" />
    <SocialWidget />
    <ChatWidget />
    <div v-if="toast" class="toast">{{ toast }}</div>
  </div>
</template>
