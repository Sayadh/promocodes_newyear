<script setup lang="ts">
export type IconName =
  | 'copy'
  | 'check'
  | 'pin'
  | 'phone'
  | 'instagram'
  | 'telegram'
  | 'whatsapp'
  | 'globe'
  | 'arrow'
  | 'clock'
  | 'chevron'
  | 'gift'
  | 'expand'

withDefaults(defineProps<{ name: IconName; size?: number }>(), { size: 18 })
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.7"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <template v-if="name === 'copy'">
      <rect x="9" y="9" width="11" height="11" rx="2.5" />
      <path d="M5 15V6.5A2.5 2.5 0 0 1 7.5 4H15" />
    </template>
    <path v-else-if="name === 'check'" d="M5 12.5l4.5 4.5L19 7.5" />
    <template v-else-if="name === 'pin'">
      <path d="M12 21s-7-6.1-7-11.5a7 7 0 0 1 14 0C19 14.9 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </template>
    <path
      v-else-if="name === 'phone'"
      d="M5 4h3l1.6 4-2 1.3a11 11 0 0 0 5.1 5.1l1.3-2 4 1.6v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"
    />
    <template v-else-if="name === 'instagram'">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
    </template>
    <path
      v-else-if="name === 'telegram'"
      d="M21 4.5L3 11.3l5.6 2 2.1 6.2 3.2-3.8 4.7 3.6L21 4.5zM8.6 13.3L18 7"
    />
    <template v-else-if="name === 'whatsapp'">
      <path d="M4 20l1.3-4A8.5 8.5 0 1 1 8.4 19z" />
      <path d="M9 8.5c0 3.3 3.2 6.5 6.5 6.5l1-1.6-2-1-1 .8a5 5 0 0 1-2.7-2.7l.8-1-1-2z" />
    </template>
    <template v-else-if="name === 'globe'">
      <circle cx="12" cy="12" r="8.5" />
      <path
        d="M3.5 12h17M12 3.5c2.4 2.4 3.5 5.2 3.5 8.5s-1.1 6.1-3.5 8.5c-2.4-2.4-3.5-5.2-3.5-8.5S9.6 5.9 12 3.5z"
      />
    </template>
    <path v-else-if="name === 'arrow'" d="M7 17L17 7M9 7h8v8" />
    <template v-else-if="name === 'clock'">
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </template>
    <path v-else-if="name === 'chevron'" d="M6 9l6 6 6-6" />
    <path v-else-if="name === 'expand'" d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" />
    <template v-else-if="name === 'gift'">
      <rect x="3.5" y="8" width="17" height="4" rx="1" />
      <path
        d="M5 12v7.5h14V12M12 8v11.5M12 8S10.8 4 8.3 4a2 2 0 0 0 0 4M12 8s1.2-4 3.7-4a2 2 0 0 1 0 4"
      />
    </template>
  </svg>
</template>
