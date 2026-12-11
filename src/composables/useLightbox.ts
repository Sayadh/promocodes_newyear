import { readonly, shallowRef } from 'vue'
import type { GiftImage } from '@/types/gift'

const current = shallowRef<GiftImage | null>(null)

export function useLightbox() {
  return {
    image: readonly(current),
    open: (img: GiftImage) => (current.value = img),
    close: () => (current.value = null),
  }
}
