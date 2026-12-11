<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import type { SiteConfig } from '@/types/gift'
import { GIFTS, pluralize } from '@/utils/format'

defineProps<{ site: SiteConfig; count: number }>()

/* ---------- garland ---------- */
interface Hanger {
  x: number // % from left (on garland pins)
  len: number // string length, px
  kind: 'gold' | 'wine' | 'star'
  sway: number // sway duration, s
  delay: number // drop-in delay, s
}

const hangers: Hanger[] = [
  { x: 16.667, len: 34, kind: 'wine', sway: 6.4, delay: 1.36 },
  { x: 33.333, len: 16, kind: 'star', sway: 5.2, delay: 1.28 },
  { x: 50, len: 24, kind: 'gold', sway: 5.8, delay: 1.2 },
  { x: 66.667, len: 16, kind: 'star', sway: 5.5, delay: 1.28 },
  { x: 83.333, len: 34, kind: 'wine', sway: 6.8, delay: 1.36 },
]
const pins = [0, 16.667, 33.333, 50, 66.667, 83.333, 100]

/* ---------- twinkling stars ---------- */
const twinkles = [
  { x: 7, y: 34, s: 7, d: 2.0 },
  { x: 92, y: 30, s: 9, d: 2.6 },
  { x: 11, y: 58, s: 5, d: 3.3 },
  { x: 89, y: 55, s: 6, d: 2.3 },
  { x: 6, y: 82, s: 8, d: 3.0 },
  { x: 94, y: 80, s: 5, d: 3.7 },
]

/* ---------- seal tap: gold burst ---------- */
interface Particle {
  id: number
  dx: number
  dy: number
  size: number
  star: boolean
}

const sealEl = ref<HTMLButtonElement | null>(null)
const particles = ref<Particle[]>([])
let pid = 0
const timers = new Set<ReturnType<typeof setTimeout>>()

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function celebrate() {
  navigator.vibrate?.(10)
  if (reduceMotion()) return

  sealEl.value?.animate(
    [
      { transform: 'scale(1)' },
      { transform: 'scale(0.9)' },
      { transform: 'scale(1.05)' },
      { transform: 'scale(1)' },
    ],
    { duration: 480, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
  )

  const batch: Particle[] = Array.from({ length: 14 }, (_, i) => {
    const angle = (i / 14) * Math.PI * 2 + Math.random() * 0.4
    const dist = 48 + Math.random() * 46
    return {
      id: ++pid,
      dx: Math.cos(angle) * dist,
      dy: Math.sin(angle) * dist,
      size: 4 + Math.random() * 4,
      star: i % 3 === 0,
    }
  })
  particles.value = [...particles.value, ...batch]

  const ids = new Set(batch.map((p) => p.id))
  const t = setTimeout(() => {
    particles.value = particles.value.filter((p) => !ids.has(p.id))
    timers.delete(t)
  }, 1100)
  timers.add(t)
}

onBeforeUnmount(() => timers.forEach(clearTimeout))
</script>

<template>
  <header class="hero">
    <div class="envelope">
      <!-- inside of the envelope, revealed when the flap opens -->
      <div class="pocket" aria-hidden="true" />

      <!-- flap -->
      <div class="flap-wrap" aria-hidden="true">
        <div class="flap" />
      </div>

      <!-- light sweep -->
      <div class="sheen" aria-hidden="true" />

      <!-- twinkling stars -->
      <span
        v-for="(t, i) in twinkles"
        :key="i"
        class="twinkle"
        aria-hidden="true"
        :style="{
          left: `${t.x}%`,
          top: `${t.y}%`,
          width: `${t.s}px`,
          height: `${t.s}px`,
          animationDelay: `${t.d}s`,
        }"
      />

      <!-- garland -->
      <div class="garland" aria-hidden="true">
        <svg class="garland__thread" viewBox="0 0 600 40" preserveAspectRatio="none">
          <path
            d="M0 0 Q50 26 100 0 Q150 26 200 0 Q250 26 300 0 Q350 26 400 0 Q450 26 500 0 Q550 26 600 0"
            vector-effect="non-scaling-stroke"
          />
        </svg>
        <span v-for="p in pins" :key="p" class="pin" :style="{ left: `${p}%` }" />

        <div
          v-for="h in hangers"
          :key="h.x"
          class="hanger"
          :style="{ left: `${h.x}%`, '--drop': `${h.delay}s` }"
        >
          <div class="hanger__sway" :style="{ animationDuration: `${h.sway}s` }">
            <span class="hanger__string" :style="{ height: `${h.len}px` }" />
            <svg v-if="h.kind === 'star'" class="orn orn--star" viewBox="0 0 24 24">
              <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" />
            </svg>
            <span v-else class="orn orn--ball" :class="`orn--${h.kind}`" />
          </div>
        </div>
      </div>

      <!-- wax seal -->
      <div class="seal-wrap">
        <span class="seal-halo" aria-hidden="true" />
        <button
          ref="sealEl"
          type="button"
          class="seal"
          aria-label="Праздничный салют"
          @click="celebrate"
        >
          <svg class="seal__wax" viewBox="0 0 100 100" aria-hidden="true">
            <defs>
              <radialGradient id="seal-wax" cx="36%" cy="30%" r="75%">
                <stop offset="0" stop-color="#d4606f" />
                <stop offset="0.38" stop-color="#a02a3c" />
                <stop offset="0.75" stop-color="#6e1524" />
                <stop offset="1" stop-color="#4a0c17" />
              </radialGradient>
              <radialGradient id="seal-press" cx="50%" cy="42%" r="60%">
                <stop offset="0" stop-color="#8e2235" />
                <stop offset="1" stop-color="#6a1323" />
              </radialGradient>
              <linearGradient id="seal-gold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stop-color="#f8ebc6" />
                <stop offset="0.4" stop-color="#e2c27f" />
                <stop offset="0.65" stop-color="#b98d43" />
                <stop offset="1" stop-color="#f1dca6" />
              </linearGradient>
            </defs>
            <!-- wax with organic edge -->
            <path
              d="M96.44 50.00C96.49 54.29 95.11 58.65 94.02 62.93C92.94 67.21 92.30 72.08 89.95 75.67C87.59 79.26 83.28 81.62 79.88 84.49C76.49 87.35 73.45 90.92 69.57 92.86C65.70 94.79 60.97 95.72 56.63 96.10C52.28 96.47 47.87 95.68 43.51 95.12C39.15 94.57 34.35 94.56 30.47 92.77C26.58 90.99 23.50 87.31 20.19 84.40C16.89 81.49 12.97 78.89 10.64 75.30C8.310 71.70 7.28 67.07 6.22 62.85C5.17 58.64 4.49 54.34 4.31 50.00C4.13 45.66 4.26 41.16 5.14 36.83C6.01 32.50 7.10 27.60 9.58 24.02C12.06 20.45 16.47 18.05 20.01 15.39C23.55 12.73 26.97 10.11 30.84 8.05C34.72 6.00 38.91 4.07 43.25 3.07C47.59 2.08 52.50 1.40 56.89 2.06C61.29 2.72 65.68 4.91 69.63 7.02C73.57 9.13 77.03 11.94 80.56 14.73C84.09 17.52 88.63 20.03 90.82 23.77C93.01 27.51 92.77 32.80 93.70 37.17C94.64 41.54 96.38 45.71 96.44 50.00Z"
              fill="url(#seal-wax)"
            />
            <!-- pressed impression -->
            <circle cx="50" cy="50" r="36.5" fill="url(#seal-press)" />
            <circle
              cx="50"
              cy="50.6"
              r="36.5"
              fill="none"
              stroke="rgba(255,225,225,0.22)"
              stroke-width="1"
            />
            <circle
              cx="50"
              cy="49.4"
              r="36.5"
              fill="none"
              stroke="rgba(30,0,8,0.55)"
              stroke-width="1.1"
            />
            <!-- gold rings -->
            <circle
              cx="50"
              cy="50"
              r="33"
              fill="none"
              stroke="url(#seal-gold)"
              stroke-width="0.7"
              opacity="0.9"
            />
            <circle
              cx="50"
              cy="50"
              r="30.2"
              fill="none"
              stroke="url(#seal-gold)"
              stroke-width="1.1"
              stroke-linecap="round"
              stroke-dasharray="0.01 2.65"
              opacity="0.75"
            />
          </svg>
          <span class="seal__face">
            <span class="seal__content">
              <svg class="seal__star" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" />
              </svg>
              <span class="seal__year">{{ site.year }}</span>
              <span class="seal__rule" aria-hidden="true" />
            </span>
            <span class="seal__glint" aria-hidden="true" />
          </span>
        </button>
        <span
          v-for="p in particles"
          :key="p.id"
          class="spark"
          :class="{ 'spark--star': p.star }"
          aria-hidden="true"
          :style="{
            '--dx': `${p.dx}px`,
            '--dy': `${p.dy}px`,
            width: `${p.size}px`,
            height: `${p.size}px`,
          }"
        />
      </div>

      <!-- letter -->
      <div class="content">
        <p class="eyebrow in" style="--d: 1s">
          <span class="eyebrow__line" aria-hidden="true" />
          {{ site.eyebrow }} · {{ site.year }}
          <span class="eyebrow__line" aria-hidden="true" />
        </p>

        <h1 class="title in" style="--d: 1.1s">{{ site.title }}</h1>

        <p class="subtitle in" style="--d: 1.22s">{{ site.subtitle }}</p>

        <a href="#gifts" class="count in" style="--d: 1.34s">
          <span class="count__num">{{ count }}</span>
          <span>{{ pluralize(count, GIFTS) }} внутри</span>
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            aria-hidden="true"
          >
            <path d="M6 9l6 6 6-6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </a>
      </div>
    </div>
  </header>
</template>

<style scoped>
.hero {
  --flap-h: 132px;
  --seal: 86px;
  --seal-top: 84px;
  padding: calc(env(safe-area-inset-top, 0px) + 20px) 0 8px;
}

/* ================= envelope ================= */
.envelope {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  border-radius: var(--r-xl);
  padding: calc(var(--seal-top) + var(--seal) + 26px) 24px 34px;
  text-align: center;
  background:
    radial-gradient(120% 80% at 50% 0%, rgba(229, 199, 137, 0.14), transparent 60%),
    linear-gradient(165deg, var(--bg-3) 0%, var(--bg-2) 45%, var(--bg-1) 100%);
  box-shadow:
    0 0 0 1px rgba(229, 199, 137, 0.35),
    0 0 0 6px rgba(11, 20, 40, 0.9),
    0 0 0 7px rgba(229, 199, 137, 0.18),
    0 40px 80px -30px rgba(0, 0, 0, 0.8);
  animation: rise 0.9s var(--ease) both;
}
.envelope::after {
  content: '';
  position: absolute;
  inset: 10px;
  z-index: 3;
  border-radius: calc(var(--r-xl) - 8px);
  border: 1px solid rgba(229, 199, 137, 0.18);
  pointer-events: none;
}

/* inside lining (V-shape) */
.pocket {
  position: absolute;
  inset: 0 0 auto;
  height: var(--flap-h);
  z-index: -1;
  clip-path: polygon(0 0, 100% 0, 50% 100%);
  background:
    radial-gradient(60% 90% at 50% 0%, rgba(229, 199, 137, 0.1), transparent 70%),
    linear-gradient(180deg, rgba(3, 7, 16, 0.45), rgba(3, 7, 16, 0.05));
}
.pocket::after {
  content: '';
  position: absolute;
  inset: 0;
  background:
    linear-gradient(
        to top right,
        transparent calc(50% - 0.6px),
        rgba(229, 199, 137, 0.22) 50%,
        transparent calc(50% + 0.6px)
      )
      left / 50% 100% no-repeat,
    linear-gradient(
        to top left,
        transparent calc(50% - 0.6px),
        rgba(229, 199, 137, 0.22) 50%,
        transparent calc(50% + 0.6px)
      )
      right / 50% 100% no-repeat;
}

/* flap that opens */
.flap-wrap {
  position: absolute;
  inset: 0 0 auto;
  height: var(--flap-h);
  z-index: 2;
  perspective: 900px;
  pointer-events: none;
}
.flap {
  position: absolute;
  inset: 0;
  transform-origin: 50% 0;
  clip-path: polygon(0 0, 100% 0, 50% 100%);
  background: linear-gradient(180deg, #2a3a66 0%, #1d2b52 100%);
  animation: flap-open 0.95s 0.72s cubic-bezier(0.55, 0, 0.25, 1) both;
}
.flap::after {
  content: '';
  position: absolute;
  inset: 0;
  background:
    linear-gradient(
        to top right,
        transparent calc(50% - 0.6px),
        rgba(229, 199, 137, 0.55) 50%,
        transparent calc(50% + 0.6px)
      )
      left / 50% 100% no-repeat,
    linear-gradient(
        to top left,
        transparent calc(50% - 0.6px),
        rgba(229, 199, 137, 0.55) 50%,
        transparent calc(50% + 0.6px)
      )
      right / 50% 100% no-repeat;
}

/* diagonal light sweep */
.sheen {
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  background: linear-gradient(
    105deg,
    transparent 38%,
    rgba(246, 231, 193, 0.07) 47%,
    rgba(246, 231, 193, 0.11) 50%,
    rgba(246, 231, 193, 0.03) 55%,
    transparent 62%
  );
  transform: translateX(-110%);
  animation: sheen 9s 2.2s ease-in-out infinite;
}

/* twinkling stars */
.twinkle {
  position: absolute;
  z-index: 1;
  background: var(--gold-1);
  clip-path: polygon(50% 0, 61% 39%, 100% 50%, 61% 61%, 50% 100%, 39% 61%, 0 50%, 39% 39%);
  filter: drop-shadow(0 0 4px rgba(246, 231, 193, 0.9));
  opacity: 0;
  animation: twinkle 3.8s ease-in-out infinite;
}

/* ================= garland ================= */
.garland {
  position: absolute;
  top: 10px;
  left: 10px;
  right: 10px;
  height: 22px;
  z-index: 1;
  pointer-events: none;
}
.garland__thread {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  clip-path: inset(-4px 100% -4px 0);
  animation: draw 1.2s 0.95s var(--ease) forwards;
}
.garland__thread path {
  fill: none;
  stroke: var(--gold-2);
  stroke-width: 1;
  stroke-opacity: 0.55;
}
.pin {
  position: absolute;
  top: -2px;
  width: 4px;
  height: 4px;
  margin-left: -2px;
  border-radius: 50%;
  background: var(--gold-2);
  opacity: 0;
  animation: fade 0.4s 1.1s ease forwards;
}
.hanger {
  position: absolute;
  top: 0;
  width: 0;
  animation: drop 0.9s var(--drop) cubic-bezier(0.34, 1.4, 0.64, 1) both;
}
.hanger__sway {
  position: absolute;
  left: 0;
  top: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  transform: translateX(-50%);
  transform-origin: 50% 0;
  animation: sway 6s ease-in-out infinite alternate;
}
.hanger__string {
  width: 1px;
  background: linear-gradient(to bottom, rgba(229, 199, 137, 0.65), rgba(229, 199, 137, 0.35));
}
.orn {
  display: block;
  flex-shrink: 0;
}
.orn--ball {
  position: relative;
  width: 13px;
  height: 13px;
  margin-top: 2px;
  border-radius: 50%;
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.45);
}
.orn--ball::before {
  /* cap */
  content: '';
  position: absolute;
  left: 50%;
  top: -3px;
  width: 5px;
  height: 3px;
  margin-left: -2.5px;
  border-radius: 1px;
  background: var(--gold-3);
}
.orn--gold {
  background: radial-gradient(circle at 35% 30%, #fff6dc 0, var(--gold-2) 35%, var(--gold-4) 100%);
}
.orn--wine {
  background: radial-gradient(circle at 35% 30%, #e06a7d 0, var(--wax) 45%, #4a0f1b 100%);
}
.orn--star {
  width: 15px;
  height: 15px;
  margin-top: -1px;
  fill: var(--gold-1);
  filter: drop-shadow(0 0 5px rgba(246, 231, 193, 0.65));
}

/* ================= seal ================= */
.seal-wrap {
  position: absolute;
  top: var(--seal-top);
  left: 50%;
  z-index: 4;
  width: var(--seal);
  height: var(--seal);
  margin-left: calc(var(--seal) / -2);
}
.seal-halo {
  position: absolute;
  inset: -18px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(229, 199, 137, 0.28), transparent 65%);
  opacity: 0;
  animation: halo 4.5s 2s ease-in-out infinite;
  pointer-events: none;
}
.seal {
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
  padding: 0;
  border: 0;
  border-radius: 50%;
  cursor: pointer;
  background: none;
  animation:
    seal-stamp 0.6s 0.15s var(--ease) backwards,
    seal-press 0.4s 0.62s ease-in-out;
  -webkit-tap-highlight-color: transparent;
}
.seal:focus-visible {
  outline-offset: 4px;
  border-radius: 50%;
}
.seal__wax {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  filter: drop-shadow(0 10px 14px rgba(0, 0, 0, 0.55)) drop-shadow(0 2px 3px rgba(40, 0, 10, 0.6));
}
.seal__face {
  position: absolute;
  inset: 14%;
  display: grid;
  place-items: center;
  border-radius: 50%;
  overflow: hidden;
}
.seal__content {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: calc(var(--seal) * 0.035);
  filter: drop-shadow(0 1px 0 rgba(40, 0, 10, 0.65));
}
.seal__year {
  font-family: 'Cinzel', var(--font-display);
  font-weight: 600;
  font-size: calc(var(--seal) * 0.19);
  letter-spacing: 0.06em;
  line-height: 1;
  padding-left: 0.06em; /* optical centering for letter-spacing */
  background: var(--gold-grad);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.seal__star {
  width: calc(var(--seal) * 0.1);
  height: calc(var(--seal) * 0.1);
  fill: var(--gold-2);
}
.seal__rule {
  width: calc(var(--seal) * 0.2);
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--gold-2), transparent);
}
.seal__glint {
  position: absolute;
  inset: -20%;
  background: linear-gradient(
    115deg,
    transparent 40%,
    rgba(255, 240, 210, 0.35) 50%,
    transparent 60%
  );
  transform: translateX(-120%);
  animation: glint 5.5s 1.8s ease-in-out infinite;
}

/* tap burst */
.spark {
  position: absolute;
  left: 50%;
  top: 50%;
  border-radius: 50%;
  background: var(--gold-1);
  box-shadow: 0 0 6px rgba(246, 231, 193, 0.9);
  pointer-events: none;
  animation: burst 1s cubic-bezier(0.15, 0.85, 0.3, 1) forwards;
}
.spark--star {
  border-radius: 0;
  clip-path: polygon(50% 0, 61% 39%, 100% 50%, 61% 61%, 50% 100%, 39% 61%, 0 50%, 39% 39%);
  box-shadow: none;
  transform-origin: center;
}

/* ================= letter content ================= */
.content {
  position: relative;
  z-index: 2;
}
.in {
  animation: letter-in 0.9s var(--d, 0s) var(--ease) both;
}

.eyebrow {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin: 0 0 14px;
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--gold-2);
}
.eyebrow__line {
  width: 22px;
  height: 1px;
  background: currentColor;
  opacity: 0.6;
}

.title {
  margin: 0 auto 16px;
  max-width: 12ch;
  font-family: var(--font-display);
  font-weight: 600;
  font-size: clamp(38px, 11vw, 64px);
  line-height: 0.98;
  letter-spacing: -0.01em;
  background: var(--gold-grad);
  background-size: 200% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation:
    letter-in 0.9s var(--d, 0s) var(--ease) both,
    shimmer 8s 2s ease-in-out infinite;
}

.subtitle {
  margin: 0 auto 26px;
  max-width: 40ch;
  font-size: 14.5px;
  line-height: 1.6;
  color: var(--on-dark-2);
}

.count {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 44px;
  padding: 6px 18px 6px 6px;
  border-radius: 999px;
  font-size: 13.5px;
  font-weight: 600;
  text-decoration: none;
  color: var(--gold-1);
  background: rgba(229, 199, 137, 0.08);
  border: 1px solid rgba(229, 199, 137, 0.3);
  transition:
    background 0.3s var(--ease),
    transform 0.3s var(--ease);
}
.count:hover {
  background: rgba(229, 199, 137, 0.14);
}
.count:active {
  transform: scale(0.97);
}
.count__num {
  display: grid;
  place-items: center;
  min-width: 32px;
  height: 32px;
  padding: 0 8px;
  border-radius: 999px;
  font-weight: 800;
  color: var(--bg-1);
  background: var(--gold-grad);
}
.count svg {
  animation: bob 2s ease-in-out infinite;
}

/* ================= keyframes ================= */
@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(20px) scale(0.98);
  }
}
@keyframes flap-open {
  0% {
    transform: rotateX(0deg);
    opacity: 1;
  }
  55% {
    opacity: 1;
  }
  100% {
    transform: rotateX(-172deg);
    opacity: 0;
  }
}
@keyframes seal-stamp {
  from {
    opacity: 0;
    transform: scale(1.6) rotate(-20deg);
  }
}
@keyframes seal-press {
  50% {
    transform: scale(0.92);
  }
}
@keyframes letter-in {
  from {
    opacity: 0;
    transform: translateY(14px);
    filter: blur(6px);
  }
}
@keyframes draw {
  to {
    clip-path: inset(-4px 0 -4px 0);
  }
}
@keyframes fade {
  to {
    opacity: 1;
  }
}
@keyframes drop {
  from {
    opacity: 0;
    transform: translateY(-26px);
  }
}
@keyframes sway {
  from {
    transform: translateX(-50%) rotate(-3.5deg);
  }
  to {
    transform: translateX(-50%) rotate(3.5deg);
  }
}
@keyframes twinkle {
  0%,
  100% {
    opacity: 0.15;
    transform: scale(0.55) rotate(0deg);
  }
  50% {
    opacity: 0.95;
    transform: scale(1) rotate(45deg);
  }
}
@keyframes sheen {
  0% {
    transform: translateX(-110%);
  }
  22%,
  100% {
    transform: translateX(110%);
  }
}
@keyframes glint {
  0% {
    transform: translateX(-120%);
  }
  18%,
  100% {
    transform: translateX(120%);
  }
}
@keyframes halo {
  0%,
  100% {
    opacity: 0.25;
    transform: scale(0.92);
  }
  50% {
    opacity: 0.8;
    transform: scale(1.05);
  }
}
@keyframes burst {
  0% {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1);
  }
  55% {
    opacity: 1;
  }
  100% {
    opacity: 0;
    transform: translate(calc(-50% + var(--dx)), calc(-50% + var(--dy) + 14px)) scale(0.3)
      rotate(90deg);
  }
}
@keyframes shimmer {
  0%,
  100% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
}
@keyframes bob {
  50% {
    transform: translateY(2px);
  }
}

/* ================= desktop ================= */
@media (min-width: 768px) {
  .hero {
    --flap-h: 170px;
    --seal: 100px;
    --seal-top: 120px;
    padding-top: 48px;
  }
  .envelope {
    padding-left: 48px;
    padding-right: 48px;
    padding-bottom: 48px;
  }
  .garland {
    height: 28px;
  }
  .subtitle {
    font-size: 16px;
  }
  .title {
    max-width: 16ch;
  }
}

/* ================= reduced motion: final state, no loops ================= */
@media (prefers-reduced-motion: reduce) {
  .flap {
    animation: none;
    opacity: 0;
  }
  .sheen,
  .seal__glint,
  .spark {
    display: none;
  }
  .twinkle {
    animation: none;
    opacity: 0.6;
  }
  .garland__thread {
    animation: none;
    clip-path: none;
  }
  .pin {
    animation: none;
    opacity: 1;
  }
  .hanger__sway {
    animation: none;
  }
}
</style>
