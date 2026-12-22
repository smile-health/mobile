import React from 'react'
import { Text, View } from 'react-native'
import { useTranslation } from 'react-i18next'
import { useLocalizedName } from '@/i18n/useLocalizedName'
import { cn } from '@/theme/theme-config'

export interface HeaderItem {
  label: string
  value?: string
}

export interface HeaderMaterialProps {
  items: HeaderItem[]
  containerClassName?: string
}

export default function HeaderMaterial({
  items,
  containerClassName,
}: Readonly<HeaderMaterialProps>) {
  const { t } = useTranslation()
  const { activityName } = useLocalizedName()
  // Nama aktivitas adalah data backend; semua header memakai label yang sama,
  // jadi diterjemahkan di sini, bukan di tiap layar.
  const activityLabel = t('label.activity')
  const displayValue = ({ label, value }: HeaderItem) =>
    value && label === activityLabel ? activityName(value) : value

  return (
    <View className={cn('bg-paleBlue px-4 py-2', containerClassName)}>
      {items.map((item) => (
        <View
          key={item.label}
          className='flex-row justify-between items-center mt-1'>
          <Text className='font-mainRegular text-midnightBlue text-[12px]'>
            {item.label}
          </Text>
          <Text className='font-mainBold text-midnightBlue text-[12px]'>
            {displayValue(item) ?? '-'}
          </Text>
        </View>
      ))}
    </View>
  )
}
