// Post-build prerender for article pages: the SPA serves one index.html
// for every route, so Google sees identical title/meta on all articles
// and indexes none of them. This writes dist/news/<slug>/index.html per
// article with its own title, description, canonical, OG tags, JSON-LD
// and a noscript copy of the article text. The Vue app still boots from
// the same bundle and takes over rendering.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { ARTICLES } from '../src/data/articles.js'

const BASE = 'https://paintcolormix.taojieyph.com'
const here = dirname(fileURLToPath(import.meta.url))
const dist = join(here, '..', 'dist')
const template = readFileSync(join(dist, 'index.html'), 'utf8')

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

let count = 0
for (const a of ARTICLES) {
  if (!a || !a.slug || !a.title) continue
  const url = `${BASE}/news/${a.slug}`
  const desc = (a.points && a.points[0]) || a.title
  const title = `${a.title} | Car Paint Factory`
  let html = template
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(desc)}" />`)
    .replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${esc(a.title)}" />`)
    .replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${esc(desc)}" />`)
    .replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`)
    .replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`)
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    description: desc,
    mainEntityOfPage: url,
    author: { '@type': 'Organization', name: 'Guangdong Meishicai Auto Paint Co., Ltd.' },
    publisher: { '@type': 'Organization', name: 'Guangdong Meishicai Auto Paint Co., Ltd.' },
  }
  const body = (a.sections || [])
    .map((s) => `<h2>${esc(s.h || '')}</h2>` + (s.paras || []).map((p) => `<p>${esc(p)}</p>`).join(''))
    .join('')
  const inject = `<script type="application/ld+json">${JSON.stringify(ld)}</script></head>`
  html = html.replace('</head>', inject)
  html = html.replace('</body>', `<noscript><article><h1>${esc(a.title)}</h1>${body}</article></noscript></body>`)
  const dir = join(dist, 'news', a.slug)
  mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, 'index.html'), html)
  count++
}
console.log(`prerender-news: wrote ${count} article pages`)
