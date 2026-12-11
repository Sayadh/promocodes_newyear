import { computed } from 'vue'
import { campaign } from '@/config/campaign'
import { gifts } from '@/data/gifts'
import { buildGiftViews } from '@/domain/gifts'
import { useToday } from './useToday'

/** Список карточек с актуальными сроками; пересчитывается при смене дня */
export function useGifts() {
  const today = useToday()

  const views = computed(() =>
    buildGiftViews(gifts, {
      startDate: campaign.startDate,
      today: today.value,
      urgentDays: campaign.urgentDays,
    }),
  )

  /** Сколько подарков ещё можно использовать — для счётчика в шапке */
  const availableCount = computed(() => views.value.filter((v) => !v.isExpired).length)

  return { views, availableCount }
}
