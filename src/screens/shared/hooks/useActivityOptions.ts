import { useMemo } from 'react'
import { useLocalizedName } from '@/i18n/useLocalizedName'
import { getActivityOption } from '@/services/features'
import { useAppSelector } from '@/services/store'

/** Opsi filter aktivitas dengan label versi bahasa aktif; `value` tetap ID. */
export const useActivityOptions = () => {
  const options = useAppSelector(getActivityOption)
  const { activityName } = useLocalizedName()

  return useMemo(
    () => options.map((item) => ({ ...item, label: activityName(item.label) })),
    [options, activityName]
  )
}
