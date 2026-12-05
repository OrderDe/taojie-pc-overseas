// Build-time sitemap generator for paintcolormix.taojieyph.com.
// Runs automatically via the "prebuild" npm script before every
// `npm run build`, so every article in src/data/articles.js is always
// included. Static pages mirror the hand-maintained sitemap that was
// submitted to Google Search Console on 2026-11-28; articles are
// appended from the ARTICLES array (one /news/<slug> per article).
import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { ARTICLES } from '../src/data/articles.js'

const BASE = 'https://paintcolormix.taojieyph.com'
const here = dirname(fileURLToPath(import.meta.url))
const out = join(here, '..', 'public', 'sitemap.xml')

// [path, changefreq, priority] — static pages, same style as the
// original hand-written sitemap.
const beforeArticles = [
  ['/', 'weekly', '1.0'],
  ['/news', 'weekly', '0.8'],
]
const afterArticles = [
  ['/tds', 'monthly', '0.8'],
  ['/sds', 'monthly', '0.8'],
  ['/videos', 'weekly', '0.6'],
  ['/message', 'monthly', '0.5'],
]

const seen = new Set()
const articleUrls = []
for (const a of ARTICLES) {
  if (!a || !a.slug || seen.has(a.slug)) continue
  seen.add(a.slug)
  articleUrls.push([`/news/${a.slug}`, 'monthly', '0.7'])
}

const urls = [...beforeArticles, ...articleUrls, ...afterArticles]
const body = urls
  .map(([p, cf, pr]) => `  <url><loc>${BASE}${p}</loc><changefreq>${cf}</changefreq><priority>${pr}</priority></url>`)
  .join('\n')
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`

writeFileSync(out, xml)
console.log(`gen-sitemap: wrote ${urls.length} URLs (${articleUrls.length} articles) to public/sitemap.xml`)
