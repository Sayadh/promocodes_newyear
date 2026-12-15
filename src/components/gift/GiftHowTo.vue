<script setup lang="ts">
import { computed } from 'vue'
import { keepTogether } from '@/utils/format'

/** «Как воспользоваться»: один пункт — текстом, несколько — нумерованными шагами */
const props = defineProps<{ steps: string[]; partner: string }>()

const items = computed(() => props.steps.map(keepTogether))
</script>

<template>
  <section class="howto" :aria-label="`Как воспользоваться: ${partner}`">
    <p class="howto__title">Как воспользоваться</p>
    <ol v-if="items.length > 1" class="howto__steps">
      <li v-for="step in items" :key="step">{{ step }}</li>
    </ol>
    <p v-else class="howto__text">{{ items[0] }}</p>
  </section>
</template>

<style scoped>
.howto {
  padding: 14px 16px;
  border-radius: var(--r-md);
  border: 1px solid var(--line);
  background: linear-gradient(135deg, rgba(17, 27, 51, 0.045), rgba(17, 27, 51, 0.02));
}
.howto__title {
  margin: 0 0 8px;
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--gold-4);
}
.howto__text {
  margin: 0;
  font-size: 14.5px;
  font-weight: 600;
  line-height: 1.5;
  color: var(--ink);
}
.howto__steps {
  counter-reset: step;
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 10px;
}
.howto__steps li {
  counter-increment: step;
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 14px;
  line-height: 1.45;
  color: var(--ink);
}
.howto__steps li::before {
  content: counter(step);
  flex-shrink: 0;
  display: grid;
  place-items: center;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  font-size: 12px;
  font-weight: 800;
  color: var(--gold-1);
  background: var(--ink);
}
</style>
