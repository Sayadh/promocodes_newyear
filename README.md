# Новогодний конверт подарков · 2027

Одностраничный сайт с подарками партнёров. Только фронтенд: Vite + Vue 3 (Composition API) + TypeScript.
Mobile-first, без бэкенда — все данные лежат в `src/data/`.

## Команды

```bash
npm install
npm run dev        # локально (+ доступ с телефона в той же Wi-Fi сети)
npm run build      # typecheck + сборка в dist/
npm run preview    # просмотр собранной версии
npm run check      # typecheck + eslint + тесты — запускать перед деплоем
npm test           # только тесты (vitest)
npm run format     # prettier
```

## Как редактировать подарки

Всё в `src/data/gifts.ts`. Порядок в массиве = порядок и номера карточек.

```ts
{
  id: 'tochka-opory',                 // уникальный, латиницей
  category: 'Студия пилатес',        // подпись над названием (необязательно)
  partner: 'ТОЧКА ОПОРЫ',
  logo: './logos/tochka-opory.svg',   // public/logos/, круглый; если нет — блок не показывается
  logoFit: 'contain',                 // для svg-знаков на белом фоне (по умолчанию 'cover')
  image: { src: './images/x.webp', alt: '…', width: 1600, height: 725 }, // баннер, открывается на весь экран
  offer: '4 тренировки в подарок',    // крупный заголовок
  description: '…',
  conditions: ['…'],                  // условия мелким списком
  howTo: ['Шаг 1', 'Шаг 2'],          // «Как воспользоваться»
  promoCode: 'СНЕЖИНКА',              // кнопка «Копировать»
  addresses: ['г. Раменское, …', { text: '…', details: 'ТЦ, этаж', phone: '+7 …' }],
  validity: { days: 60 },             // или { until: '2027-02-13' }
  contacts: { phone, telegram, whatsapp, instagram, website },
  ctaUrl: 'https://…', ctaLabel: 'Записаться онлайн',
}
```

Тексты шапки и подвала — `src/data/site.ts`. Ошибки в данных (дубли id, неверные даты)
видны в консоли браузера при `npm run dev` и роняют `npm test`.

## Сроки действия

Настройки акции — `src/config/campaign.ts`:

- `startDate: '2027-01-01'` — с этого дня начинается отсчёт у всех подарков;
- `timeZone: 'Europe/Moscow'` — день меняется по московскому времени, независимо от телефона пользователя;
- `urgentDays: 7` — за сколько дней до конца бейдж становится «срочным».

| Когда              | `{ days: 60 }`                    | `{ until: '2027-02-13' }`      |
| ------------------ | --------------------------------- | ------------------------------ |
| до 1 января        | 60 дней · с 1 января              | с 1 января · по 13 февраля     |
| 1 января           | Осталось 60 дней · до 1 марта     | Осталось 44 дня · до 13 февраля |
| ≤ 7 дней           | красный бейдж с пульсом           | —                              |
| последний день     | Последний день                    | Последний день                 |
| после окончания    | Срок действия истёк — карточка уходит вниз, приглушается, промокод и кнопки скрыты; счётчик в шапке их не считает |

`{ days: 60 }`: 1 января — первый день, 1 марта — последний (60 дней включительно).

Проверить любую дату локально: `http://localhost:5173/?today=2027-02-27` (работает только в `npm run dev`).

## Структура

```
src/
  config/campaign.ts        старт акции, часовой пояс
  data/                     контент: gifts.ts, site.ts
  types/gift.ts             типы данных
  domain/                   чистая логика без Vue, покрыта тестами
    date.ts                 календарные даты в нужном часовом поясе
    validity.ts             статус срока: upcoming / active / expired
    validityText.ts         тексты бейджа и плюрализация
    gifts.ts                сборка карточек, сортировка, валидация данных
  composables/              useToday (смена дня), useGifts, useClipboard, useToast, useLightbox
  utils/                    format.ts (плюрализация, типографика), links.ts (карты, tel, соцсети)
  components/
    hero/                   конверт с анимациями, снег
    gift/                   GiftCard и его части: Banner, Header, Offer, HowTo, PromoCode, Addresses, Contacts, ValidityBadge
    ui/                     BaseIcon, AppToast, ImageLightbox
  directives/reveal.ts      появление при скролле
  styles/                   токены и базовые стили
public/
  images/                   баннеры партнёров (webp, 1600px)
  logos/                    логотипы (svg/png)
```

## Деплой (VPS + Nginx)

`npm run build` → содержимое `dist/` в корень сайта. Сборка с `base: './'`, поэтому работает и в подпапке.
Рекомендуемые заголовки Nginx:

```nginx
location /assets/ { expires 1y; add_header Cache-Control "public, immutable"; }
location / { try_files $uri $uri/ /index.html; add_header Cache-Control "no-cache"; }
```

`index.html` без кэша — чтобы сроки и новые карточки появлялись сразу после выкладки.
