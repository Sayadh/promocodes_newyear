<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

interface Flake {
  x: number
  y: number
  r: number
  vy: number
  vx: number
  phase: number
  alpha: number
}

const canvas = ref<HTMLCanvasElement | null>(null)
let ctx: CanvasRenderingContext2D | null = null
let flakes: Flake[] = []
let raf = 0
let w = 0
let h = 0

function rand(min: number, max: number) {
  return Math.random() * (max - min) + min
}

function makeFlake(initial = false): Flake {
  return {
    x: rand(0, w),
    y: initial ? rand(0, h) : rand(-20, -4),
    r: rand(0.6, 2.2),
    vy: rand(0.25, 0.85),
    vx: rand(-0.15, 0.15),
    phase: rand(0, Math.PI * 2),
    alpha: rand(0.25, 0.8),
  }
}

function resize() {
  const el = canvas.value
  if (!el || !ctx) return
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  w = window.innerWidth
  h = window.innerHeight
  el.width = w * dpr
  el.height = h * dpr
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  const count = Math.round(Math.min(90, (w * h) / 14000))
  flakes = Array.from({ length: count }, () => makeFlake(true))
}

function tick() {
  if (!ctx) return
  ctx.clearRect(0, 0, w, h)
  for (const f of flakes) {
    f.phase += 0.01
    f.y += f.vy
    f.x += f.vx + Math.sin(f.phase) * 0.25
    if (f.y > h + 6 || f.x < -10 || f.x > w + 10) Object.assign(f, makeFlake())
    ctx.globalAlpha = f.alpha
    ctx.beginPath()
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
    ctx.fill()
  }
  raf = requestAnimationFrame(tick)
}

function onVisibility() {
  cancelAnimationFrame(raf)
  if (!document.hidden) raf = requestAnimationFrame(tick)
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  ctx = canvas.value?.getContext('2d') ?? null
  if (!ctx) return
  ctx.fillStyle = '#f6eed9'
  resize()
  ctx.fillStyle = '#f6eed9'
  window.addEventListener('resize', resize, { passive: true })
  document.addEventListener('visibilitychange', onVisibility)
  raf = requestAnimationFrame(tick)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  window.removeEventListener('resize', resize)
  document.removeEventListener('visibilitychange', onVisibility)
})
</script>

<template>
  <canvas ref="canvas" class="snow" aria-hidden="true" />
</template>

<style scoped>
.snow {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
</style>
