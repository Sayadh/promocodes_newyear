<script setup lang="ts">
import { vTapHint } from '@/directives/tapHint'
import BaseIcon from '@/components/ui/BaseIcon.vue'
import { useClipboard } from '@/composables/useClipboard'
import { useToast } from '@/composables/useToast'

const props = defineProps<{ code: string }>()

const { copied, copy } = useClipboard()
const toast = useToast()

async function onCopy() {
  const ok = await copy(props.code)
  toast.show(ok ? `Промокод ${props.code} скопирован` : 'Не удалось скопировать')
}
</script>

<template>
  <button type="button" class="promo" :class="{ 'is-copied': copied }" @click="onCopy">
    <span class="promo__meta">
      <span class="promo__label">Промокод</span>
      <span class="promo__code">{{ code }}</span>
    </span>
    <span v-tap-hint class="promo__action tap-hint">
      <Transition name="swap" mode="out-in">
        <span v-if="copied" key="ok" class="promo__btn"
          ><BaseIcon name="check" :size="16" />Готово</span
        >
        <span v-else key="copy" class="promo__btn"
          ><BaseIcon name="copy" :size="16" />Копировать</span
        >
      </Transition>
    </span>
    <span class="sr-only" aria-live="polite">{{ copied ? 'Скопировано' : '' }}</span>
  </button>
</template>

<style scoped>
.promo {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 10px 10px 16px;
  text-align: left;
  cursor: pointer;
  border: 1.5px dashed rgba(143, 107, 44, 0.55);
  border-radius: var(--r-md);
  background: linear-gradient(135deg, rgba(246, 231, 193, 0.55), rgba(244, 236, 220, 0.4));
  transition:
    border-color 0.3s var(--ease),
    background 0.3s var(--ease),
    transform 0.2s var(--ease);
}
.promo:hover {
  border-color: var(--gold-4);
}
.promo:active {
  transform: scale(0.985);
}
.promo.is-copied {
  border-style: solid;
  border-color: #2f7a55;
  background: rgba(47, 122, 85, 0.08);
}

.promo__meta {
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.promo__label {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--ink-3);
}
.promo__code {
  font-family: ui-monospace, 'SF Mono', Menlo, Consolas, monospace;
  font-size: 19px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--ink);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.promo__action {
  display: inline-flex;
  flex-shrink: 0;
  border-radius: 12px;
}
.promo__btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 40px;
  padding: 0 14px;
  border-radius: 12px;
  font-size: 13px;
  font-weight: 700;
  color: var(--paper);
  background: var(--ink);
}
.is-copied .promo__btn {
  background: #2f7a55;
}

.swap-enter-active,
.swap-leave-active {
  transition:
    opacity 0.18s ease,
    transform 0.18s ease;
}
.swap-enter-from {
  opacity: 0;
  transform: translateY(4px);
}
.swap-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>
