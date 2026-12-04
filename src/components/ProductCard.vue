<script setup>
import { computed } from 'vue'
import { t, tx, specKeyLabel } from '../i18n.js'
import { siteConfig } from '../siteConfig.js'
import { formatPrice } from '../utils/currency.js'
import { showAsNegotiable } from '../utils/pricing.js'
const props = defineProps({ product: { type: Object, required: true }, theme: { type: String, default: 'h' } })
// 面议 display = the product's own flag OR the admin's global price switch off.
const negotiable = computed(() => showAsNegotiable(props.product))
defineEmits(['open', 'add', 'quote'])
// Real data often has an empty unit or the literal '无' — show just the price then.
const unitLabel = computed(() => {
  const u = String(props.product.unit ?? '').trim()
  return u && u !== '无' ? u : ''
})
// Compact spots show only the leaf segment of the category path
// ("Automotive Paint / 1K Pearl Series / 1K Pearl Series" -> the
// leaf), the same convention as the profile category cards in
// App.vue: parent and child categories often share a name, so the
// full path reads as if the name were printed twice.
function leafName(name) {
  const parts = String(name || '').split('/').map((s) => s.trim()).filter(Boolean)
  return parts.length ? parts[parts.length - 1] : String(name || '')
}
</script>

<template>
  <article class="card" @click="$emit('open', product)">
    <div class="card-media" :style="{ background: `linear-gradient(135deg, ${product.visual[0]}, ${product.visual[1]})` }">
      <img v-if="product.image" :src="product.image" :alt="product.name" loading="lazy" @error="$event.target.remove()" />
      <span v-else class="card-glyph">{{ product.visual[2] }}</span>
      <span v-if="product.tag" class="card-tag">{{ product.tag }}</span>
      <span v-if="product.video" class="card-video-badge" aria-hidden="true">▶</span>
      <span class="card-spectrum"></span>
    </div>
    <div class="card-body">
      <p class="card-cat">{{ leafName(tx(product.category)) }}</p>
      <h3 class="card-name">{{ tx(product.name) }}</h3>

      <!-- Theme D: spec rows on the card -->
      <ul v-if="theme === 'd' && product.specs && Object.keys(product.specs).length" class="card-specs">
        <li v-for="(v, k) in Object.entries(product.specs).slice(0, 2)" :key="k"><span>{{ specKeyLabel(k) }}</span><b>{{ tx(v) }}</b></li>
      </ul>

      <!-- Theme G: tiered pricing (numeric tiers make no sense for 面议 goods) -->
      <div v-if="theme === 'g' && product.moq && !negotiable" class="card-tiers">
        <span>{{ product.moq }}+ · {{ formatPrice(product.price) }}</span>
        <span>{{ product.moq * 5 }}+ · {{ formatPrice(product.price * 0.92) }}</span>
        <span>{{ product.moq * 20 }}+ · {{ formatPrice(product.price * 0.85) }}</span>
      </div>

      <p class="card-price">
        <b v-if="negotiable" class="price-negotiable">{{ t('negotiable') }}</b>
        <template v-else>
          <b>{{ formatPrice(product.price) }}</b>
          <s v-if="product.otPrice > product.price">{{ formatPrice(product.otPrice) }}</s>
          <small v-if="unitLabel">/ {{ tx(unitLabel) }}</small>
        </template>
      </p>
      <p class="card-meta">
        <span v-if="product.sales">{{ t('sold', { n: product.sales }) }}</span>
        <span v-if="product.moq">{{ t('moqLabel', { n: product.moq }) }}</span>
        <!-- Bug #4: for negotiable goods the unit used to vanish with the
             price; show it in the meta row so 单位 is always visible. -->
        <span v-if="negotiable && unitLabel">{{ t('specUnit') }}: {{ tx(unitLabel) }}</span>
      </p>
      <div v-if="siteConfig.showCart || siteConfig.showRfq" class="card-actions" :class="{ 'actions-solo': !siteConfig.showCart }" @click.stop>
        <button v-if="siteConfig.showCart && !negotiable" class="btn btn-primary btn-sm" @click="$emit('add', product)">{{ t('addToCart') }}</button>
        <button v-if="siteConfig.showRfq" class="btn btn-ghost btn-sm" @click="$emit('quote', product)">{{ t('requestQuote') }}</button>
      </div>
    </div>
  </article>
</template>
