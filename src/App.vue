<script setup lang="ts">
import GiftCard from '@/components/gift/GiftCard.vue'
import HeroEnvelope from '@/components/hero/HeroEnvelope.vue'
import SnowFall from '@/components/hero/SnowFall.vue'
import AppToast from '@/components/ui/AppToast.vue'
import ImageLightbox from '@/components/ui/ImageLightbox.vue'
import { useGifts } from '@/composables/useGifts'
import { useLightbox } from '@/composables/useLightbox'
import { site } from '@/data/site'
import { vReveal } from '@/directives/reveal'

const { views, availableCount } = useGifts()
const lightbox = useLightbox()
</script>

<template>
  <SnowFall />

  <div class="page">
    <HeroEnvelope :site="site" :count="availableCount" />

    <main id="gifts" class="gifts" aria-label="Подарки">
      <GiftCard
        v-for="(view, i) in views"
        :key="view.gift.id"
        v-reveal="(i % 2) * 90"
        :view="view"
      />
    </main>

    <footer class="footer">
      <div class="ornament" aria-hidden="true"><span /><i>✦</i><span /></div>
      <p>{{ site.footer }} · {{ site.year }}</p>
    </footer>
  </div>

  <AppToast />
  <ImageLightbox :image="lightbox.image.value" @close="lightbox.close" />
</template>

<style scoped>
.page {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 600px;
  margin: 0 auto;
  padding: 0 var(--page-x) calc(32px + var(--safe-b));
}

.gifts {
  display: grid;
  gap: 18px;
  margin-top: 22px;
  scroll-margin-top: 16px;
}

.footer {
  padding: 40px 0 8px;
  text-align: center;
  font-size: 13px;
  color: var(--on-dark-3);
}
.footer p {
  margin: 0;
}
.ornament {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-bottom: 14px;
  color: var(--gold-3);
}
.ornament span {
  width: 56px;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--gold-3), transparent);
}
.ornament i {
  font-style: normal;
  font-size: 12px;
}

@media (min-width: 1024px) {
  .page {
    max-width: 1080px;
  }
  .gifts {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: start;
    gap: 24px;
    margin-top: 32px;
  }
}
</style>
