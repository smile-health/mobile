import React from 'react'
import { View } from 'react-native'
import { InfoRow } from '@/components/list/InfoRow'
import { useLanguage } from '@/i18n/useLanguage'
import { useLocalizedName } from '@/i18n/useLocalizedName'

function ActionReasonItem({ reason, action }) {
  const { t } = useLanguage()
  const { masterName } = useLocalizedName()

  return (
    <View className='bg-lightGreyMinimal border border-quillGrey rounded-sm p-2 gap-y-2'>
      <InfoRow label={t('label.reason')} value={masterName(reason)} />
      <InfoRow label={t('label.action')} value={masterName(action)} />
    </View>
  )
}

export default React.memo(ActionReasonItem)
