import { onBeforeUnmount, onMounted, readonly, ref } from 'vue'
import { campaign } from '@/config/campaign'
import { isCalendarDate, todayIn, type CalendarDate } from '@/domain/date'

const CHECK_INTERVAL_MS = 60_000

/**
 * В режиме разработки дату можно подменить: /?today=2027-02-27
 * (удобно проверять «скоро закончится» и «срок истёк»).
 */
function readOverride(): CalendarDate | null {
  if (!import.meta.env.DEV) return null
  const q = new URLSearchParams(window.location.search).get('today')
  return q && isCalendarDate(q) ? q : null
}

const read = (): CalendarDate => readOverride() ?? todayIn(campaign.timeZone)

/**
 * Текущая дата по часовому поясу акции.
 * Обновляется сама после полуночи и при возвращении на вкладку,
 * поэтому открытая страница не показывает вчерашние сроки.
 */
export function useToday() {
  const today = ref<CalendarDate>(read())
  let timer: ReturnType<typeof setInterval> | undefined

  const sync = () => {
    const next = read()
    if (next !== today.value) today.value = next
  }
  const onVisibility = () => {
    if (document.visibilityState === 'visible') sync()
  }

  onMounted(() => {
    timer = setInterval(sync, CHECK_INTERVAL_MS)
    document.addEventListener('visibilitychange', onVisibility)
  })
  onBeforeUnmount(() => {
    clearInterval(timer)
    document.removeEventListener('visibilitychange', onVisibility)
  })

  return readonly(today)
}
