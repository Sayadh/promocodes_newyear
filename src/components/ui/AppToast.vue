<script setup lang="ts">
import { useToast } from '@/composables/useToast'

const { message, visible } = useToast()
</script>

<template>
  <Teleport to="body">
    <div class="toast-wrap" role="status" aria-live="polite">
      <Transition name="toast">
        <div v-if="visible" class="toast">
          <span class="dot" aria-hidden="true" />
          {{ message }}
        </div>
      </Transition>
    </div>
  </Teleport>
</template>

<style scoped>
.toast-wrap {
  position: fixed;
  left: 0;
  right: 0;
  bottom: calc(20px + var(--safe-b));
  z-index: 50;
  display: flex;
  justify-content: center;
  pointer-events: none;
  padding: 0 16px;
}
.toast {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  max-width: 100%;
  padding: 12px 18px;
  border-radius: 999px;
  font-size: 14px;
  font-weight: 600;
  color: var(--gold-1);
  background: rgba(11, 20, 40, 0.88);
  -webkit-backdrop-filter: blur(14px) saturate(140%);
  backdrop-filter: blur(14px) saturate(140%);
  border: 1px solid rgba(229, 199, 137, 0.3);
  box-shadow: 0 16px 40px -12px rgba(0, 0, 0, 0.7);
}
.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #4fc58a;
  box-shadow: 0 0 0 4px rgba(79, 197, 138, 0.18);
}
.toast-enter-active,
.toast-leave-active {
  transition:
    opacity 0.35s var(--ease),
    transform 0.35s var(--ease);
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(16px) scale(0.96);
}
</style>
