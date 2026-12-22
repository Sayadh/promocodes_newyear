import type { Validity } from '@/domain/validity'

export interface GiftContacts {
  /** Телефон в любом формате, например "+7 (495) 445-04-05" */
  phone?: string
  /** Никнейм без @ или полная ссылка */
  instagram?: string
  /** Никнейм без @ или полная ссылка */
  telegram?: string
  /** Номер телефона для WhatsApp */
  whatsapp?: string
  /** Домен или полная ссылка */
  website?: string
}

export interface GiftAddress {
  /** Адрес, по нему строится ссылка на карту */
  text: string
  /** Уточнение: ТЦ, этаж */
  details?: string
  /** Телефон конкретного филиала */
  phone?: string
  /** Точная ссылка на карточку организации на карте (иначе — поиск по text) */
  mapUrl?: string
}

export interface GiftImage {
  /** Путь от public/: './images/mixfit.webp' */
  src: string
  alt: string
  width: number
  height: number
  /** Подпись под картинкой в полноэкранном режиме */
  caption?: string
  /**
   * Кадрирование превью в карточке (полноэкранный режим всегда показывает картинку целиком).
   * aspectRatio — CSS-значение ('4 / 3'), position — object-position ('50% 60%').
   */
  preview?: GiftImagePreview
}

export interface GiftImagePreview {
  aspectRatio: string
  position?: string
}

export interface Gift {
  id: string
  /** Название партнёра */
  partner: string
  /** Подпись над названием: «Ресторан грузинской кухни». Если нет — не показывается */
  category?: string
  /** Круглый логотип: путь от public/ ('./logos/x.webp') или URL. Если нет — блок логотипа не показывается */
  logo?: string
  /**
   * 'cover' (по умолчанию) — картинка заполняет круг целиком (аватарки);
   * 'contain' — логотип с полями на белом фоне (svg/знаки)
   */
  logoFit?: 'cover' | 'contain'
  /** Купон/баннер партнёра: показывается сверху, открывается на весь экран */
  image?: GiftImage
  /** Главное предложение */
  offer?: string
  description?: string
  /** Условия мелким списком */
  conditions?: string[]
  /** «Как воспользоваться»: 1 пункт — текст, несколько — нумерованные шаги */
  howTo?: string[]
  /** Промокод для копирования */
  promoCode?: string
  addresses?: (string | GiftAddress)[]
  /**
   * Срок действия, отсчёт от `campaign.startDate`:
   * `{ days: 60 }` или `{ until: '2027-02-13' }` (включительно)
   */
  validity?: Validity
  contacts?: GiftContacts
  ctaUrl?: string
  ctaLabel?: string
}

export interface SiteConfig {
  year: number
  eyebrow: string
  title: string
  subtitle: string
  footer: string
}
