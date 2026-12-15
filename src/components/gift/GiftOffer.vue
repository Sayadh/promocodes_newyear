<script setup lang="ts">
import { computed } from 'vue'
import BaseIcon from '@/components/ui/BaseIcon.vue'
import { keepTogether } from '@/utils/format'

const props = defineProps<{
  offer?: string
  description?: string
  conditions?: string[]
}>()

const offerText = computed(() => (props.offer ? keepTogether(props.offer) : ''))
const descriptionText = computed(() => (props.description ? keepTogether(props.description) : ''))
const conditionTexts = computed(() => (props.conditions ?? []).map(keepTogether))
</script>

<template>
  <p v-if="offer" class="offer">
    <BaseIcon name="gift" :size="20" class="offer__icon" />
    <span>{{ offerText }}</span>
  </p>

  <p v-if="description" class="desc">{{ descriptionText }}</p>

  <ul v-if="conditionTexts.length" class="conditions">
    <li v-for="c in conditionTexts" :key="c">{{ c }}</li>
  </ul>
</template>

<style scoped>
.offer {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin: 0 0 10px;
  font-family: var(--font-display);
  font-size: clamp(25px, 7vw, 30px);
  font-weight: 700;
  line-height: 1.08;
  font-variant-numeric: lining-nums;
  text-wrap: balance;
  color: var(--offer);
}
.offer__icon {
  flex-shrink: 0;
  margin-top: 4px;
  color: var(--gold-3);
}
.desc {
  margin: 0;
  font-size: 14.5px;
  line-height: 1.6;
  color: var(--ink-2);
}
.conditions {
  list-style: none;
  margin: 12px 0 0;
  padding: 0;
  display: grid;
  gap: 6px;
}
.conditions li {
  position: relative;
  padding-left: 18px;
  font-size: 13.5px;
  line-height: 1.5;
  color: var(--ink-3);
}
.conditions li::before {
  content: '✦';
  position: absolute;
  left: 0;
  top: 0;
  font-size: 10px;
  line-height: 20px;
  color: var(--gold-3);
}
</style>
