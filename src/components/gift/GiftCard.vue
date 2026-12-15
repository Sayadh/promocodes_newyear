<script setup lang="ts">
import { computed } from 'vue'
import BaseIcon from '@/components/ui/BaseIcon.vue'
import type { GiftView } from '@/domain/gifts'
import { vTapHint } from '@/directives/tapHint'
import { contactLinks } from '@/utils/links'
import { isExternalUrl } from '@/utils/format'
import GiftAddresses from './GiftAddresses.vue'
import GiftBanner from './GiftBanner.vue'
import GiftContacts from './GiftContacts.vue'
import GiftHeader from './GiftHeader.vue'
import GiftHowTo from './GiftHowTo.vue'
import GiftOffer from './GiftOffer.vue'
import GiftPromoCode from './GiftPromoCode.vue'
import ValidityBadge from './ValidityBadge.vue'

const props = defineProps<{ view: GiftView }>()

const gift = computed(() => props.view.gift)
const headingId = computed(() => `gift-${gift.value.id}`)
const contacts = computed(() => contactLinks(gift.value.contacts))

/** У истёкшего подарка прячем всё, что ведёт к использованию */
const redeemable = computed(() => !props.view.isExpired)
const howTo = computed(() => (redeemable.value ? (gift.value.howTo ?? []) : []))
const promoCode = computed(() => (redeemable.value ? gift.value.promoCode : undefined))
const cta = computed(() =>
  redeemable.value && gift.value.ctaUrl
    ? {
        href: gift.value.ctaUrl,
        label: gift.value.ctaLabel ?? 'Воспользоваться подарком',
        external: isExternalUrl(gift.value.ctaUrl),
      }
    : null,
)

const hasMeta = computed(() => !!props.view.validity || contacts.value.length > 0)
const hasBottom = computed(
  () =>
    howTo.value.length > 0 ||
    !!promoCode.value ||
    !!gift.value.addresses?.length ||
    hasMeta.value ||
    !!cta.value,
)
</script>

<template>
  <article class="ticket" :class="{ 'is-expired': view.isExpired }" :aria-labelledby="headingId">
    <div class="part part--top">
      <GiftBanner v-if="gift.image" :image="gift.image" :partner="gift.partner" />
      <GiftHeader
        :heading-id="headingId"
        :partner="gift.partner"
        :category="gift.category"
        :logo="gift.logo"
        :logo-fit="gift.logoFit"
        :number="view.number"
      />
      <GiftOffer
        :offer="gift.offer"
        :description="gift.description"
        :conditions="gift.conditions"
      />
    </div>

    <template v-if="hasBottom">
      <div class="perf" aria-hidden="true" />

      <div class="part part--bottom">
        <GiftHowTo v-if="howTo.length" :steps="howTo" :partner="gift.partner" />
        <GiftPromoCode v-if="promoCode" :code="promoCode" />
        <GiftAddresses v-if="gift.addresses?.length" :addresses="gift.addresses" />

        <div v-if="hasMeta" class="meta">
          <ValidityBadge
            v-if="view.validity"
            :state="view.validity.state"
            :text="view.validity.text"
          />
          <GiftContacts v-if="contacts.length" :links="contacts" />
        </div>

        <a
          v-if="cta"
          v-tap-hint
          :href="cta.href"
          :target="cta.external ? '_blank' : undefined"
          :rel="cta.external ? 'noopener' : undefined"
          class="cta tap-hint"
        >
          {{ cta.label }}
          <BaseIcon name="arrow" :size="16" />
        </a>
      </div>
    </template>
  </article>
</template>

<style scoped>
.ticket {
  --pad: clamp(18px, 5vw, 26px);
  position: relative;
  color: var(--ink);
  filter: drop-shadow(0 22px 30px rgba(0, 0, 0, 0.45)) drop-shadow(0 2px 4px rgba(0, 0, 0, 0.25));
  transition:
    transform 0.5s var(--ease),
    opacity 0.5s var(--ease);
}
@media (hover: hover) {
  .ticket:not(.is-expired):hover {
    transform: translateY(-3px);
  }
}

.part {
  position: relative;
  padding: var(--pad);
  background: var(--paper);
}
.part--top {
  border-radius: var(--r-lg) var(--r-lg) 0 0;
  padding-bottom: calc(var(--pad) - 4px);
  background:
    radial-gradient(140% 90% at 100% 0%, rgba(229, 199, 137, 0.22), transparent 55%), var(--paper);
}
.part--top:last-child {
  border-radius: var(--r-lg);
}
/* золотая линия сверху */
.part--top::before {
  content: '';
  position: absolute;
  inset: 0 var(--pad) auto;
  z-index: 2;
  height: 3px;
  border-radius: 0 0 3px 3px;
  background: var(--gold-grad);
}
.part--bottom {
  display: grid;
  gap: 14px;
  padding-top: 6px;
  border-radius: 0 0 var(--r-lg) var(--r-lg);
}

/* перфорация билета с прозрачными вырезами */
.perf {
  position: relative;
  height: 26px;
  background: var(--paper);
  -webkit-mask:
    radial-gradient(circle at 0 50%, transparent 12px, #000 12.5px) left / 51% 100% no-repeat,
    radial-gradient(circle at 100% 50%, transparent 12px, #000 12.5px) right / 51% 100% no-repeat;
  mask:
    radial-gradient(circle at 0 50%, transparent 12px, #000 12.5px) left / 51% 100% no-repeat,
    radial-gradient(circle at 100% 50%, transparent 12px, #000 12.5px) right / 51% 100% no-repeat;
}
.perf::before {
  content: '';
  position: absolute;
  left: 22px;
  right: 22px;
  top: 50%;
  border-top: 1.5px dashed rgba(17, 27, 51, 0.16);
}

.meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-top: 14px;
  border-top: 1px solid var(--line);
}

.cta {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 52px;
  margin-top: 2px;
  border-radius: var(--r-md);
  border: 1px solid transparent;
  font-size: 15px;
  font-weight: 700;
  text-decoration: none;
  color: var(--gold-1);
  background:
    linear-gradient(var(--bg-2), var(--bg-1)) padding-box,
    var(--gold-grad) border-box;
  box-shadow: 0 10px 20px -10px rgba(11, 20, 40, 0.8);
  transition:
    transform 0.2s var(--ease),
    box-shadow 0.3s var(--ease);
}
.cta:hover {
  box-shadow: 0 14px 28px -10px rgba(11, 20, 40, 0.9);
}
.cta:active {
  transform: scale(0.98);
}

/* срок истёк: карточка уходит в конец списка и приглушается */
.is-expired {
  opacity: 0.62;
  filter: grayscale(0.75) drop-shadow(0 12px 18px rgba(0, 0, 0, 0.35));
}
</style>
