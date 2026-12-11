<script setup lang="ts">
import BaseIcon from '@/components/ui/BaseIcon.vue'
import type { ContactLink } from '@/utils/links'

defineProps<{ links: ContactLink[] }>()
</script>

<template>
  <div class="contacts">
    <a
      v-for="c in links"
      :key="c.key"
      :href="c.href"
      :target="c.external ? '_blank' : undefined"
      :rel="c.external ? 'noopener' : undefined"
      class="contact"
      :aria-label="c.label"
      :title="c.label"
    >
      <BaseIcon :name="c.icon" :size="18" />
    </a>
  </div>
</template>

<style scoped>
.contacts {
  display: flex;
  gap: 8px;
}
.contact {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 14px;
  color: var(--ink);
  background: var(--paper-2);
  box-shadow: inset 0 0 0 1px var(--line);
  transition:
    background 0.25s var(--ease),
    color 0.25s var(--ease),
    transform 0.2s var(--ease);
}
.contact:hover {
  color: var(--gold-1);
  background: var(--ink);
}
.contact:active {
  transform: scale(0.94);
}
</style>
