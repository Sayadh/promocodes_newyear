import type { GiftContacts } from '@/types/gift'

const stripAt = (v: string) => v.trim().replace(/^@/, '')
const isUrl = (v: string) => /^https?:\/\//i.test(v)
const phoneDigits = (v: string) => v.replace(/[^\d+]/g, '')

export const telHref = (phone: string): string => `tel:${phoneDigits(phone)}`

export const mapUrl = (address: string): string =>
  `https://yandex.ru/maps/?text=${encodeURIComponent(address)}`

export type ContactIcon = 'phone' | 'instagram' | 'telegram' | 'whatsapp' | 'globe'

export interface ContactLink {
  key: keyof GiftContacts
  href: string
  label: string
  icon: ContactIcon
  external: boolean
}

/** Порядок кнопок: телефон → мессенджеры → соцсети → сайт */
export function contactLinks(c?: GiftContacts): ContactLink[] {
  if (!c) return []
  const out: ContactLink[] = []

  if (c.phone) {
    out.push({
      key: 'phone',
      href: telHref(c.phone),
      label: 'Позвонить',
      icon: 'phone',
      external: false,
    })
  }
  if (c.whatsapp) {
    out.push({
      key: 'whatsapp',
      href: `https://wa.me/${phoneDigits(c.whatsapp).replace('+', '')}`,
      label: 'WhatsApp',
      icon: 'whatsapp',
      external: true,
    })
  }
  if (c.telegram) {
    out.push({
      key: 'telegram',
      href: isUrl(c.telegram) ? c.telegram : `https://t.me/${stripAt(c.telegram)}`,
      label: 'Telegram',
      icon: 'telegram',
      external: true,
    })
  }
  if (c.instagram) {
    out.push({
      key: 'instagram',
      href: isUrl(c.instagram) ? c.instagram : `https://instagram.com/${stripAt(c.instagram)}`,
      label: 'Instagram',
      icon: 'instagram',
      external: true,
    })
  }
  if (c.website) {
    out.push({
      key: 'website',
      href: isUrl(c.website) ? c.website : `https://${c.website}`,
      label: 'Сайт',
      icon: 'globe',
      external: true,
    })
  }
  return out
}
