<script setup lang="ts">
import { computed } from 'vue'
import BaseIcon from '@/components/ui/BaseIcon.vue'
import type { ValidityState } from '@/domain/validity'
import type { ValidityText } from '@/domain/validityText'

const props = defineProps<{ state: ValidityState; text: ValidityText }>()

const showProgress = computed(() => props.state.status === 'active')
const progress = computed(() => `${Math.round(props.state.remaining * 100)}%`)
const a11y = computed(() => [props.text.primary, props.text.secondary].filter(Boolean).join(', '))
</script>

<template>
  <span class="badge" :class="`badge--${text.tone}`" :aria-label="`Срок действия: ${a11y}`">
    <span v-if="text.tone === 'urgent'" class="pulse" aria-hidden="true" />
    <BaseIcon v-else name="clock" :size="15" class="icon" />

    <span class="text" aria-hidden="true">
      <strong>{{ text.primary }}</strong>
      <template v-if="text.secondary">
        <span class="dot">·</span>
        <span class="secondary">{{ text.secondary }}</span>
      </template>
    </span>

    <span v-if="showProgress" class="bar" aria-hidden="true">
      <span class="bar__fill" :style="{ width: progress }" />
    </span>
  </span>
</template>

<style scoped>
.badge {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  min-height: 34px;
  padding: 6px 13px;
  border-radius: 999px;
  overflow: hidden;
  font-size: 13px;
  line-height: 1.3;
  color: var(--ink-2);
  background: var(--paper-2);
}
.text {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: baseline;
  column-gap: 5px;
}
.text strong {
  font-weight: 700;
  color: var(--ink);
}
.dot {
  opacity: 0.5;
}
.secondary {
  color: var(--ink-3);
}
.icon {
  flex-shrink: 0;
}

/* remaining time */
.bar {
  position: absolute;
  left: 12px;
  right: 12px;
  bottom: 3px;
  height: 2px;
  border-radius: 2px;
  background: rgba(17, 27, 51, 0.08);
}
.bar__fill {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: var(--gold-grad);
  transition: width 0.6s var(--ease);
}

/* скоро закончится */
.badge--urgent {
  color: var(--offer);
  background: rgba(142, 34, 50, 0.09);
}
.badge--urgent .text strong {
  color: var(--offer);
}
.badge--urgent .bar__fill {
  background: var(--wax);
}
.pulse {
  flex-shrink: 0;
  width: 8px;
  height: 8px;
  margin: 0 3px;
  border-radius: 50%;
  background: var(--wax);
  box-shadow: 0 0 0 0 rgba(142, 34, 50, 0.45);
  animation: pulse 1.8s ease-out infinite;
}
@keyframes pulse {
  70% {
    box-shadow: 0 0 0 7px rgba(142, 34, 50, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(142, 34, 50, 0);
  }
}

/* срок истёк */
.badge--muted {
  color: var(--ink-3);
  background: rgba(17, 27, 51, 0.06);
}
.badge--muted .text strong {
  color: var(--ink-3);
}
</style>
