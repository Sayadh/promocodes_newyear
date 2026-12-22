<script setup lang="ts">
import BaseIcon from '@/components/ui/BaseIcon.vue'
import { useLightbox } from '@/composables/useLightbox'
import type { GiftImage } from '@/types/gift'

defineProps<{ image: GiftImage; partner: string }>()

const lightbox = useLightbox()
</script>

<template>
  <button
    type="button"
    class="banner"
    :aria-label="`Открыть купон ${partner} на весь экран`"
    @click="lightbox.open(image)"
  >
    <img
      :src="image.src"
      :alt="image.alt"
      :width="image.width"
      :height="image.height"
      :class="{ 'is-cropped': image.preview }"
      :style="
        image.preview && {
          aspectRatio: image.preview.aspectRatio,
          objectPosition: image.preview.position ?? 'center',
        }
      "
      loading="lazy"
      decoding="async"
    />
    <span class="banner__hint" aria-hidden="true">
      <BaseIcon name="expand" :size="15" />
    </span>
  </button>
</template>

<style scoped>
/* растягивается на всю ширину карточки, компенсируя её отступы (--pad задаёт GiftCard) */
.banner {
  position: relative;
  display: block;
  width: calc(100% + 2 * var(--pad));
  margin: calc(-1 * var(--pad)) calc(-1 * var(--pad)) 20px;
  padding: 0;
  border: 0;
  border-radius: var(--r-lg) var(--r-lg) 0 0;
  overflow: hidden;
  cursor: zoom-in;
  background: var(--bg-1);
}
.banner img {
  width: 100%;
  height: auto;
  max-height: 560px;
  object-fit: cover;
  object-position: center top;
  transition: transform 0.8s var(--ease);
}
.banner img.is-cropped {
  max-height: none;
}
.banner__hint {
  position: absolute;
  right: 10px;
  top: 12px;
  z-index: 1;
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  color: var(--gold-1);
  background: rgba(11, 20, 40, 0.72);
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(229, 199, 137, 0.35);
  transition: transform 0.3s var(--ease);
}
@media (hover: hover) {
  .banner:hover img {
    transform: scale(1.025);
  }
  .banner:hover .banner__hint {
    transform: scale(1.08);
  }
}
</style>
