<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  headingId: string
  partner: string
  category?: string
  logo?: string
  logoFit?: 'cover' | 'contain'
  number: number
}>()

const label = computed(() => String(props.number).padStart(2, '0'))
</script>

<template>
  <div class="head">
    <div v-if="logo" class="logo" :class="`logo--${logoFit ?? 'cover'}`">
      <img
        :src="logo"
        :alt="`Логотип ${partner}`"
        width="60"
        height="60"
        loading="lazy"
        decoding="async"
      />
    </div>
    <div class="head__text">
      <p v-if="category" class="category">{{ category }}</p>
      <h2 :id="headingId" class="partner">{{ partner }}</h2>
    </div>
    <span class="num" aria-hidden="true">№{{ label }}</span>
  </div>
</template>

<style scoped>
.head {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 16px;
}
.logo {
  position: relative;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  overflow: hidden;
  background: var(--paper-2);
  /* тонкое золотое кольцо + мягкая тень, как у значка */
  box-shadow:
    0 0 0 2px var(--paper),
    0 0 0 3px rgba(201, 162, 90, 0.7),
    0 8px 16px -6px rgba(11, 20, 40, 0.45);
}
.logo img {
  width: 100%;
  height: 100%;
}
.logo--cover img {
  object-fit: cover;
}
.logo--contain {
  background: #fff;
}
.logo--contain img {
  object-fit: contain;
  padding: 9px;
}
.head__text {
  flex: 1;
  min-width: 0;
}
.category {
  margin: 0 0 3px;
  font-size: 11px;
  font-weight: 700;
  line-height: 1.35;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--gold-4);
}
.partner {
  margin: 0;
  font-size: 20px;
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.01em;
  overflow-wrap: anywhere;
}
.num {
  align-self: flex-start;
  font-family: var(--font-display);
  font-size: 18px;
  font-style: italic;
  font-weight: 600;
  font-variant-numeric: lining-nums;
  color: var(--gold-3);
}
</style>
