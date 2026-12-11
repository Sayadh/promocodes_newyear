<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref, watch } from 'vue'
import type { GiftImage } from '@/types/gift'

const props = defineProps<{ image: GiftImage | null }>()
const emit = defineEmits<{ close: [] }>()

const closeBtn = ref<HTMLButtonElement | null>(null)
let lastFocused: HTMLElement | null = null

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') emit('close')
}

function lock(on: boolean) {
  document.documentElement.style.overflow = on ? 'hidden' : ''
  if (on) window.addEventListener('keydown', onKey)
  else window.removeEventListener('keydown', onKey)
}

watch(
  () => props.image,
  async (img) => {
    if (img) {
      lastFocused = document.activeElement as HTMLElement | null
      lock(true)
      await nextTick()
      closeBtn.value?.focus()
    } else {
      lock(false)
      lastFocused?.focus()
    }
  },
)

onBeforeUnmount(() => lock(false))
</script>

<template>
  <Teleport to="body">
    <Transition name="lb">
      <div
        v-if="image"
        class="lb"
        role="dialog"
        aria-modal="true"
        :aria-label="image.alt"
        @click.self="emit('close')"
      >
        <button
          ref="closeBtn"
          type="button"
          class="lb__close"
          aria-label="Закрыть"
          @click="emit('close')"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M18 6L6 18" stroke-linecap="round" />
          </svg>
        </button>
        <img
          class="lb__img"
          :src="image.src"
          :alt="image.alt"
          :width="image.width"
          :height="image.height"
          @click="emit('close')"
        />
        <p v-if="image.caption" class="lb__hint">{{ image.caption }}</p>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.lb {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  padding: calc(env(safe-area-inset-top, 0px) + 64px) 16px calc(var(--safe-b) + 24px);
  background: rgba(4, 8, 18, 0.92);
  -webkit-backdrop-filter: blur(10px);
  backdrop-filter: blur(10px);
}
.lb__img {
  max-width: 100%;
  max-height: 100%;
  min-height: 0;
  width: auto;
  height: auto;
  object-fit: contain;
  border-radius: 14px;
  box-shadow: 0 30px 60px -20px rgba(0, 0, 0, 0.9);
  cursor: zoom-out;
}
.lb__hint {
  flex-shrink: 0;
  margin: 0;
  font-size: 13px;
  font-weight: 600;
  color: var(--gold-2);
}
.lb__close {
  position: absolute;
  top: calc(env(safe-area-inset-top, 0px) + 12px);
  right: 12px;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 1px solid rgba(229, 199, 137, 0.3);
  border-radius: 50%;
  cursor: pointer;
  color: var(--gold-1);
  background: rgba(255, 255, 255, 0.06);
}
.lb-enter-active,
.lb-leave-active {
  transition: opacity 0.3s var(--ease);
}
.lb-enter-active .lb__img,
.lb-leave-active .lb__img {
  transition: transform 0.35s var(--ease);
}
.lb-enter-from,
.lb-leave-to {
  opacity: 0;
}
.lb-enter-from .lb__img,
.lb-leave-to .lb__img {
  transform: scale(0.94);
}
</style>
