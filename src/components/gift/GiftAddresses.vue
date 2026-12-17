<script setup lang="ts">
import { computed, ref } from 'vue'
import BaseIcon from '@/components/ui/BaseIcon.vue'
import type { GiftAddress } from '@/types/gift'
import { vTapHint } from '@/directives/tapHint'
import { mapUrl, telHref } from '@/utils/links'

const VISIBLE = 2

const props = defineProps<{ addresses: (string | GiftAddress)[] }>()

const items = computed<GiftAddress[]>(() =>
  props.addresses.map((a) => (typeof a === 'string' ? { text: a } : a)),
)
const expanded = ref(false)
const shown = computed(() => (expanded.value ? items.value : items.value.slice(0, VISIBLE)))
const hiddenCount = computed(() => Math.max(0, items.value.length - VISIBLE))
</script>

<template>
  <ul class="addresses">
    <li v-for="addr in shown" :key="addr.text" class="item" :class="{ 'item--phone': addr.phone }">
      <a :href="addr.mapUrl ?? mapUrl(addr.text)" target="_blank" rel="noopener" class="addr">
        <BaseIcon name="pin" :size="16" class="addr__icon" />
        <span class="addr__text">
          {{ addr.text }}
          <small v-if="addr.details" class="addr__details">{{ addr.details }}</small>
        </span>
        <BaseIcon name="arrow" :size="14" class="addr__go" />
      </a>
      <a v-if="addr.phone" v-tap-hint :href="telHref(addr.phone)" class="phone tap-hint">
        <BaseIcon name="phone" :size="14" />
        {{ addr.phone }}
      </a>
    </li>

    <li v-if="hiddenCount > 0">
      <button type="button" class="more" :aria-expanded="expanded" @click="expanded = !expanded">
        {{ expanded ? 'Свернуть' : `Ещё адреса: ${hiddenCount}` }}
        <BaseIcon name="chevron" :size="14" class="more__icon" :class="{ 'is-open': expanded }" />
      </button>
    </li>
  </ul>
</template>

<style scoped>
.addresses {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 2px;
}
.item--phone + .item,
.item + .item--phone {
  margin-top: 6px;
}
.addr {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 44px;
  padding: 8px 10px;
  margin: 0 -10px;
  border-radius: 12px;
  font-size: 14px;
  line-height: 1.4;
  color: var(--ink-2);
  text-decoration: none;
  transition:
    background 0.25s var(--ease),
    color 0.25s var(--ease);
}
.addr:hover {
  background: var(--paper-2);
  color: var(--ink);
}
.addr__icon {
  flex-shrink: 0;
  color: var(--gold-4);
}
.addr__text {
  flex: 1;
  display: flex;
  flex-direction: column;
}
.addr__details {
  font-size: 12.5px;
  color: var(--ink-3);
}
.addr__go {
  flex-shrink: 0;
  opacity: 0.35;
  transition:
    opacity 0.25s,
    transform 0.25s var(--ease);
}
.addr:hover .addr__go {
  opacity: 0.9;
  transform: translate(1px, -1px);
}
.phone {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 36px;
  margin: -4px 0 4px 26px;
  padding: 0 12px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 700;
  text-decoration: none;
  color: var(--ink);
  background: var(--paper-2);
  box-shadow: inset 0 0 0 1px var(--line);
  transition:
    background 0.25s var(--ease),
    color 0.25s var(--ease);
}
.phone:hover {
  color: var(--gold-1);
  background: var(--ink);
}
.more {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 40px;
  padding: 0 2px;
  border: 0;
  background: none;
  cursor: pointer;
  font-size: 13.5px;
  font-weight: 700;
  color: var(--gold-4);
}
.more__icon {
  transition: transform 0.3s var(--ease);
}
.more__icon.is-open {
  transform: rotate(180deg);
}
</style>
